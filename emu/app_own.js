/* Orrery emulator chrome: sky view, corner-knob map, and faceplate stickers.
   Stickers are an Orrery-owned SVG overlay on #panel (fm1-base's fm1panel.js is not edited). */

/* Orrery emulator chrome: HOME-K toggle and faceplate stickers.
   Stickers are an Orrery-owned SVG overlay on #panel (fm1-base's fm1panel.js is not edited). */

const HOMEK_BLURB = {
  0: "HOME K (A): the sky stays clean. Turning K1–K4 pops a short overlay (selection + param + value) for ~1.2 s.",
  1: "HOME K (B, default): a 7 px always-on strip of 3×5 labels along the bottom edge (above it, bigger T14 corner values). Touched cell shows the value.",
};

/* Button jobs taken from ports/orrery/app/app.c (locked left 2x2, selection K1-K4, pages in TILT). */
const ORR_STICKERS = {
  FX:    { tap: "FX",         hold: "BYPASS" },
  SEL:   { tap: "PITCH",      hold: "LIST" },
  ENV:   { tap: "REROLL",     hold: "REGEN" },
  LFO:   { tap: "MOTION" },   /* v16: ORBIT / MOON / MOTION */
  EDIT:  { tap: "SOUND" },   /* v16: MAIN / VOICE */
  GLO:   { tap: "MIX",        hold: "SETTINGS" },
  HOME:  { tap: "SKY",        hold: "FREEZE" },
  SAVE:  { tap: "SAVE",       hold: "LIBRARY" },
  ARP:   { tap: "GENESIS",    hold: "SUPERNOVA" },
  SEQ:   { tap: "KEY SEQ",    hold: "ALIGN" },
  PLAY:  { tap: "PLAY/STOP",  hold: "RESET TIME" },
  REC:   { tap: "REC KEYS",   hold: "CLEAR" },
  "OCT-":{ tap: "OCT −",      hold: "BOTH 1S CENTRE" },
  "OCT+":{ tap: "OCT +",      hold: "BOTH 1S CENTRE" },
};

/* Geometry as in fm1-base web/fm1panel.js (shared; we overlay, we do not edit it). */
const STICKER_GEOM = {
  row1: { y: 174, h: 48, x0: 582, pitch: 63, w: 54, labels: ["FX", "SEL", "ENV", "LFO", "EDIT", "GLO"], side: "above" },
  row2: { y: 236, h: 48, x0: 582, pitch: 63, w: 54, labels: ["HOME", "SAVE", "ARP", "SEQ", "PLAY", "REC"], side: "below" },
  oct:  [
    { label: "OCT-", x: 72, y: 268, w: 82, h: 38, side: "below" },
    { label: "OCT+", x: 170, y: 268, w: 82, h: 38, side: "below" },
  ],
  /* printed knob names stay; these are job stickers (fm1panel.js knob() positions) */
  leftEnc: [
    { label: "VOL",    cx: 105, cy: 100 + 24 + 6 },
    { label: "SELECT", cx: 215, cy: 100 + 24 + 6 },
    { label: "SCALE",  cx: 105, cy: 205 + 24 + 6 },
    { label: "SPEED",  cx: 215, cy: 205 + 24 + 6 },
  ],
  kRow: { cy: 100 + 22 + 8, w: 90 },  /* four live tapes, one under each K; positions from fm1panel.js */
};

function stickerTilt(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
  return ((h % 21) - 10) * 0.18; /* ±1.8°, deterministic per label */
}

function attachStickers() {
  const svg = document.getElementById("panel");
  if (!svg || svg.querySelector("#orr-stickers")) return;
  const NS = "http://www.w3.org/2000/svg";
  const g = document.createElementNS(NS, "g");
  g.setAttribute("id", "orr-stickers");
  g.setAttribute("pointer-events", "none");
  g.setAttribute("aria-hidden", "true");

  const mk = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text != null) e.textContent = text;
    return e;
  };

  const place = (label, cx, cyTopOrBot, side) => {
    const job = ORR_STICKERS[label];
    if (!job) return;
    const unused = !!job.unused;
    const tap = unused ? "—" : (job.tap || "");
    const hold = unused ? "" : (job.hold || "");
    const two = !!hold;
    const tw = Math.max(52, Math.min(80, (tap.length > 9 || (hold && hold.length > 12)) ? 74 : 58));
    const th = two ? 22 : 14;
    const x = cx - tw / 2;
    const y = side === "above" ? cyTopOrBot - th - 3 : cyTopOrBot + 3;
    const sg = mk("g", { transform: `rotate(${stickerTilt(label).toFixed(2)} ${cx} ${y + th / 2})` });
    sg.appendChild(mk("rect", {
      x: x + 1.2, y: y + 1.2, width: tw, height: th, rx: 1.5,
      fill: "#000", opacity: "0.22",
    }));
    sg.appendChild(mk("rect", {
      x, y, width: tw, height: th, rx: 1.5,
      fill: unused ? "#d8d3c6" : "#f3e6c0",
      stroke: unused ? "#b5b0a4" : "#c9b47a",
      "stroke-width": "0.7",
    }));
    const font = "'Barlow Semi Condensed', 'Arial Narrow', Arial, sans-serif";
    const ink = unused ? "#7a756c" : "#2a2418";
    if (two) {
      sg.appendChild(mk("text", {
        x: cx, y: y + 9.5, "text-anchor": "middle",
        "font-family": font, "font-size": "8", "font-weight": "700",
        fill: ink, "letter-spacing": "0.07em",
      }, tap));
      sg.appendChild(mk("text", {
        x: cx, y: y + 18, "text-anchor": "middle",
        "font-family": font, "font-size": "6.2", "font-weight": "600",
        fill: "#4a4336", "letter-spacing": "0.06em",
      }, hold));
    } else {
      sg.appendChild(mk("text", {
        x: cx, y: y + th / 2 + 3, "text-anchor": "middle",
        "font-family": font, "font-size": unused ? "9" : "8", "font-weight": "700",
        fill: ink, "letter-spacing": "0.07em",
      }, tap));
    }
    g.appendChild(sg);
  };

  for (const row of [STICKER_GEOM.row1, STICKER_GEOM.row2]) {
    row.labels.forEach((label, i) => {
      const x = row.x0 + i * row.pitch;
      const cx = x + row.w / 2;
      const edge = row.side === "above" ? row.y : row.y + row.h;
      place(label, cx, edge, row.side);
    });
  }
  for (const b of STICKER_GEOM.oct) {
    place(b.label, b.x + b.w / 2, b.y + b.h, b.side);
  }
  const encSticker = (label, cx, cy, tw) => {
    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs, text) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      if (text != null) e.textContent = text;
      return e;
    };
    const th = 12, x = cx - tw / 2, y = cy;
    const sg = mk("g", { transform: `rotate(${stickerTilt(label).toFixed(2)} ${cx} ${y + th / 2})` });
    sg.appendChild(mk("rect", { x: x + 1, y: y + 1, width: tw, height: th, rx: 1.5, fill: "#000", opacity: "0.22" }));
    sg.appendChild(mk("rect", { x, y, width: tw, height: th, rx: 1.5, fill: "#f3e6c0", stroke: "#c9b47a", "stroke-width": "0.7" }));
    sg.appendChild(mk("text", {
      x: cx, y: y + th / 2 + 3, "text-anchor": "middle",
      "font-family": "'Barlow Semi Condensed', 'Arial Narrow', Arial, sans-serif",
      "font-size": "8", "font-weight": "700", fill: "#2a2418", "letter-spacing": "0.07em",
    }, label));
    g.appendChild(sg);
  };
  for (const k of STICKER_GEOM.leftEnc) encSticker(k.label, k.cx, k.cy, k.label.length > 5 ? 52 : 40);
  const kCy = STICKER_GEOM.kRow.cy, kW = STICKER_GEOM.kRow.w;
  for (let i = 0; i < 4; i++) {
    const cx = 610 + i * 104;
    const id = "orr-klab-" + i;
    /* placeholder; live text is filled from the firmware via app_worklet */
    encSticker("K" + (i + 1), cx, kCy, kW);
    const last = g.lastElementChild;
    if (last) last.setAttribute("id", id);
  }
  svg.appendChild(g);
}

function setKLabels(labels) {
  if (!labels) return;
  for (let i = 0; i < 4; i++) {
    const g = document.getElementById("orr-klab-" + i);
    if (!g) continue;
    const text = g.querySelector("text");
    if (text) text.textContent = labels[i] || "—";
  }
}

export function message(m) {
  if (m && m.kind === "klabels") setKLabels(m.labels);
}


export function attach({ node, status }) {
  attachStickers();

  const bar = document.createElement("div");
  bar.id = "orr-emu-bar";
  bar.style.cssText = "margin: 12px 0 16px; display:flex; flex-wrap:wrap; gap:14px 20px; align-items:center; font: 14px/1.35 system-ui, sans-serif;";
  bar.innerHTML = `
    <label style="display:flex; gap:8px; align-items:center;">HOME K
      <select id="orr-homek">
        <option value="0">A · clean + pop-up</option>
        <option value="1" selected>B · thin always-on strip</option>
      </select>
    </label>
    <label style="display:flex; gap:8px; align-items:center;">KEY GLIDE
      <select id="orr-keyglide">
        <option value="1" selected>1x</option>
        <option value="2">2x</option>
        <option value="3">3x</option>
        <option value="4">4x</option>
      </select>
    </label>
    <span id="orr-homek-blurb" style="flex:1 1 16rem; opacity:.75;"></span>
  `;
  const go = document.getElementById("go") || document.getElementById("start");
  if (go && go.parentElement) go.parentElement.insertBefore(bar, go.nextSibling);
  else document.body.prepend(bar);

  const homekSel = bar.querySelector("#orr-homek");
  const blurb = bar.querySelector("#orr-homek-blurb");
  const send = (kind, value) => {
    if (node && node.port) node.port.postMessage({ type: "app", kind, value: value | 0 });
  };
  const syncBlurb = () => { blurb.textContent = HOMEK_BLURB[homekSel.value] || ""; };
  homekSel.addEventListener("change", () => {
    send("homek", +homekSel.value);
    syncBlurb();
    if (status) status("HOME K: " + homekSel.selectedOptions[0].text);
  });
  syncBlurb();
  const kgSel = bar.querySelector("#orr-keyglide");
  kgSel.addEventListener("change", () => {
    send("keyglide", +kgSel.value);
    if (status) status("KEY GLIDE: " + kgSel.selectedOptions[0].text);
  });
  setTimeout(() => {
    send("homek", +homekSel.value);
    send("keyglide", +kgSel.value);
  }, 0);
}
