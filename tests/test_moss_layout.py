import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

import importlib.util

spec = importlib.util.spec_from_file_location(
    "moss_layout_nodes", Path(__file__).resolve().parents[1] / "nodes.py"
)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def run_tests():
    # 1. Center-origin yxyx bbox math at 880x1184 (3:4 1MP multiple=16)
    bb = mod.moss_bbox({"x": 0.0, "y": 0.0, "w": 1.0, "h": 0.5}, 880, 1184)
    assert bb == [-592, -440, 0, 440], f"unexpected bbox: {bb}"

    # 2. JSON layout output when enabled=True
    state = json.dumps({
        "enabled": True,
        "prompt": "海报场景",
        "boxes": [
            {"type": "text", "text": "苔痕", "desc": "顶部大字", "x": 0.0, "y": 0.0, "w": 1.0, "h": 0.25},
            {"type": "character", "text": "ignored", "desc": "骑士", "x": 0.2, "y": 0.2, "w": 0.6, "h": 0.7},
        ],
    }, ensure_ascii=False)
    out, boxes, enabled = mod.build_moss_prompt(state, 880, 1184)
    parsed = json.loads(out)
    assert enabled is True and len(boxes) == 2
    assert parsed["summary"] == {"caption": "海报场景"}
    assert parsed["bbox_coord_space"] == "abs_centralized"
    assert parsed["bbox_format"] == "yxyx"
    assert parsed["items"][0]["label"] == "text" and parsed["items"][0]["text"] == "苔痕"
    assert parsed["items"][1]["label"] == "character" and "text" not in parsed["items"][1]

    # 3. Bypass to plain text when enabled=False or boxes empty
    out_disabled, _, _ = mod.build_moss_prompt(
        json.dumps({"enabled": False, "prompt": " 纯文本提示词 ", "boxes": boxes}), 880, 1184
    )
    assert out_disabled == "纯文本提示词"

    out_empty, _, _ = mod.build_moss_prompt(
        json.dumps({"enabled": True, "prompt": "无框退化", "boxes": []}), 880, 1184
    )
    assert out_empty == "无框退化"

    # 4. Node execute + preview image tensor shape/range
    node = mod.MOSSImageLayoutStudio()
    res = node.execute(880, 1184, state)
    prompt_str, preview_tensor = res["result"]
    assert prompt_str == out
    assert res["ui"]["dims"] == [880, 1184]
    assert preview_tensor.ndim == 4 and preview_tensor.shape[0] == 1 and preview_tensor.shape[3] == 3
    assert 0.0 <= float(preview_tensor.min()) <= float(preview_tensor.max()) <= 1.0
    print("ALL TESTS PASSED")


if __name__ == "__main__":
    run_tests()
