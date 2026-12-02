import json
import math

import numpy as np
import torch
from PIL import Image, ImageDraw

import nodes

TYPE_COLORS = {
    "object": (34, 197, 94),
    "character": (59, 130, 246),
    "text": (245, 158, 11),
}
_PREVIEW_MAX_EDGE = 1024


def _clamp01(v: float) -> float:
    return max(0.0, min(1.0, v))


def moss_bbox(box: dict, width: int, height: int) -> list[int]:
    x = float(box.get("x", 0.0) or 0.0)
    y = float(box.get("y", 0.0) or 0.0)
    w = float(box.get("w", 0.0) or 0.0)
    h = float(box.get("h", 0.0) or 0.0)
    x1, x2 = _clamp01(min(x, x + w)), _clamp01(max(x, x + w))
    y1, y2 = _clamp01(min(y, y + h)), _clamp01(max(y, y + h))
    hx, hy = width // 2, height // 2
    return [
        math.floor(round(y1 * height, 9)) - hy,
        math.floor(round(x1 * width, 9)) - hx,
        math.ceil(round(y2 * height, 9)) - hy,
        math.ceil(round(x2 * width, 9)) - hx,
    ]


def build_moss_prompt(state_raw: str, width: int, height: int) -> tuple[str, list[dict], bool]:
    try:
        state = json.loads(state_raw) if isinstance(state_raw, str) and state_raw.strip() else {}
    except (ValueError, TypeError):
        state = {}
    if not isinstance(state, dict):
        state = {}

    enabled = bool(state.get("enabled", True))
    prompt = str(state.get("prompt", "") or "").strip()
    raw_boxes = state.get("boxes") if isinstance(state.get("boxes"), list) else []

    valid_boxes: list[dict] = []
    items: list[dict] = []
    for b in raw_boxes:
        if not isinstance(b, dict):
            continue
        btype = b.get("type")
        label = btype if btype in ("object", "character", "text") else "object"
        desc = str(b.get("desc", "") or "")
        text = str(b.get("text", "") or "")
        bb = moss_bbox(b, width, height)
        if bb[2] <= bb[0] or bb[3] <= bb[1]:
            continue
        item: dict = {"label": label, "caption": desc}
        if label == "text":
            item["text"] = text
        item["bbox"] = bb
        items.append(item)
        valid_boxes.append({**b, "type": label})

    if not enabled or not items:
        return prompt, valid_boxes, enabled

    layout = {
        "summary": {"caption": prompt},
        "items": items,
        "bbox_coord_space": "abs_centralized",
        "bbox_format": "yxyx",
    }
    return json.dumps(layout, ensure_ascii=False, separators=(",", ":")), valid_boxes, enabled


def render_layout_preview(boxes: list[dict], enabled: bool, width: int, height: int, background=None) -> torch.Tensor:
    scale = min(1.0, _PREVIEW_MAX_EDGE / max(width, height, 1))
    pw = max(64, round(width * scale))
    ph = max(64, round(height * scale))

    base = Image.new("RGBA", (pw, ph), (24, 26, 31, 255))
    if background is not None and len(background) > 0:
        try:
            arr = (background[0].detach().cpu().numpy()[:, :, :3] * 255).clip(0, 255).astype(np.uint8)
            bg_img = Image.fromarray(arr).resize((pw, ph), Image.Resampling.BILINEAR)
            bg_arr = (np.asarray(bg_img, dtype=np.float32) * 0.45).astype(np.uint8)
            base = Image.fromarray(bg_arr, mode="RGB").convert("RGBA")
        except Exception:
            pass

    if enabled and boxes:
        overlay = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
        draw = ImageDraw.Draw(overlay)
        for idx, b in enumerate(boxes):
            x = float(b.get("x", 0.0) or 0.0)
            y = float(b.get("y", 0.0) or 0.0)
            w = float(b.get("w", 0.0) or 0.0)
            h = float(b.get("h", 0.0) or 0.0)
            x1, x2 = round(_clamp01(min(x, x + w)) * pw), round(_clamp01(max(x, x + w)) * pw)
            y1, y2 = round(_clamp01(min(y, y + h)) * ph), round(_clamp01(max(y, y + h)) * ph)
            if x2 <= x1 or y2 <= y1:
                continue
            r, g, bl = TYPE_COLORS.get(b.get("type", "object"), TYPE_COLORS["object"])
            draw.rectangle([x1, y1, x2 - 1, y2 - 1], fill=(r, g, bl, 38), outline=(r, g, bl, 235), width=2)
            badge = f"#{idx + 1}"
            bw = max(22, len(badge) * 8 + 8)
            draw.rectangle([x1, y1, min(pw, x1 + bw), min(ph, y1 + 18)], fill=(r, g, bl, 235))
            draw.text((x1 + 4, y1 + 3), badge, fill=(255, 255, 255, 255))
        base = Image.alpha_composite(base, overlay)

    rgb = np.asarray(base.convert("RGB"), dtype=np.float32) / 255.0
    return torch.from_numpy(rgb).unsqueeze(0)


class MOSSImageLayoutStudio:
    CATEGORY = "MOSS-Image"
    FUNCTION = "execute"
    RETURN_TYPES = ("STRING", "IMAGE")
    RETURN_NAMES = ("提示词", "预览图")
    OUTPUT_NODE = True

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "width": ("INT", {"default": 880, "min": 64, "max": 16384, "step": 16, "forceInput": True}),
                "height": ("INT", {"default": 1184, "min": 64, "max": 16384, "step": 16, "forceInput": True}),
                "state_json": ("STRING", {"default": "{}", "multiline": False}),
            },
            "optional": {
                "背景图": ("IMAGE",),
            },
        }

    def execute(self, width: int, height: int, state_json: str = "{}", 背景图=None):
        width = max(64, int(width or 1024))
        height = max(64, int(height or 1024))
        prompt_out, boxes, enabled = build_moss_prompt(state_json, width, height)
        preview = render_layout_preview(boxes, enabled, width, height, background=背景图)

        ui: dict = {"dims": [width, height]}
        if 背景图 is not None and len(背景图) > 0:
            try:
                saved = nodes.PreviewImage().save_images(背景图[:1], "moss_layout.bg")
                ui["bg_images"] = saved["ui"]["images"]
            except Exception:
                pass

        return {"ui": ui, "result": (prompt_out, preview)}


NODE_CLASS_MAPPINGS = {
    "MOSSImageLayoutStudio": MOSSImageLayoutStudio,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "MOSSImageLayoutStudio": "Moss-Layout-Studio",
}
