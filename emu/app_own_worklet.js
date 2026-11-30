// Orrery worklet hook: HOME-K / KEY GLIDE from the page, live K1-K4 labels back to the page.
globalThis.fm1App = {
  message(fm1, m) {
    if (!fm1 || !fm1.ex) return;
    if (m.kind === "homek" && typeof fm1.ex.orr_homek_set === "function") fm1.ex.orr_homek_set(m.value | 0);
    if (m.kind === "keyglide" && typeof fm1.ex.orr_keyglide_set === "function") fm1.ex.orr_keyglide_set(m.value | 0);
  },
  process(fm1) {
    if (!fm1 || !fm1.ex || typeof fm1.ex.orr_knob_labels !== "function") return;
    this._n = (this._n || 0) + 1;
    if (this._n % 16) return;   /* ~every 16 quanta, not every 128 samples */
    const ptr = fm1.ex.orr_knob_labels();
    if (!ptr || !fm1.mem) return;
    const mem = new Uint8Array(fm1.mem.buffer, ptr >>> 0, 32);
    const labels = [];
    for (let i = 0; i < 4; i++) {
      let s = "";
      for (let j = 0; j < 8; j++) {
        const c = mem[i * 8 + j];
        if (!c) break;
        s += String.fromCharCode(c);
      }
      labels.push(s || "—");
    }
    const key = labels.join("|");
    if (key === this._last) return;
    this._last = key;
    fm1.port.postMessage({ type: "app", kind: "klabels", labels });
  }
};
