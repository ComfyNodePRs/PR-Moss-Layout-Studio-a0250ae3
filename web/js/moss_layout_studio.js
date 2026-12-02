import { app } from "../../../scripts/app.js";
import { api } from "../../../scripts/api.js";

const STYLE_ID = "moss-layout-studio-css";
const CSS_TEXT = `
.mls-root {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  color: #e5e7eb;
  background: #1b1d22;
  border: 1px solid #323642;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 600px;
  font-size: 12px;
  user-select: none;
}
.mls-root * { box-sizing: border-box; }
.mls-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  background: #23262e;
  border-bottom: 1px solid #323642;
  flex-shrink: 0;
}
.mls-badge {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 11px;
  color: #9ca3af;
  background: #181a20;
  border: 1px solid #323642;
  padding: 2px 7px;
  border-radius: 4px;
}
.mls-badge.linked { color: #60a5fa; border-color: rgba(96,165,250,0.4); }
.mls-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  background: #181a20;
  border: 1px solid #323642;
  padding: 3px 8px;
  border-radius: 5px;
  font-weight: 500;
}
.mls-body {
  display: grid;
  grid-template-columns: minmax(240px, 48%) minmax(260px, 52%);
  flex: 1;
  min-height: 0;
}
.mls-left {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  background: #16181d;
  border-right: 1px solid #323642;
  min-height: 0;
}
.mls-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  flex-wrap: wrap;
}
.mls-btn-group { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.mls-btn {
  background: #252832;
  color: #e5e7eb;
  border: 1px solid #383d4b;
  border-radius: 4px;
  padding: 3px 7px;
  font-size: 11px;
  cursor: pointer;
  line-height: 1.3;
}
.mls-btn:hover:not(:disabled) { border-color: #60a5fa; color: #fff; }
.mls-btn:disabled { opacity: 0.4; cursor: default; }
.mls-btn.primary { background: #2563eb; border-color: #3b82f6; color: #fff; }
.mls-btn.danger { color: #f87171; }
.mls-btn.danger:hover:not(:disabled) { border-color: #f87171; color: #fca5a5; }
.mls-stage {
  position: relative;
  flex: 1;
  min-height: 220px;
  background: #111318;
  border: 1px solid #2b2f3a;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  overflow: hidden;
}
.mls-mask {
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(17,19,24,0.84);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 12px;
  gap: 4px;
}
.mls-paper {
  position: relative;
  background-color: #1f222a;
  background-image: radial-gradient(#323642 1px, transparent 1px);
  background-size: 14px 14px;
  border: 1px solid #454b5c;
  box-shadow: 0 4px 14px rgba(0,0,0,0.45);
  cursor: crosshair;
  overflow: hidden;
  background-position: center;
  background-repeat: no-repeat;
}
.mls-snap-v, .mls-snap-h {
  position: absolute;
  pointer-events: none;
  z-index: 30;
}
.mls-snap-v { top: 0; bottom: 0; left: 50%; border-left: 1px dashed #60a5fa; }
.mls-snap-h { left: 0; right: 0; top: 50%; border-top: 1px dashed #60a5fa; }
.mls-box {
  position: absolute;
  border-style: solid;
  border-width: 2px;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
}
.mls-box.selected {
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.78);
  z-index: 21 !important;
  cursor: move;
}
.mls-box.active {
  box-shadow: 0 0 0 2px #fff;
  z-index: 22 !important;
  cursor: move;
}
.mls-align-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  flex-wrap: wrap;
  padding: 4px 6px;
  background: #1f2430;
  border: 1px solid #334155;
  border-radius: 5px;
}
.mls-box-tag {
  display: inline-block;
  align-self: flex-start;
  padding: 1px 5px;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  border-bottom-right-radius: 3px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  pointer-events: none;
  flex-shrink: 0;
}
.mls-box-body {
  padding: 2px 5px;
  font-size: 10px;
  line-height: 1.35;
  color: rgba(229, 231, 235, 0.78);
  overflow: hidden;
  word-break: break-word;
  pointer-events: none;
  flex: 1;
  min-height: 0;
  white-space: pre-wrap;
}
.mls-resize {
  position: absolute;
  right: -5px;
  bottom: -5px;
  width: 11px;
  height: 11px;
  border: 1.5px solid #fff;
  border-radius: 2px;
  cursor: nwse-resize;
  z-index: 25;
}
.mls-foot {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #8b92a5;
}
.mls-right {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px;
  overflow-y: auto;
  min-height: 0;
}
.mls-label {
  font-size: 11px;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 3px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mls-input, .mls-textarea {
  width: 100%;
  background: #14161b;
  color: #f3f4f6;
  border: 1px solid #343946;
  border-radius: 5px;
  padding: 5px 7px;
  font-size: 12px;
  line-height: 1.45;
  font-family: inherit;
  user-select: text;
}
.mls-textarea { resize: vertical; }
.mls-input:focus, .mls-textarea:focus { outline: none; border-color: #3b82f6; }
.mls-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.mls-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 4px;
  border: 1px solid #343946;
  background: #181a20;
  color: #9ca3af;
  font-size: 11px;
  cursor: pointer;
}
.mls-pill.active {
  border-color: #3b82f6;
  background: #232836;
  color: #fff;
  font-weight: 600;
}
.mls-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
.mls-inspector {
  background: #22252e;
  border: 1px solid #343946;
  border-radius: 6px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.mls-seg {
  display: inline-flex;
  border: 1px solid #383d4b;
  border-radius: 4px;
  overflow: hidden;
}
.mls-seg button {
  background: #181a20;
  color: #9ca3af;
  border: none;
  border-left: 1px solid #383d4b;
  padding: 3px 8px;
  font-size: 11px;
  cursor: pointer;
}
.mls-seg button:first-child { border-left: none; }
.mls-seg button.active { background: #2563eb; color: #fff; font-weight: 600; }
.mls-empty {
  border: 1px dashed #383d4b;
  border-radius: 6px;
  padding: 14px 10px;
  text-align: center;
  color: #8b92a5;
  font-size: 11px;
}
.mls-drawer {
  margin-top: auto;
  border: 1px solid #343946;
  border-radius: 6px;
  background: #181a20;
}
.mls-drawer > summary {
  padding: 6px 8px;
  cursor: pointer;
  font-size: 11px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
}
.mls-drawer > summary::-webkit-details-marker { display: none; }
.mls-drawer-body {
  padding: 6px 8px 8px;
  border-top: 1px solid #2b2f3a;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mls-checklist {
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-height: 380px;
  overflow-y: auto;
  user-select: text;
}
.mls-json-area {
  min-height: 220px;
  max-height: 420px;
  font-family: monospace;
  font-size: 11px;
}
.mls-check-item {
  background: #22252e;
  border: 1px solid #303542;
  border-radius: 4px;
  padding: 5px 7px;
  font-size: 11px;
  line-height: 1.4;
  cursor: pointer;
}
.mls-check-item:hover { border-color: #4b5563; }
.mls-hidden { display: none !important; }
`;

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const st = document.createElement("style");
  st.id = STYLE_ID;
  st.textContent = CSS_TEXT;
  document.head.appendChild(st);
}

const TYPE_COLORS = {
  object:    { color: "#22c55e", fill: "rgba(34,197,94,0.14)" },
  character: { color: "#3b82f6", fill: "rgba(59,130,246,0.14)" },
  text:      { color: "#f59e0b", fill: "rgba(245,158,11,0.16)" },
};

const I18N = {
  zh: {
    topTitle: "布局画布与区域提示词",
    langBtn: "中 / EN",
    enableLayout: "启用布局框",
    linkedPrefix: "跟随",
    undo: "↶ 撤销",
    undoTitle: "撤销 (Ctrl+Z)",
    dup: "复制框",
    preset: "海报模板",
    clear: "清空",
    plainTitle: "纯文本模式",
    plainDesc: "布局框已暂时旁路（框数据保留），直接输出右侧总场景描述",
    footHint: "空白拖拽新建 · Shift+点击多选 · Alt+点击切重叠框",
    boxCount: (n) => `${n} 个框`,
    multiLabel: (n) => `已选 ${n} 个框：`,
    alignL: "左对齐",
    alignCX: "水平居中",
    alignR: "右对齐",
    alignT: "顶对齐",
    alignCY: "垂直居中",
    alignB: "底对齐",
    distX: "水平等距",
    distY: "垂直等距",
    globalLabel: "总场景描述（全局画面与风格）",
    globalPh: "输入整体场景、光影、氛围与风格描述...",
    regionListLabel: "区域列表（点击切换选中）",
    addBox: "+ 新增框",
    editing: (i) => `正在编辑：#${i}`,
    types: { object: "物体", character: "人物", text: "文字" },
    del: "删除",
    renderTextLabel: "渲染文字（画面中精准生成的文字，可换行）",
    renderTextPh: "输入要在该框内写出的中文或英文...",
    regionDescLabel: "区域描述（字体样式 / 角色动作 / 局部细节）",
    regionDescPh: "描述该区域的局部画面或字体排版...",
    emptyHint: "暂无区域框 — 在左侧画纸<strong>按住鼠标拖拽</strong>即可新建，或直接以纯文本生图。",
    drawerTitle: "输出预览与导入（可读清单 | JSON 源码）",
    expand: "展开 ▾",
    collapse: "收起 ▴",
    tabList: "可读清单",
    tabJson: "JSON 源码",
    copy: "复制",
    copied: "已复制",
    importJson: "从 JSON 还原",
    jsonTip: "可粘贴已有 MOSS-Image 布局 JSON 点击右上角「从 JSON 还原」",
    plainOutTag: "【纯文本输出】",
    emptyVal: "（空）",
    globalItem: (w, h) => `全局场景 (${w}×${h})：`,
    unfilled: "（未填）",
    noCaption: "（无区域描述）",
    importOk: (n) => `已成功从 JSON 还原 ${n} 个区域框！`,
    importErr: (m) => `JSON 解析失败：${m}`,
    missingItems: "缺少 items 数组",
    presetTitle: "主标题文字",
    presetTitleDesc: "顶部横跨画面的醒目中文大字标题",
    presetCharDesc: "画面中央的核心人物或主体",
    presetSub: "底部副标题标语",
    presetSubDesc: "底部居中排版的衬线小字",
  },
  en: {
    topTitle: "Layout Canvas & Region Prompts",
    langBtn: "EN / 中",
    enableLayout: "Enable Layout",
    linkedPrefix: "Linked",
    undo: "↶ Undo",
    undoTitle: "Undo (Ctrl+Z)",
    dup: "Duplicate",
    preset: "Poster Preset",
    clear: "Clear",
    plainTitle: "Plain Text Mode",
    plainDesc: "Layout boxes bypassed (preserved); outputting global prompt directly",
    footHint: "Drag empty to draw · Shift+Click multi · Alt+Click cycle",
    boxCount: (n) => `${n} ${n === 1 ? "box" : "boxes"}`,
    multiLabel: (n) => `${n} selected:`,
    alignL: "Left",
    alignCX: "Center X",
    alignR: "Right",
    alignT: "Top",
    alignCY: "Center Y",
    alignB: "Bottom",
    distX: "Distribute X",
    distY: "Distribute Y",
    globalLabel: "Global Scene Prompt (Style & Composition)",
    globalPh: "Describe overall scene, lighting, mood, and style...",
    regionListLabel: "Regions (Click to Select)",
    addBox: "+ Add Box",
    editing: (i) => `Editing: #${i}`,
    types: { object: "Object", character: "Character", text: "Text" },
    del: "Delete",
    renderTextLabel: "Render Text (Exact text in image, multiline)",
    renderTextPh: "Enter exact text to render inside this box...",
    regionDescLabel: "Region Caption (Typography / Pose / Details)",
    regionDescPh: "Describe appearance, font style, or pose for this region...",
    emptyHint: "No boxes yet — <strong>drag on the canvas</strong> to create one, or generate with plain text.",
    drawerTitle: "Output Preview & Import (Checklist | JSON)",
    expand: "Expand ▾",
    collapse: "Collapse ▴",
    tabList: "Checklist",
    tabJson: "JSON",
    copy: "Copy",
    copied: "Copied",
    importJson: "Import JSON",
    jsonTip: "Paste any MOSS-Image layout JSON and click Import JSON",
    plainOutTag: "[Plain Text] ",
    emptyVal: "(empty)",
    globalItem: (w, h) => `Global (${w}×${h}): `,
    unfilled: "(empty)",
    noCaption: "(no caption)",
    importOk: (n) => `Restored ${n} boxes from JSON!`,
    importErr: (m) => `Invalid JSON: ${m}`,
    missingItems: "Missing items array",
    presetTitle: "MAIN TITLE",
    presetTitleDesc: "Bold centered headline across the top of the poster",
    presetCharDesc: "Main character or focal subject in the center",
    presetSub: "Bottom Subtitle",
    presetSubDesc: "Small centered serif caption at the bottom",
  },
};

const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
const r9 = (v) => Math.round(v * 1e9) / 1e9;

function calcMossBbox(b, W, H) {
  const x1 = clamp01(Math.min(b.x, b.x + b.w));
  const x2 = clamp01(Math.max(b.x, b.x + b.w));
  const y1 = clamp01(Math.min(b.y, b.y + b.h));
  const y2 = clamp01(Math.max(b.y, b.y + b.h));
  const hx = Math.floor(W / 2), hy = Math.floor(H / 2);
  return [
    Math.floor(r9(y1 * H)) - hy,
    Math.floor(r9(x1 * W)) - hx,
    Math.ceil(r9(y2 * H)) - hy,
    Math.ceil(r9(x2 * W)) - hx,
  ];
}

function calcResolutionSelectorDims(originNode) {
  const getW = (n) => originNode.widgets?.find((w) => w.name === n)?.value;
  const ratioStr = String(getW("aspect_ratio") || "1:1");
  const m = ratioStr.match(/(\d+)\s*:\s*(\d+)/);
  const wr = m ? Number(m[1]) : 1;
  const hr = m ? Number(m[2]) : 1;
  const mp = Number(getW("megapixels")) || 1.0;
  const mult = Math.max(1, Number(getW("multiple")) || 16);
  const scale = Math.sqrt((mp * 1024 * 1024) / (wr * hr));
  return [
    Math.round((wr * scale) / mult) * mult,
    Math.round((hr * scale) / mult) * mult,
  ];
}

function resolveLiveDims(node, wWidget, hWidget) {
  const wInp = node.inputs?.find((i) => i.name === "width");
  const hInp = node.inputs?.find((i) => i.name === "height");
  const wLink = wInp?.link != null ? app.graph?.links?.[wInp.link] : null;
  const hLink = hInp?.link != null ? app.graph?.links?.[hInp.link] : null;

  let w = Number(wWidget?.value) || 880;
  let h = Number(hWidget?.value) || 1184;
  let linkedLabel = "";

  const resolveFromLink = (link, slotKind) => {
    if (!link || !app.graph) return null;
    const orig = app.graph.getNodeById(link.origin_id);
    if (!orig) return null;
    if (orig.type === "ResolutionSelector") {
      const [rw, rh] = calcResolutionSelectorDims(orig);
      return { val: slotKind === "width" ? rw : rh, src: `#${orig.id}` };
    }
    const direct = orig.widgets?.find((wg) => wg.name === slotKind || wg.name === "value");
    if (direct && Number.isFinite(Number(direct.value)) && Number(direct.value) >= 64) {
      return { val: Math.round(Number(direct.value)), src: `#${orig.id}` };
    }
    if (node._lastExecDims) {
      return { val: slotKind === "width" ? node._lastExecDims[0] : node._lastExecDims[1], src: `#${orig.id}` };
    }
    return null;
  };

  const rw = resolveFromLink(wLink, "width");
  const rh = resolveFromLink(hLink, "height");
  if (rw) w = rw.val;
  if (rh) h = rh.val;
  if (rw || rh) {
    const src = rw?.src || rh?.src || "上游";
    linkedLabel = `跟随 ${src}: ${w} × ${h}`;
  }
  return { w: Math.max(64, w), h: Math.max(64, h), linked: Boolean(wLink || hLink), linkedLabel };
}

function stopCanvasDrag(el) {
  for (const ev of ["mousedown", "pointerdown", "dblclick", "contextmenu"]) {
    el.addEventListener(ev, (e) => {
      if (e.button !== 1) e.stopPropagation();
    });
  }
}

app.registerExtension({
  name: "MOSSLayoutStudio.UI",

  async beforeRegisterNodeDef(nodeType, nodeData) {
    if (nodeData.name !== "MOSSImageLayoutStudio") return;

    const origNodeCreated = nodeType.prototype.onNodeCreated;
    nodeType.prototype.onNodeCreated = function () {
      const r = origNodeCreated?.apply(this, arguments);
      ensureStyles();
      const node = this;

      const wWidget = node.widgets?.find((w) => w.name === "width");
      const hWidget = node.widgets?.find((w) => w.name === "height");
      const stateWidget = node.widgets?.find((w) => w.name === "state_json");
      if (stateWidget) {
        stateWidget.hidden = true;
        stateWidget.type = "hidden";
        stateWidget.computeSize = () => [0, -4];
      }
      const removeStateSocket = () => {
        for (const staleName of ["state_json", "background"]) {
          const idx = node.inputs?.findIndex((inp) => inp.name === staleName);
          if (idx != null && idx !== -1 && node.inputs[idx].link == null) {
            node.removeInput(idx);
          }
        }
      };
      removeStateSocket();

      let state = { enabled: true, lang: "zh", prompt: "", boxes: [] };
      let selectedId = null;
      let selectedIds = new Set();
      let nextId = 1;
      let history = [];
      let previewTab = "list"; // "list" | "json"
      let curDims = { w: 880, h: 1184, linked: false, linkedLabel: "" };

      const root = document.createElement("div");
      root.className = "mls-root";
      stopCanvasDrag(root);

      root.innerHTML = `
        <div class="mls-topbar">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-weight:600;color:#f3f4f6;" data-el="topTitle">布局画布与区域提示词</span>
            <span class="mls-badge" data-el="dimBadge">880 × 1184</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="mls-btn" data-el="btnLang" title="Switch Language / 切换中英文">中 / EN</button>
            <label class="mls-switch">
              <input type="checkbox" data-el="toggleLayout" checked />
              <span data-el="enableLayoutLabel">启用布局框</span>
            </label>
          </div>
        </div>

        <div class="mls-body">
          <div class="mls-left">
            <div class="mls-toolbar">
              <div class="mls-btn-group">
                <button class="mls-btn" data-el="btnUndo" title="撤销 (Ctrl+Z)">↶ 撤销</button>
                <button class="mls-btn" data-el="btnDup">复制框</button>
                <button class="mls-btn" data-el="btnPreset">海报模板</button>
              </div>
              <button class="mls-btn danger" data-el="btnClear">清空</button>
            </div>

            <div class="mls-align-bar mls-hidden" data-el="alignBar">
              <span data-el="multiLabel" style="font-size:11px;color:#93c5fd;font-weight:600;">已选 2 个框：</span>
              <div class="mls-btn-group">
                <button type="button" class="mls-btn" data-align="left">左对齐</button>
                <button type="button" class="mls-btn" data-align="cx">水平居中</button>
                <button type="button" class="mls-btn" data-align="right">右对齐</button>
                <button type="button" class="mls-btn" data-align="top">顶对齐</button>
                <button type="button" class="mls-btn" data-align="cy">垂直居中</button>
                <button type="button" class="mls-btn" data-align="bottom">底对齐</button>
                <button type="button" class="mls-btn mls-hidden" data-align="distX">水平等距</button>
                <button type="button" class="mls-btn mls-hidden" data-align="distY">垂直等距</button>
              </div>
            </div>

            <div class="mls-stage" data-el="stage">
              <div class="mls-mask mls-hidden" data-el="mask">
                <strong style="color:#f3f4f6;" data-el="plainTitle">纯文本模式</strong>
                <span style="color:#9ca3af;font-size:11px;" data-el="plainDesc">布局框已暂时旁路（框数据保留），直接输出右侧总场景描述</span>
              </div>
              <div class="mls-paper" data-el="paper">
                <div class="mls-snap-v mls-hidden" data-el="snapV"></div>
                <div class="mls-snap-h mls-hidden" data-el="snapH"></div>
                <div data-el="boxLayer" style="position:absolute;inset:0;"></div>
              </div>
            </div>

            <div class="mls-foot">
              <span data-el="footHint">空白拖拽新建 · 小框优先命中 · Alt+点击切重叠框</span>
              <span data-el="boxCount">0 个框</span>
            </div>
          </div>

          <div class="mls-right" data-el="rightPane">
            <div>
              <div class="mls-label">
                <span data-el="globalLabel">总场景描述（全局画面与风格）</span>
              </div>
              <textarea class="mls-textarea" rows="9" style="min-height:165px;" data-el="globalPrompt" placeholder="输入整体场景、光影、氛围与风格描述..."></textarea>
            </div>

            <div data-el="inspectorWrap" style="display:flex;flex-direction:column;gap:7px;">
              <div>
                <div class="mls-label">
                  <span data-el="regionListLabel">区域列表（点击切换选中）</span>
                  <button class="mls-btn primary" data-el="btnAdd">+ 新增框</button>
                </div>
                <div class="mls-pills" data-el="pills"></div>
              </div>

              <div class="mls-inspector" data-el="inspector">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                  <div style="display:flex;align-items:center;gap:6px;">
                    <strong data-el="selTitle">正在编辑：#1</strong>
                    <span data-el="coordText" style="font-family:monospace;font-size:11px;color:#9ca3af;"></span>
                  </div>
                  <div style="display:flex;align-items:center;gap:5px;">
                    <div class="mls-seg" data-el="typeSeg">
                      <button type="button" data-type="object">物体</button>
                      <button type="button" data-type="character">人物</button>
                      <button type="button" data-type="text">文字</button>
                    </div>
                    <button type="button" class="mls-btn danger" data-el="btnDel">删除</button>
                  </div>
                </div>

                <div data-el="textWrap">
                  <div class="mls-label"><span data-el="renderTextLabel">渲染文字（画面中精准生成的文字，可换行）</span></div>
                  <textarea class="mls-textarea" rows="2" data-el="boxText" placeholder="输入要在该框内写出的中文或英文..."></textarea>
                </div>

                <div>
                  <div class="mls-label"><span data-el="regionDescLabel">区域描述（字体样式 / 角色动作 / 局部细节）</span></div>
                  <textarea class="mls-textarea" rows="3" data-el="boxDesc" placeholder="描述该区域的局部画面或字体排版..."></textarea>
                </div>
              </div>

              <div class="mls-empty mls-hidden" data-el="emptyHint">
                暂无区域框 — 在左侧画纸<strong>按住鼠标拖拽</strong>即可新建，或直接以纯文本生图。
              </div>
            </div>

            <details class="mls-drawer" data-el="drawer">
              <summary>
                <span data-el="drawerTitle">输出预览与导入（可读清单 | JSON 源码）</span>
                <span data-el="drawerToggleLabel" style="color:#60a5fa;">展开 ▾</span>
              </summary>
              <div class="mls-drawer-body">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <div class="mls-seg" data-el="previewTabs">
                    <button type="button" data-tab="list" class="active">可读清单</button>
                    <button type="button" data-tab="json">JSON 源码</button>
                  </div>
                  <div data-el="jsonActions" class="mls-hidden" style="display:flex;gap:4px;">
                    <button type="button" class="mls-btn" data-el="btnCopyJson">复制</button>
                    <button type="button" class="mls-btn primary" data-el="btnImportJson">从 JSON 还原</button>
                  </div>
                </div>

                <div class="mls-checklist" data-el="listView"></div>

                <div data-el="jsonView" class="mls-hidden" style="display:flex;flex-direction:column;gap:4px;">
                  <textarea class="mls-textarea mls-json-area" rows="10" data-el="jsonArea"></textarea>
                  <span data-el="jsonStatus" style="font-size:11px;color:#9ca3af;">可粘贴已有 MOSS-Image 布局 JSON 点击右上角「从 JSON 还原」</span>
                </div>
              </div>
            </details>
          </div>
        </div>
      `;

      const q = (name) => root.querySelector(`[data-el="${name}"]`);
      const el = {
        topTitle: q("topTitle"),
        btnLang: q("btnLang"),
        enableLayoutLabel: q("enableLayoutLabel"),
        dimBadge: q("dimBadge"),
        toggleLayout: q("toggleLayout"),
        btnUndo: q("btnUndo"),
        btnDup: q("btnDup"),
        btnPreset: q("btnPreset"),
        btnClear: q("btnClear"),
        alignBar: q("alignBar"),
        multiLabel: q("multiLabel"),
        stage: q("stage"),
        mask: q("mask"),
        plainTitle: q("plainTitle"),
        plainDesc: q("plainDesc"),
        paper: q("paper"),
        snapV: q("snapV"),
        snapH: q("snapH"),
        boxLayer: q("boxLayer"),
        footHint: q("footHint"),
        boxCount: q("boxCount"),
        rightPane: q("rightPane"),
        globalLabel: q("globalLabel"),
        globalPrompt: q("globalPrompt"),
        inspectorWrap: q("inspectorWrap"),
        regionListLabel: q("regionListLabel"),
        btnAdd: q("btnAdd"),
        pills: q("pills"),
        inspector: q("inspector"),
        selTitle: q("selTitle"),
        coordText: q("coordText"),
        typeSeg: q("typeSeg"),
        btnDel: q("btnDel"),
        textWrap: q("textWrap"),
        renderTextLabel: q("renderTextLabel"),
        boxText: q("boxText"),
        regionDescLabel: q("regionDescLabel"),
        boxDesc: q("boxDesc"),
        emptyHint: q("emptyHint"),
        drawer: q("drawer"),
        drawerTitle: q("drawerTitle"),
        drawerToggleLabel: q("drawerToggleLabel"),
        previewTabs: q("previewTabs"),
        jsonActions: q("jsonActions"),
        btnCopyJson: q("btnCopyJson"),
        btnImportJson: q("btnImportJson"),
        listView: q("listView"),
        jsonView: q("jsonView"),
        jsonArea: q("jsonArea"),
        jsonStatus: q("jsonStatus"),
      };
      const t = () => I18N[state.lang === "en" ? "en" : "zh"];

      for (const scrollEl of [el.rightPane, el.globalPrompt, el.boxText, el.boxDesc, el.listView, el.jsonArea]) {
        scrollEl.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
      }

      const domWidget = node.addDOMWidget("moss_studio_ui", "MOSS_STUDIO_UI", root, {
        serialize: false,
        hideOnZoom: false,
        getMinHeight: () => 600,
      });
      domWidget.computeSize = (width) => [Math.max(680, width || 680), 600];
      if (!node.size || node.size[0] < 680 || node.size[1] < 620) {
        node.setSize([760, 640]);
      }

      function syncToWidget() {
        if (!stateWidget) return;
        const cleanBoxes = state.boxes.map((b) => ({
          id: b.id,
          type: ["object", "character", "text"].includes(b.type) ? b.type : "object",
          text: String(b.text || ""),
          desc: String(b.desc || ""),
          x: Number(b.x.toFixed(6)),
          y: Number(b.y.toFixed(6)),
          w: Number(b.w.toFixed(6)),
          h: Number(b.h.toFixed(6)),
        }));
        stateWidget.value = JSON.stringify({
          enabled: Boolean(state.enabled),
          lang: state.lang === "en" ? "en" : "zh",
          prompt: state.prompt || "",
          boxes: cleanBoxes,
        });
      }

      function loadFromWidget() {
        if (!stateWidget || !stateWidget.value) return;
        try {
          const parsed = JSON.parse(stateWidget.value);
          if (!parsed || typeof parsed !== "object") return;
          state.enabled = parsed.enabled !== false;
          state.lang = parsed.lang === "en" ? "en" : "zh";
          state.prompt = String(parsed.prompt || "");
          state.boxes = Array.isArray(parsed.boxes)
            ? parsed.boxes.map((b) => ({
                id: nextId++,
                type: ["object", "character", "text"].includes(b.type) ? b.type : "object",
                text: String(b.text || ""),
                desc: String(b.desc || ""),
                x: clamp01(b.x),
                y: clamp01(b.y),
                w: Math.max(0.02, clamp01(b.w || 0.2)),
                h: Math.max(0.02, clamp01(b.h || 0.2)),
              }))
            : [];
          selectedId = state.boxes[0]?.id ?? null;
          selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
        } catch (e) {}
      }

      function pushHistory() {
        history.push(JSON.stringify(state.boxes));
        if (history.length > 30) history.shift();
      }

      function fitPaper() {
        curDims = resolveLiveDims(node, wWidget, hWidget);
        el.dimBadge.textContent = curDims.linked
          ? `${t().linkedPrefix}: ${curDims.w} × ${curDims.h}`
          : `${curDims.w} × ${curDims.h}`;
        el.dimBadge.classList.toggle("linked", curDims.linked);

        const sRect = el.stage.getBoundingClientRect();
        const availW = Math.max(100, (el.stage.clientWidth || sRect.width || 280) - 18);
        const availH = Math.max(100, (el.stage.clientHeight || sRect.height || 280) - 18);
        const scale = Math.min(availW / curDims.w, availH / curDims.h);
        el.paper.style.width = Math.max(40, Math.round(curDims.w * scale)) + "px";
        el.paper.style.height = Math.max(40, Math.round(curDims.h * scale)) + "px";
      }

      function buildOutputPreview() {
        const p = (state.prompt || "").trim();
        if (!state.enabled || state.boxes.length === 0) {
          return { mode: "plain", text: p, items: [] };
        }
        const items = state.boxes.map((b, idx) => {
          const type = ["object", "character", "text"].includes(b.type) ? b.type : "object";
          const bb = calcMossBbox(b, curDims.w, curDims.h);
          const item = { label: type, caption: b.desc || "" };
          if (type === "text") item.text = b.text || "";
          item.bbox = bb;
          return { idx: idx + 1, id: b.id, item };
        });
        const layout = {
          summary: { caption: p },
          items: items.map((x) => x.item),
          bbox_coord_space: "abs_centralized",
          bbox_format: "yxyx",
        };
        return { mode: "layout", text: JSON.stringify(layout, null, 2), items };
      }

      function render(skipJsonText = false) {
        fitPaper();
        const L = t();
        el.topTitle.textContent = L.topTitle;
        el.btnLang.textContent = L.langBtn;
        el.enableLayoutLabel.textContent = L.enableLayout;
        el.btnUndo.textContent = L.undo;
        el.btnUndo.title = L.undoTitle;
        el.btnDup.textContent = L.dup;
        el.btnPreset.textContent = L.preset;
        el.btnClear.textContent = L.clear;
        el.plainTitle.textContent = L.plainTitle;
        el.plainDesc.textContent = L.plainDesc;
        el.footHint.textContent = L.footHint;
        el.globalLabel.textContent = L.globalLabel;
        el.globalPrompt.placeholder = L.globalPh;
        el.regionListLabel.textContent = L.regionListLabel;
        el.btnAdd.textContent = L.addBox;
        el.btnDel.textContent = L.del;
        el.renderTextLabel.textContent = L.renderTextLabel;
        el.boxText.placeholder = L.renderTextPh;
        el.regionDescLabel.textContent = L.regionDescLabel;
        el.boxDesc.placeholder = L.regionDescPh;
        el.emptyHint.innerHTML = L.emptyHint;
        el.drawerTitle.textContent = L.drawerTitle;
        el.drawerToggleLabel.textContent = el.drawer.open ? L.collapse : L.expand;
        el.btnImportJson.textContent = L.importJson;
        if (!el.jsonStatus.dataset.custom) el.jsonStatus.textContent = L.jsonTip;
        el.previewTabs.querySelector('[data-tab="list"]').textContent = L.tabList;
        el.previewTabs.querySelector('[data-tab="json"]').textContent = L.tabJson;

        el.toggleLayout.checked = state.enabled;
        if (document.activeElement !== el.globalPrompt) {
          el.globalPrompt.value = state.prompt;
        }

        el.mask.classList.toggle("mls-hidden", state.enabled);
        el.inspectorWrap.style.opacity = state.enabled ? "1" : "0.4";
        el.inspectorWrap.style.pointerEvents = state.enabled ? "auto" : "none";
        el.btnUndo.disabled = history.length === 0;
        el.btnDup.disabled = !state.boxes.some((b) => b.id === selectedId);
        el.boxCount.textContent = L.boxCount(state.boxes.length);

        // Multi-select alignment bar (only shown when 2+ boxes are selected)
        const selList = state.boxes.filter((b) => selectedIds.has(b.id));
        const showAlign = state.enabled && selList.length >= 2;
        el.alignBar.classList.toggle("mls-hidden", !showAlign);
        if (showAlign) {
          el.multiLabel.textContent = L.multiLabel(selList.length);
          const mapTxt = {
            left: L.alignL, cx: L.alignCX, right: L.alignR,
            top: L.alignT, cy: L.alignCY, bottom: L.alignB,
            distX: L.distX, distY: L.distY,
          };
          el.alignBar.querySelectorAll("[data-align]").forEach((btn) => {
            const k = btn.dataset.align;
            btn.textContent = mapTxt[k] || k;
            if (k === "distX" || k === "distY") {
              btn.classList.toggle("mls-hidden", selList.length < 3);
            }
          });
        }

        // Pills
        el.pills.innerHTML = "";
        state.boxes.forEach((b, idx) => {
          const meta = TYPE_COLORS[b.type] || TYPE_COLORS.object;
          const typeLabel = L.types[b.type] || L.types.object;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "mls-pill" + (selectedIds.has(b.id) ? " active" : "");
          const short = b.type === "text" && b.text ? ` · ${b.text.replace(/\n/g, " ").slice(0, 5)}` : "";
          btn.innerHTML = `<i class="mls-dot" style="background:${meta.color}"></i>#${idx + 1} ${typeLabel}${short}`;
          btn.onclick = (ev) => {
            if (ev.shiftKey) {
              if (selectedIds.has(b.id) && selectedIds.size > 1) selectedIds.delete(b.id);
              else selectedIds.add(b.id);
              selectedId = b.id;
            } else {
              selectedId = b.id;
              selectedIds = new Set([b.id]);
            }
            render();
          };
          el.pills.appendChild(btn);
        });

        // Boxes (largest at back, smallest on top)
        el.boxLayer.innerHTML = "";
        const sorted = state.boxes.map((b, idx) => ({ b, idx, area: b.w * b.h })).sort((a, c) => c.area - a.area);
        sorted.forEach(({ b, idx }, zOrder) => {
          const meta = TYPE_COLORS[b.type] || TYPE_COLORS.object;
          const typeLabel = L.types[b.type] || L.types.object;
          const isAct = b.id === selectedId;
          const isSel = selectedIds.has(b.id);
          const div = document.createElement("div");
          div.className = "mls-box" + (isAct ? " active" : isSel ? " selected" : "");
          div.style.left = (b.x * 100) + "%";
          div.style.top = (b.y * 100) + "%";
          div.style.width = (b.w * 100) + "%";
          div.style.height = (b.h * 100) + "%";
          div.style.borderColor = meta.color;
          div.style.background = meta.fill;
          div.style.zIndex = String(10 + zOrder);

          const tag = document.createElement("div");
          tag.className = "mls-box-tag";
          tag.style.background = meta.color;
          const short = b.type === "text" && b.text ? ` ${b.text.replace(/\n/g, " ").slice(0, 7)}` : "";
          tag.textContent = `#${idx + 1} ${typeLabel}${short}`;
          div.appendChild(tag);

          const bodyText = b.type === "text"
            ? [b.text ? `「${b.text}」` : "", b.desc || ""].filter(Boolean).join("\n")
            : (b.desc || "");
          if (bodyText) {
            const bodyEl = document.createElement("div");
            bodyEl.className = "mls-box-body";
            bodyEl.textContent = bodyText;
            div.appendChild(bodyEl);
          }

          if (isAct) {
            const rh = document.createElement("div");
            rh.className = "mls-resize";
            rh.dataset.resize = String(b.id);
            rh.style.background = meta.color;
            div.appendChild(rh);
          }
          el.boxLayer.appendChild(div);
        });

        // Inspector
        const curIdx = state.boxes.findIndex((b) => b.id === selectedId);
        const cur = state.boxes[curIdx];
        if (state.boxes.length === 0) {
          el.inspector.classList.add("mls-hidden");
          el.emptyHint.classList.remove("mls-hidden");
        } else {
          el.emptyHint.classList.add("mls-hidden");
          el.inspector.classList.remove("mls-hidden");
          if (cur) {
            el.selTitle.textContent = L.editing(curIdx + 1);
            el.coordText.textContent = `[${calcMossBbox(cur, curDims.w, curDims.h).join(", ")}]`;
            el.typeSeg.querySelectorAll("button").forEach((btn) => {
              btn.textContent = L.types[btn.dataset.type] || btn.dataset.type;
              btn.classList.toggle("active", btn.dataset.type === cur.type);
            });
            el.textWrap.classList.toggle("mls-hidden", cur.type !== "text");
            if (document.activeElement !== el.boxText) el.boxText.value = cur.text;
            if (document.activeElement !== el.boxDesc) el.boxDesc.value = cur.desc;
          }
        }

        // Bottom Drawer (Readable Checklist vs JSON Source)
        const out = buildOutputPreview();
        el.previewTabs.querySelectorAll("button").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.tab === previewTab);
        });
        const isJson = previewTab === "json";
        el.listView.classList.toggle("mls-hidden", isJson);
        el.jsonView.classList.toggle("mls-hidden", !isJson);
        el.jsonActions.classList.toggle("mls-hidden", !isJson);
        el.btnCopyJson.textContent = L.copy;

        // Render Readable Checklist
        el.listView.innerHTML = "";
        if (out.mode === "plain") {
          const card = document.createElement("div");
          card.className = "mls-check-item";
          card.textContent = `${L.plainOutTag}${out.text || L.emptyVal}`;
          el.listView.appendChild(card);
        } else {
          const sumCard = document.createElement("div");
          sumCard.className = "mls-check-item";
          const sumBold = document.createElement("strong");
          sumBold.textContent = L.globalItem(curDims.w, curDims.h);
          const sumSpan = document.createElement("span");
          sumSpan.textContent = state.prompt || L.unfilled;
          sumCard.append(sumBold, sumSpan);
          el.listView.appendChild(sumCard);

          out.items.forEach(({ idx, id, item }) => {
            const meta = TYPE_COLORS[item.label] || TYPE_COLORS.object;
            const typeLabel = L.types[item.label] || L.types.object;
            const row = document.createElement("div");
            row.className = "mls-check-item";
            const head = document.createElement("div");
            head.style.cssText = "display:flex;justify-content:space-between;gap:6px;margin-bottom:2px;";
            const leftTag = document.createElement("strong");
            leftTag.style.color = meta.color;
            leftTag.textContent = `#${idx} [${typeLabel}]` + (item.label === "text" && item.text ? ` 「${item.text.replace(/\n/g, " / ")}」` : "");
            const rightCoord = document.createElement("span");
            rightCoord.style.cssText = "font-family:monospace;color:#8b92a5;";
            rightCoord.textContent = `[${item.bbox.join(",")}]`;
            head.append(leftTag, rightCoord);

            const body = document.createElement("div");
            body.style.color = "#cbd5e1";
            body.textContent = item.caption || L.noCaption;
            row.append(head, body);
            row.onclick = () => { selectedId = id; selectedIds = new Set([id]); render(); };
            el.listView.appendChild(row);
          });
        }

        if (!skipJsonText && document.activeElement !== el.jsonArea) {
          el.jsonArea.value = out.text;
        }
      }

      function hitBoxes(fx, fy) {
        return state.boxes
          .filter((b) => fx >= b.x && fx <= b.x + b.w && fy >= b.y && fy <= b.y + b.h)
          .sort((a, c) => (a.w * a.h) - (c.w * c.h));
      }

      // Smart snap targets: canvas edges/margins/center + other boxes' edges & centers
      function getSnapTargets(excludeIds) {
        const xs = [0, 0.05, 0.5, 0.95, 1];
        const ys = [0, 0.05, 0.5, 0.95, 1];
        for (const o of state.boxes) {
          if (excludeIds.has(o.id)) continue;
          xs.push(o.x, o.x + o.w / 2, o.x + o.w);
          ys.push(o.y, o.y + o.h / 2, o.y + o.h);
        }
        return { xs, ys };
      }

      function snapBoxMove(nx, ny, w, h, excludeIds, threshold = 0.015) {
        const { xs, ys } = getSnapTargets(excludeIds);
        let bestDx = threshold, snapX = null, outX = nx;
        for (const [anchor, offset] of [[nx, 0], [nx + w / 2, w / 2], [nx + w, w]]) {
          for (const tx of xs) {
            const d = Math.abs(anchor - tx);
            if (d < bestDx) { bestDx = d; snapX = tx; outX = tx - offset; }
          }
        }
        let bestDy = threshold, snapY = null, outY = ny;
        for (const [anchor, offset] of [[ny, 0], [ny + h / 2, h / 2], [ny + h, h]]) {
          for (const ty of ys) {
            const d = Math.abs(anchor - ty);
            if (d < bestDy) { bestDy = d; snapY = ty; outY = ty - offset; }
          }
        }
        return {
          x: Math.max(0, Math.min(1 - w, outX)),
          y: Math.max(0, Math.min(1 - h, outY)),
          snapX,
          snapY,
        };
      }

      function snapEdge(val, targets, threshold = 0.015) {
        let bestD = threshold, snapped = null, out = val;
        for (const tVal of targets) {
          const d = Math.abs(val - tVal);
          if (d < bestD) { bestD = d; snapped = tVal; out = tVal; }
        }
        return { val: out, snap: snapped };
      }

      let drag = null;
      el.paper.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || !state.enabled) return;
        const rect = el.paper.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        const fx = clamp01((e.clientX - rect.left) / rect.width);
        const fy = clamp01((e.clientY - rect.top) / rect.height);

        const resizeId = e.target.dataset?.resize ? Number(e.target.dataset.resize) : null;
        if (resizeId) {
          const b = state.boxes.find((x) => x.id === resizeId);
          if (b) {
            pushHistory();
            drag = { mode: "resize", box: b, sx: fx, sy: fy, ow: b.w, oh: b.h };
            el.paper.setPointerCapture(e.pointerId);
            e.preventDefault();
            return;
          }
        }

        const hits = hitBoxes(fx, fy);
        if (hits.length > 0) {
          let target = hits[0];
          if (e.altKey && hits.length > 1) {
            const i = hits.findIndex((h) => h.id === selectedId);
            target = hits[(i + 1) % hits.length];
          }
          if (e.shiftKey) {
            if (selectedIds.has(target.id) && selectedIds.size > 1) selectedIds.delete(target.id);
            else selectedIds.add(target.id);
            selectedId = target.id;
            render();
            e.preventDefault();
            return;
          }
          if (!selectedIds.has(target.id)) {
            selectedIds = new Set([target.id]);
          }
          selectedId = target.id;
          pushHistory();
          const movingBoxes = state.boxes.filter((b) => selectedIds.has(b.id));
          drag = {
            mode: "move",
            box: target,
            sx: fx,
            sy: fy,
            origins: movingBoxes.map((b) => ({ b, ox: b.x, oy: b.y })),
          };
          el.paper.setPointerCapture(e.pointerId);
          render();
          e.preventDefault();
          return;
        }

        pushHistory();
        const nb = { id: nextId++, type: "text", text: "", desc: "", x: fx, y: fy, w: 0.03, h: 0.03 };
        state.boxes.push(nb);
        selectedId = nb.id;
        selectedIds = new Set([nb.id]);
        drag = { mode: "create", box: nb, ax: fx, ay: fy };
        el.paper.setPointerCapture(e.pointerId);
        syncToWidget();
        render();
        e.preventDefault();
      });

      el.paper.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const rect = el.paper.getBoundingClientRect();
        const fx = clamp01((e.clientX - rect.left) / rect.width);
        const fy = clamp01((e.clientY - rect.top) / rect.height);
        let snapX = null, snapY = null;
        const b = drag.box;

        if (drag.mode === "move") {
          const dx = fx - drag.sx, dy = fy - drag.sy;
          if (drag.origins.length === 1) {
            const { ox, oy } = drag.origins[0];
            const res = snapBoxMove(
              Math.min(1 - b.w, clamp01(ox + dx)),
              Math.min(1 - b.h, clamp01(oy + dy)),
              b.w, b.h, selectedIds
            );
            b.x = res.x; b.y = res.y;
            snapX = res.snapX; snapY = res.snapY;
          } else {
            // Group move keeping relative offsets
            let minDx = -Infinity, maxDx = Infinity, minDy = -Infinity, maxDy = Infinity;
            for (const o of drag.origins) {
              minDx = Math.max(minDx, -o.ox);
              maxDx = Math.min(maxDx, 1 - o.b.w - o.ox);
              minDy = Math.max(minDy, -o.oy);
              maxDy = Math.min(maxDy, 1 - o.b.h - o.oy);
            }
            const cdx = Math.max(minDx, Math.min(maxDx, dx));
            const cdy = Math.max(minDy, Math.min(maxDy, dy));
            for (const o of drag.origins) {
              o.b.x = o.ox + cdx;
              o.b.y = o.oy + cdy;
            }
          }
        } else if (drag.mode === "resize") {
          const { xs, ys } = getSnapTargets(new Set([b.id]));
          const rawR = Math.max(b.x + 0.04, Math.min(1, b.x + drag.ow + (fx - drag.sx)));
          const rawB = Math.max(b.y + 0.04, Math.min(1, b.y + drag.oh + (fy - drag.sy)));
          const sx = snapEdge(rawR, xs);
          const sy = snapEdge(rawB, ys);
          b.w = Math.max(0.04, Math.min(1 - b.x, sx.val - b.x));
          b.h = Math.max(0.04, Math.min(1 - b.y, sy.val - b.y));
          snapX = sx.snap; snapY = sy.snap;
        } else if (drag.mode === "create") {
          const x1 = Math.min(drag.ax, fx), x2 = Math.max(drag.ax, fx);
          const y1 = Math.min(drag.ay, fy), y2 = Math.max(drag.ay, fy);
          b.x = x1; b.y = y1;
          b.w = Math.max(0.04, x2 - x1);
          b.h = Math.max(0.04, y2 - y1);
        }

        if (snapX != null) {
          el.snapV.style.left = (snapX * 100) + "%";
          el.snapV.classList.remove("mls-hidden");
        } else {
          el.snapV.classList.add("mls-hidden");
        }
        if (snapY != null) {
          el.snapH.style.top = (snapY * 100) + "%";
          el.snapH.classList.remove("mls-hidden");
        } else {
          el.snapH.classList.add("mls-hidden");
        }
        syncToWidget();
        render();
      });

      const finishDrag = () => {
        if (!drag) return;
        const created = drag.mode === "create";
        drag = null;
        el.snapV.classList.add("mls-hidden");
        el.snapH.classList.add("mls-hidden");
        syncToWidget();
        render();
        if (created) el.boxText.focus();
      };
      el.paper.addEventListener("pointerup", finishDrag);
      el.paper.addEventListener("pointercancel", finishDrag);

      // Form bindings
      el.btnLang.onclick = () => {
        state.lang = state.lang === "en" ? "zh" : "en";
        delete el.jsonStatus.dataset.custom;
        syncToWidget();
        render();
      };

      el.toggleLayout.onchange = () => {
        state.enabled = el.toggleLayout.checked;
        syncToWidget();
        render();
      };
      el.globalPrompt.oninput = () => {
        state.prompt = el.globalPrompt.value;
        syncToWidget();
        render();
      };
      el.boxText.oninput = () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (cur) { cur.text = el.boxText.value; syncToWidget(); render(); }
      };
      el.boxDesc.oninput = () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (cur) { cur.desc = el.boxDesc.value; syncToWidget(); render(); }
      };
      el.typeSeg.querySelectorAll("button").forEach((btn) => {
        btn.onclick = () => {
          const cur = state.boxes.find((b) => b.id === selectedId);
          if (cur) { pushHistory(); cur.type = btn.dataset.type; syncToWidget(); render(); }
        };
      });

      el.alignBar.querySelectorAll("[data-align]").forEach((btn) => {
        btn.onclick = () => {
          const sel = state.boxes.filter((b) => selectedIds.has(b.id));
          if (sel.length < 2) return;
          pushHistory();
          const mode = btn.dataset.align;
          const minX = Math.min(...sel.map((b) => b.x));
          const maxX = Math.max(...sel.map((b) => b.x + b.w));
          const midX = (minX + maxX) / 2;
          const minY = Math.min(...sel.map((b) => b.y));
          const maxY = Math.max(...sel.map((b) => b.y + b.h));
          const midY = (minY + maxY) / 2;

          if (mode === "left") sel.forEach((b) => { b.x = minX; });
          else if (mode === "cx") sel.forEach((b) => { b.x = clamp01(midX - b.w / 2); });
          else if (mode === "right") sel.forEach((b) => { b.x = Math.max(0, maxX - b.w); });
          else if (mode === "top") sel.forEach((b) => { b.y = minY; });
          else if (mode === "cy") sel.forEach((b) => { b.y = clamp01(midY - b.h / 2); });
          else if (mode === "bottom") sel.forEach((b) => { b.y = Math.max(0, maxY - b.h); });
          else if (mode === "distX" && sel.length >= 3) {
            const byX = [...sel].sort((a, c) => a.x - c.x);
            const totalW = byX.reduce((s, b) => s + b.w, 0);
            const span = (byX[byX.length - 1].x + byX[byX.length - 1].w) - byX[0].x;
            const gap = (span - totalW) / (byX.length - 1);
            let curX = byX[0].x;
            byX.forEach((b) => { b.x = clamp01(curX); curX += b.w + gap; });
          } else if (mode === "distY" && sel.length >= 3) {
            const byY = [...sel].sort((a, c) => a.y - c.y);
            const totalH = byY.reduce((s, b) => s + b.h, 0);
            const span = (byY[byY.length - 1].y + byY[byY.length - 1].h) - byY[0].y;
            const gap = (span - totalH) / (byY.length - 1);
            let curY = byY[0].y;
            byY.forEach((b) => { b.y = clamp01(curY); curY += b.h + gap; });
          }
          syncToWidget();
          render();
        };
      });

      el.btnAdd.onclick = () => {
        pushHistory();
        const id = nextId++;
        state.boxes.push({ id, type: "text", text: "", desc: "", x: 0.2, y: 0.35, w: 0.6, h: 0.16 });
        selectedId = id;
        selectedIds = new Set([id]);
        syncToWidget();
        render();
        el.boxText.focus();
      };

      el.btnDup.onclick = () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (!cur) return;
        pushHistory();
        const copy = { ...cur, id: nextId++, x: Math.min(1 - cur.w, cur.x + 0.04), y: Math.min(1 - cur.h, cur.y + 0.04) };
        state.boxes.push(copy);
        selectedId = copy.id;
        selectedIds = new Set([copy.id]);
        syncToWidget();
        render();
      };

      const doUndo = () => {
        if (!history.length) return;
        state.boxes = JSON.parse(history.pop());
        if (!state.boxes.some((b) => b.id === selectedId)) selectedId = state.boxes[0]?.id ?? null;
        selectedIds = new Set([...selectedIds].filter((id) => state.boxes.some((b) => b.id === id)));
        if (!selectedIds.size && selectedId != null) selectedIds.add(selectedId);
        syncToWidget();
        render();
      };
      el.btnUndo.onclick = doUndo;

      const deleteSelected = () => {
        if (!selectedIds.size && !state.boxes.some((b) => b.id === selectedId)) return;
        pushHistory();
        const delSet = selectedIds.size ? selectedIds : new Set([selectedId]);
        state.boxes = state.boxes.filter((b) => !delSet.has(b.id));
        selectedId = state.boxes[0]?.id ?? null;
        selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
        syncToWidget();
        render();
      };
      el.btnDel.onclick = deleteSelected;

      el.btnClear.onclick = () => {
        if (!state.boxes.length) return;
        pushHistory();
        state.boxes = [];
        selectedId = null;
        selectedIds = new Set();
        syncToWidget();
        render();
      };

      el.btnPreset.onclick = () => {
        pushHistory();
        const L = t();
        state.boxes = [
          { id: nextId++, type: "text", text: L.presetTitle, desc: L.presetTitleDesc, x: 0.08, y: 0.06, w: 0.84, h: 0.18 },
          { id: nextId++, type: "character", text: "", desc: L.presetCharDesc, x: 0.16, y: 0.24, w: 0.68, h: 0.66 },
          { id: nextId++, type: "text", text: L.presetSub, desc: L.presetSubDesc, x: 0.20, y: 0.86, w: 0.60, h: 0.09 },
        ];
        selectedId = state.boxes[0].id;
        selectedIds = new Set([selectedId]);
        syncToWidget();
        render();
      };

      root.addEventListener("keydown", (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
          e.preventDefault();
          doUndo();
        } else if (e.key === "Delete" || e.key === "Backspace") {
          e.preventDefault();
          deleteSelected();
        }
      });

      // Drawer toggle + tabs & JSON import/copy
      el.drawer.addEventListener("toggle", () => {
        el.drawerToggleLabel.textContent = el.drawer.open ? t().collapse : t().expand;
        if (el.drawer.open) {
          requestAnimationFrame(() => {
            el.rightPane.scrollTop = el.rightPane.scrollHeight;
          });
        }
      });
      el.previewTabs.querySelectorAll("button").forEach((btn) => {
        btn.onclick = () => { previewTab = btn.dataset.tab; render(); };
      });
      el.btnCopyJson.onclick = async () => {
        try {
          await navigator.clipboard.writeText(el.jsonArea.value);
          el.btnCopyJson.textContent = t().copied;
          setTimeout(() => { el.btnCopyJson.textContent = t().copy; }, 1000);
        } catch (e) {}
      };
      el.btnImportJson.onclick = () => {
        try {
          const parsed = JSON.parse(el.jsonArea.value);
          if (!parsed || !Array.isArray(parsed.items)) throw new Error(t().missingItems);
          pushHistory();
          if (parsed.summary?.caption != null) state.prompt = String(parsed.summary.caption);
          const central = String(parsed.bbox_coord_space || "abs_centralized").includes("central");
          const hw = central ? Math.floor(curDims.w / 2) : 0;
          const hh = central ? Math.floor(curDims.h / 2) : 0;
          state.boxes = parsed.items.map((it) => {
            const [y1, x1, y2, x2] = (it.bbox || [0, 0, 200, 200]).map(Number);
            const fx1 = clamp01((x1 + hw) / curDims.w), fx2 = clamp01((x2 + hw) / curDims.w);
            const fy1 = clamp01((y1 + hh) / curDims.h), fy2 = clamp01((y2 + hh) / curDims.h);
            const tp = ["object", "character", "text"].includes(it.label) ? it.label : "object";
            return {
              id: nextId++,
              type: tp,
              text: String(it.text || ""),
              desc: String(it.caption || ""),
              x: Math.min(fx1, fx2),
              y: Math.min(fy1, fy2),
              w: Math.max(0.03, Math.abs(fx2 - fx1)),
              h: Math.max(0.03, Math.abs(fy2 - fy1)),
            };
          });
          state.enabled = true;
          selectedId = state.boxes[0]?.id ?? null;
          selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
          el.jsonStatus.dataset.custom = "1";
          el.jsonStatus.textContent = t().importOk(state.boxes.length);
          el.jsonStatus.style.color = "#4ade80";
          syncToWidget();
          render(true);
        } catch (err) {
          el.jsonStatus.dataset.custom = "1";
          el.jsonStatus.textContent = t().importErr(err.message);
          el.jsonStatus.style.color = "#f87171";
        }
      };

      // Lifecycle hooks: workflow load, resize, upstream live polling, backend execution
      const origConfigure = node.onConfigure;
      node.onConfigure = function () {
        origConfigure?.apply(this, arguments);
        removeStateSocket();
        loadFromWidget();
        requestAnimationFrame(() => render());
      };

      const origResize = node.onResize;
      node.onResize = function () {
        origResize?.apply(this, arguments);
        fitPaper();
      };

      const origExecuted = node.onExecuted;
      node.onExecuted = function (message) {
        origExecuted?.apply(this, arguments);
        if (Array.isArray(message?.dims) && message.dims.length === 2) {
          node._lastExecDims = message.dims;
        }
        if (Array.isArray(message?.bg_images) && message.bg_images[0]) {
          const imgInfo = message.bg_images[0];
          const url = api.apiURL(`/view?filename=${encodeURIComponent(imgInfo.filename)}&type=${encodeURIComponent(imgInfo.type || "temp")}&subfolder=${encodeURIComponent(imgInfo.subfolder || "")}`);
          el.paper.style.backgroundImage = `linear-gradient(rgba(20,22,28,0.55), rgba(20,22,28,0.55)), url("${url}")`;
          el.paper.style.backgroundSize = "cover";
        }
        render();
      };

      // Live upstream polling (updates aspect ratio immediately when #19 ResolutionSelector changes)
      const pollTimer = setInterval(() => {
        if (!root.isConnected) return;
        const next = resolveLiveDims(node, wWidget, hWidget);
        if (next.w !== curDims.w || next.h !== curDims.h || next.linked !== curDims.linked || next.linkedLabel !== curDims.linkedLabel) {
          render();
        }
      }, 350);

      const origRemoved = node.onRemoved;
      node.onRemoved = function () {
        clearInterval(pollTimer);
        origRemoved?.apply(this, arguments);
      };

      loadFromWidget();
      syncToWidget();
      requestAnimationFrame(() => render());
      return r;
    };
  },
});
