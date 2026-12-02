(() => {
  // src/font.js
  var RAW = {
    "A": [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    "B": ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
    "C": [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
    "D": ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
    "E": ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
    "F": ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
    "G": [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".####"],
    "H": ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
    "I": ["###", ".#.", ".#.", ".#.", ".#.", ".#.", "###"],
    "J": ["..###", "...#.", "...#.", "...#.", "#..#.", "#..#.", ".##.."],
    "K": ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
    "L": ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
    "M": ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
    "N": ["#...#", "#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#"],
    "O": [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    "P": ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
    "Q": [".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"],
    "R": ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
    "S": [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
    "T": ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
    "U": ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
    "V": ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
    "W": ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "#.#.#", ".#.#."],
    "X": ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"],
    "Y": ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
    "Z": ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
    "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
    "1": [".#.", "##.", ".#.", ".#.", ".#.", ".#.", "###"],
    "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
    "3": ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
    "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
    "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
    "6": ["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
    "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
    "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
    "9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."],
    "a": [".....", ".....", ".###.", "....#", ".####", "#...#", ".####"],
    "b": ["#....", "#....", "####.", "#...#", "#...#", "#...#", "####."],
    "c": [".....", ".....", ".###.", "#....", "#....", "#....", ".###."],
    "d": ["....#", "....#", ".####", "#...#", "#...#", "#...#", ".####"],
    "e": [".....", ".....", ".###.", "#...#", "#####", "#....", ".###."],
    "f": ["..##", ".#..", "####", ".#..", ".#..", ".#..", ".#.."],
    "g": [".....", ".....", ".####", "#...#", "#...#", "#...#", ".####", "....#", ".###."],
    "h": ["#....", "#....", "####.", "#...#", "#...#", "#...#", "#...#"],
    "i": ["#", ".", "#", "#", "#", "#", "#"],
    "j": ["...#", "....", "...#", "...#", "...#", "...#", "...#", "#..#", ".##."],
    "k": ["#...", "#...", "#..#", "#.#.", "##..", "#.#.", "#..#"],
    "l": ["#.", "#.", "#.", "#.", "#.", "#.", ".#"],
    "m": [".....", ".....", "##.#.", "#.#.#", "#.#.#", "#.#.#", "#.#.#"],
    "n": [".....", ".....", "####.", "#...#", "#...#", "#...#", "#...#"],
    "o": [".....", ".....", ".###.", "#...#", "#...#", "#...#", ".###."],
    "p": [".....", ".....", "####.", "#...#", "#...#", "#...#", "####.", "#....", "#...."],
    "q": [".....", ".....", ".####", "#...#", "#...#", "#...#", ".####", "....#", "....#"],
    "r": ["....", "....", "#.##", "##..", "#...", "#...", "#..."],
    "s": [".....", ".....", ".####", "#....", ".###.", "....#", "####."],
    "t": [".#..", ".#..", "####", ".#..", ".#..", ".#..", "..##"],
    "u": [".....", ".....", "#...#", "#...#", "#...#", "#...#", ".####"],
    "v": [".....", ".....", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
    "w": [".....", ".....", "#...#", "#.#.#", "#.#.#", "#.#.#", ".#.#."],
    "x": [".....", ".....", "#...#", ".#.#.", "..#..", ".#.#.", "#...#"],
    "y": [".....", ".....", "#...#", "#...#", "#...#", "#...#", ".####", "....#", ".###."],
    "z": [".....", ".....", "#####", "...#.", "..#..", ".#...", "#####"],
    ".": [".", ".", ".", ".", ".", ".", "#"],
    ",": [".", ".", ".", ".", ".", ".", "#", "#"],
    "!": ["#", "#", "#", "#", "#", ".", "#"],
    "?": [".###.", "#...#", "....#", "...#.", "..#..", ".....", "..#.."],
    ":": [".", ".", "#", ".", ".", ".", "#"],
    ";": [".", ".", "#", ".", ".", ".", "#", "#"],
    "-": ["....", "....", "....", "####", "....", "....", "...."],
    "\u2014": ["......", "......", "......", "######", "......", "......", "......"],
    "+": [".....", "..#..", "..#..", "#####", "..#..", "..#..", "....."],
    "=": [".....", ".....", "#####", ".....", "#####", ".....", "....."],
    "/": ["....#", "...#.", "...#.", "..#..", ".#...", ".#...", "#...."],
    "(": [".#", "#.", "#.", "#.", "#.", "#.", ".#"],
    ")": ["#.", ".#", ".#", ".#", ".#", ".#", "#."],
    "[": ["##", "#.", "#.", "#.", "#.", "#.", "##"],
    "]": ["##", ".#", ".#", ".#", ".#", ".#", "##"],
    '"': ["#.#", "#.#", "...", "...", "...", "...", "..."],
    "'": ["#", "#", ".", ".", ".", ".", "."],
    "%": ["##..#", "##.#.", "...#.", "..#..", ".#...", ".#.##", "#..##"],
    "*": [".....", "#.#.#", ".###.", "#####", ".###.", "#.#.#", "....."],
    "<": ["...#", "..#.", ".#..", "#...", ".#..", "..#.", "...#"],
    ">": ["#...", ".#..", "..#.", "...#", "..#.", ".#..", "#..."],
    "\xBA": [".#.", "#.#", ".#.", "...", "###", "...", "..."],
    "\xAA": [".##", "#.#", ".##", "...", "###", "...", "..."],
    "\xB7": [".", ".", ".", "#", ".", ".", "."],
    "\u2022": ["..", "..", "##", "##", "..", "..", ".."],
    "_": [".....", ".....", ".....", ".....", ".....", ".....", ".....", "#####"],
    "#": [".#.#.", "#####", ".#.#.", ".#.#.", "#####", ".#.#.", "....."],
    "\u2191": ["..#..", ".###.", "#.#.#", "..#..", "..#..", "..#..", "..#.."],
    "\u2193": ["..#..", "..#..", "..#..", "..#..", "#.#.#", ".###.", "..#.."],
    "\u2190": [".......", "..#....", ".#.....", "#######", ".#.....", "..#....", "......."],
    "\u2192": [".......", "....#..", ".....#.", "#######", ".....#.", "....#..", "......."],
    "\u2665": [".....", "##.##", "#####", "#####", ".###.", "..#..", "....."]
  };
  var ACC = {
    acute: ["...#.", "..#.."],
    grave: [".#...", "..#.."],
    circ: ["..#..", ".#.#."],
    tilde: [".#..#", "#.##."],
    diaer: [".#.#.", "....."]
  };
  var COMPOSE = {
    "\xE1": ["a", "acute"],
    "\xE0": ["a", "grave"],
    "\xE2": ["a", "circ"],
    "\xE3": ["a", "tilde"],
    "\xE4": ["a", "diaer"],
    "\xE9": ["e", "acute"],
    "\xE8": ["e", "grave"],
    "\xEA": ["e", "circ"],
    "\xED": ["i", "acute"],
    "\xEC": ["i", "grave"],
    "\xEE": ["i", "circ"],
    "\xF3": ["o", "acute"],
    "\xF2": ["o", "grave"],
    "\xF4": ["o", "circ"],
    "\xF5": ["o", "tilde"],
    "\xF6": ["o", "diaer"],
    "\xFA": ["u", "acute"],
    "\xF9": ["u", "grave"],
    "\xFB": ["u", "circ"],
    "\xFC": ["u", "diaer"],
    "\xC1": ["A", "acute"],
    "\xC0": ["A", "grave"],
    "\xC2": ["A", "circ"],
    "\xC3": ["A", "tilde"],
    "\xC9": ["E", "acute"],
    "\xCA": ["E", "circ"],
    "\xCD": ["I", "acute"],
    "\xD3": ["O", "acute"],
    "\xD4": ["O", "circ"],
    "\xD5": ["O", "tilde"],
    "\xDA": ["U", "acute"]
  };
  var GLYPH_H = 11;
  function buildGlyph(ch) {
    if (ch === " ") return { w: 3, px: new Uint8Array(3 * GLYPH_H) };
    let base = ch, acc = null, ced = false;
    if (COMPOSE[ch]) {
      base = COMPOSE[ch][0];
      acc = COMPOSE[ch][1];
    }
    if (ch === "\xE7") {
      base = "c";
      ced = true;
    }
    if (ch === "\xC7") {
      base = "C";
      ced = true;
    }
    let rows = RAW[base];
    if (!rows) rows = RAW["?"];
    const isI = base === "i" && acc;
    let w = rows[0].length;
    if (isI) w = 3;
    const px2 = new Uint8Array(w * GLYPH_H);
    const set2 = (x, y) => {
      if (x >= 0 && x < w && y >= 0 && y < GLYPH_H) px2[y * w + x] = 1;
    };
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] !== "#") continue;
        if (isI) {
          if (r >= 2) set2(1, r + 2);
        } else set2(c, r + 2);
      }
    }
    if (acc) {
      const a = ACC[acc];
      const upper = base === base.toUpperCase() && base !== base.toLowerCase();
      const y0 = upper ? 0 : 2;
      if (isI) {
        const narrow = { acute: ["..#", ".#."], grave: ["#..", ".#."], circ: [".#.", "#.#"] }[acc] || [".#.", "..."];
        for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) if (narrow[r][c] === "#") set2(c, y0 + r);
      } else {
        const off = Math.floor((w - 5) / 2);
        for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) if (a[r][c] === "#") set2(c + off, y0 + r);
      }
    }
    if (ced) {
      const cx = Math.floor(w / 2);
      set2(cx, 9);
      set2(cx - 1, 10);
      set2(cx, 10);
    }
    return { w, px: px2 };
  }
  var PixelFont = class {
    constructor() {
      this.glyphs = /* @__PURE__ */ new Map();
      this.cache = /* @__PURE__ */ new Map();
      const chars = [];
      for (const k of Object.keys(RAW)) chars.push(k);
      for (const k of Object.keys(COMPOSE)) chars.push(k);
      chars.push("\xE7", "\xC7", " ");
      let x = 0;
      for (const ch of chars) {
        const g = buildGlyph(ch);
        g.x = x;
        x += g.w + 1;
        this.glyphs.set(ch, g);
      }
      this.atlasW = x;
      this.white = this._makeAtlas("#ffffff");
    }
    _makeAtlas(color) {
      const cv = document.createElement("canvas");
      cv.width = this.atlasW;
      cv.height = GLYPH_H;
      const ctx = cv.getContext("2d");
      const img = ctx.createImageData(this.atlasW, GLYPH_H);
      const c = hexToRgb(color);
      for (const g of this.glyphs.values()) {
        for (let y = 0; y < GLYPH_H; y++) for (let xx = 0; xx < g.w; xx++) {
          if (!g.px[y * g.w + xx]) continue;
          const i = (y * this.atlasW + g.x + xx) * 4;
          img.data[i] = c[0];
          img.data[i + 1] = c[1];
          img.data[i + 2] = c[2];
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return cv;
    }
    atlas(color) {
      let a = this.cache.get(color);
      if (!a) {
        a = this._makeAtlas(color);
        this.cache.set(color, a);
      }
      return a;
    }
    glyph(ch) {
      let g = this.glyphs.get(ch);
      if (!g) {
        const n = ch.normalize("NFD").replace(/[̀-ͯ]/g, "");
        g = this.glyphs.get(n) || this.glyphs.get("?");
      }
      return g;
    }
    measure(str, scale = 1) {
      let w = 0;
      for (const ch of str) w += this.glyph(ch).w + 1;
      return Math.max(0, w - 1) * scale;
    }
    // desenha texto; y = topo da caixa do glifo (inclui 2 linhas de acento)
    draw(ctx, str, x, y, color = "#e8e0d0", opts = {}) {
      const scale = opts.scale || 1;
      const align = opts.align || "left";
      str = String(str);
      let w = this.measure(str, scale);
      let cx = Math.round(x - (align === "center" ? w / 2 : align === "right" ? w : 0));
      const cy = Math.round(y);
      if (opts.shadow) {
        this._raw(ctx, str, cx + scale, cy + scale, opts.shadow, scale);
      }
      if (opts.outline) {
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]])
          this._raw(ctx, str, cx + dx * scale, cy + dy * scale, opts.outline, scale);
      }
      this._raw(ctx, str, cx, cy, color, scale);
      return w;
    }
    _raw(ctx, str, x, y, color, scale) {
      const at = this.atlas(color);
      for (const ch of str) {
        const g = this.glyph(ch);
        if (ch !== " ") ctx.drawImage(at, g.x, 0, g.w, GLYPH_H, x, y, g.w * scale, GLYPH_H * scale);
        x += (g.w + 1) * scale;
      }
    }
    wrap(str, maxW, scale = 1) {
      const out = [];
      for (const para of String(str).split("\n")) {
        const words = para.split(" ");
        let line = "";
        for (const wd of words) {
          const test = line ? line + " " + wd : wd;
          if (this.measure(test, scale) > maxW && line) {
            out.push(line);
            line = wd;
          } else line = test;
        }
        out.push(line);
      }
      return out;
    }
  };
  function hexToRgb(h) {
    h = h.replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const n = parseInt(h, 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }

  // src/input.js
  var BIND = {
    up: ["KeyW", "ArrowUp"],
    down: ["KeyS", "ArrowDown"],
    left: ["KeyA", "ArrowLeft"],
    right: ["KeyD", "ArrowRight"],
    run: ["ShiftLeft", "ShiftRight"],
    interact: ["KeyE", "Space"],
    throw: ["KeyQ"],
    pill: ["KeyR"],
    pause: ["Escape", "KeyP"],
    confirm: ["Enter", "Space", "KeyE"],
    back: ["Escape", "Backspace"],
    mute: ["KeyM"],
    skip: ["Tab"]
  };
  var PAD = {
    interact: [0],
    confirm: [0],
    back: [1],
    throw: [2],
    pill: [3],
    run: [4, 5, 6, 7],
    pause: [9],
    skip: [8],
    up: [12],
    down: [13],
    left: [14],
    right: [15]
  };
  var Input = class {
    constructor(canvas) {
      this.canvas = canvas;
      this.keys = /* @__PURE__ */ new Set();
      this.pressedKeys = /* @__PURE__ */ new Set();
      this.padDown = /* @__PURE__ */ new Set();
      this.padPrev = /* @__PURE__ */ new Set();
      this.mouse = { x: 0, y: 0, down: false, pressed: false, moved: false, active: false };
      this.device = "kb";
      this.stick = { x: 0, y: 0 };
      this.rstick = { x: 0, y: 0 };
      this.scale = 1;
      this.offX = 0;
      this.offY = 0;
      window.addEventListener("keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(e.code)) e.preventDefault();
        if (!this.keys.has(e.code)) this.pressedKeys.add(e.code);
        this.keys.add(e.code);
        this.device = "kb";
      });
      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.code);
      });
      window.addEventListener("blur", () => {
        this.keys.clear();
      });
      canvas.addEventListener("mousemove", (e) => {
        this._mouse(e);
        this.mouse.moved = true;
        this.mouse.active = true;
      });
      canvas.addEventListener("mousedown", (e) => {
        this._mouse(e);
        if (e.button === 0) {
          this.mouse.down = true;
          this.mouse.pressed = true;
        }
        this.device = "kb";
        this.mouse.active = true;
      });
      window.addEventListener("mouseup", (e) => {
        if (e.button === 0) this.mouse.down = false;
      });
      canvas.addEventListener("contextmenu", (e) => e.preventDefault());
      canvas.addEventListener("touchstart", (e) => {
        this.mouse.pressed = true;
        this.touch = true;
      }, { passive: true });
    }
    _mouse(e) {
      const r = this.canvas.getBoundingClientRect();
      this.mouse.x = (e.clientX - r.left) / (r.width / this.canvas.width);
      this.mouse.y = (e.clientY - r.top) / (r.height / this.canvas.height);
    }
    poll() {
      this.padPrev = this.padDown;
      this.padDown = /* @__PURE__ */ new Set();
      this.stick.x = 0;
      this.stick.y = 0;
      this.rstick.x = 0;
      this.rstick.y = 0;
      let pads = [];
      if (!this.noPads) {
        try {
          pads = navigator.getGamepads ? navigator.getGamepads() || [] : [];
        } catch (e) {
          this.noPads = true;
          pads = [];
        }
      }
      for (const p of pads) {
        if (!p) continue;
        p.buttons.forEach((b, i) => {
          if (b && (b.pressed || b.value > 0.5)) this.padDown.add(i);
        });
        const dz = (v) => Math.abs(v) < 0.22 ? 0 : v;
        const lx = dz(p.axes[0] || 0), ly = dz(p.axes[1] || 0);
        const rx = dz(p.axes[2] || 0), ry = dz(p.axes[3] || 0);
        if (lx || ly) {
          this.stick.x = lx;
          this.stick.y = ly;
        }
        if (rx || ry) {
          this.rstick.x = rx;
          this.rstick.y = ry;
        }
        if (this.padDown.size || lx || ly || rx || ry) this.device = "pad";
        break;
      }
    }
    endFrame() {
      this.pressedKeys.clear();
      this.mouse.pressed = false;
      this.mouse.moved = false;
    }
    down(a) {
      if (BIND[a] && BIND[a].some((k) => this.keys.has(k))) return true;
      if (PAD[a] && PAD[a].some((b) => this.padDown.has(b))) return true;
      return false;
    }
    pressed(a) {
      if (BIND[a] && BIND[a].some((k) => this.pressedKeys.has(k))) return true;
      if (PAD[a] && PAD[a].some((b) => this.padDown.has(b) && !this.padPrev.has(b))) return true;
      return false;
    }
    // movimento analógico normalizado
    move() {
      let x = 0, y = 0;
      if (this.down("left")) x -= 1;
      if (this.down("right")) x += 1;
      if (this.down("up")) y -= 1;
      if (this.down("down")) y += 1;
      if (this.stick.x || this.stick.y) {
        x = this.stick.x;
        y = this.stick.y;
      }
      const l = Math.hypot(x, y);
      if (l > 1) {
        x /= l;
        y /= l;
      }
      return { x, y };
    }
    // navegação de menu com repetição simples
    menuDelta() {
      let d = 0;
      if (this.pressed("up")) d = -1;
      if (this.pressed("down")) d = 1;
      const sy = this.stick.y;
      if (Math.abs(sy) > 0.6) {
        if (!this._stickLatch) {
          d = sy > 0 ? 1 : -1;
          this._stickLatch = true;
        }
      } else this._stickLatch = false;
      return d;
    }
    label(action) {
      const pad = this.device === "pad";
      const L = {
        interact: pad ? "A" : "E",
        throw: pad ? "X" : "Q",
        pill: pad ? "Y" : "R",
        run: pad ? "RT" : "Shift",
        pause: pad ? "Start" : "Esc",
        confirm: pad ? "A" : "Enter",
        back: pad ? "B" : "Esc",
        move: pad ? "Anal\xF3gico" : "WASD",
        skip: pad ? "Select" : "Tab"
      };
      return L[action] || action;
    }
  };

  // src/audio.js
  var NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var Sound = class {
    constructor() {
      this.ctx = null;
      this.ready = false;
      this.muted = false;
      this.music = null;
      this.musicStep = 0;
      this.nextStepTime = 0;
      this.heart = 0;
      this.nextBeat = 0;
      this.recordLevel = 0;
      this.chase = 0;
      this.ambient = "none";
      this.nextBird = 0;
      this.nextCricket = 0;
      this.nextMoan = 0;
    }
    init() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume();
        return;
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
      } catch (e) {
        return;
      }
      const c = this.ctx;
      this.master = c.createGain();
      this.master.gain.value = 0.8;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      this.master.connect(comp);
      comp.connect(c.destination);
      this.sfx = c.createGain();
      this.sfx.gain.value = 0.9;
      this.sfx.connect(this.master);
      this.mus = c.createGain();
      this.mus.gain.value = 0.45;
      this.mus.connect(this.master);
      this.amb = c.createGain();
      this.amb.gain.value = 0.5;
      this.amb.connect(this.master);
      this.verb = c.createConvolver();
      this.verb.buffer = this._impulse(2.8, 2.2);
      this.verbIn = c.createGain();
      this.verbIn.gain.value = 0.6;
      this.verbIn.connect(this.verb);
      this.verb.connect(this.master);
      const len = c.sampleRate * 2;
      this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this._setupLoops();
      this.ready = true;
    }
    _impulse(dur, decay) {
      const c = this.ctx, len = c.sampleRate * dur;
      const b = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = b.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return b;
    }
    _setupLoops() {
      const c = this.ctx;
      this.wind = c.createBufferSource();
      this.wind.buffer = this.noiseBuf;
      this.wind.loop = true;
      this.windF = c.createBiquadFilter();
      this.windF.type = "lowpass";
      this.windF.frequency.value = 380;
      this.windG = c.createGain();
      this.windG.gain.value = 0;
      this.wind.connect(this.windF);
      this.windF.connect(this.windG);
      this.windG.connect(this.amb);
      this.wind.start();
      this.siz = c.createBufferSource();
      this.siz.buffer = this.noiseBuf;
      this.siz.loop = true;
      const sf = c.createBiquadFilter();
      sf.type = "highpass";
      sf.frequency.value = 2800;
      this.sizG = c.createGain();
      this.sizG.gain.value = 0;
      this.siz.connect(sf);
      sf.connect(this.sizG);
      this.sizG.connect(this.sfx);
      this.siz.start();
      this.eng1 = c.createOscillator();
      this.eng1.type = "sawtooth";
      this.eng1.frequency.value = 42;
      this.eng2 = c.createOscillator();
      this.eng2.type = "square";
      this.eng2.frequency.value = 84;
      const ef = c.createBiquadFilter();
      ef.type = "lowpass";
      ef.frequency.value = 260;
      this.engG = c.createGain();
      this.engG.gain.value = 0;
      this.eng1.connect(ef);
      this.eng2.connect(ef);
      ef.connect(this.engG);
      this.engG.connect(this.sfx);
      this.eng1.start();
      this.eng2.start();
      this.drone = [];
      this.droneG = c.createGain();
      this.droneG.gain.value = 0;
      const df = c.createBiquadFilter();
      df.type = "lowpass";
      df.frequency.value = 500;
      for (const f of [NOTE(38), NOTE(38) * 1.006, NOTE(45) * 0.997]) {
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = f;
        o.connect(df);
        o.start();
        this.drone.push(o);
      }
      df.connect(this.droneG);
      this.droneG.connect(this.mus);
      this.droneG.connect(this.verbIn);
      this.recG = c.createGain();
      this.recG.gain.value = 0;
      this.recF = c.createBiquadFilter();
      this.recF.type = "lowpass";
      this.recF.frequency.value = 700;
      this.recF.connect(this.recG);
      this.recG.connect(this.mus);
      this.crackle = c.createBufferSource();
      this.crackle.buffer = this.noiseBuf;
      this.crackle.loop = true;
      const cf = c.createBiquadFilter();
      cf.type = "bandpass";
      cf.frequency.value = 3e3;
      cf.Q.value = 0.5;
      this.crG = c.createGain();
      this.crG.gain.value = 0;
      this.crackle.connect(cf);
      cf.connect(this.crG);
      this.crG.connect(this.mus);
      this.crackle.start();
    }
    // ---------------------------------------------------------------- primitivas
    tone({ type = "sine", freq = 440, freqEnd = null, dur = 0.2, vol = 0.3, attack = 5e-3, bus = null, pan = 0, delay = 0, verb = 0, filter = null }) {
      if (!this.ready || this.muted) return;
      const c = this.ctx, t = c.currentTime + delay;
      const o = c.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(Math.max(2e-4, vol), t + attack);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      let node = o;
      if (filter) {
        const f = c.createBiquadFilter();
        f.type = filter.type;
        f.frequency.value = filter.freq;
        if (filter.Q) f.Q.value = filter.Q;
        node.connect(f);
        node = f;
      }
      node.connect(g);
      const p = this._pan(pan);
      g.connect(p);
      p.connect(bus || this.sfx);
      if (verb) {
        const vg = c.createGain();
        vg.gain.value = verb;
        g.connect(vg);
        vg.connect(this.verbIn);
      }
      o.start(t);
      o.stop(t + dur + 0.05);
    }
    noise({ dur = 0.1, vol = 0.3, type = "bandpass", freq = 1e3, freqEnd = null, Q = 1, bus = null, pan = 0, delay = 0, verb = 0, attack = 2e-3 }) {
      if (!this.ready || this.muted) return;
      const c = this.ctx, t = c.currentTime + delay;
      const s = c.createBufferSource();
      s.buffer = this.noiseBuf;
      const f = c.createBiquadFilter();
      f.type = type;
      f.Q.value = Q;
      f.frequency.setValueAtTime(freq, t);
      if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(Math.max(2e-4, vol), t + attack);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      const p = this._pan(pan);
      s.connect(f);
      f.connect(g);
      g.connect(p);
      p.connect(bus || this.sfx);
      if (verb) {
        const vg = c.createGain();
        vg.gain.value = verb;
        g.connect(vg);
        vg.connect(this.verbIn);
      }
      s.start(t, Math.random() * 1.5);
      s.stop(t + dur + 0.05);
    }
    _pan(v) {
      const c = this.ctx;
      if (c.createStereoPanner) {
        const p = c.createStereoPanner();
        p.pan.value = clamp(v, -1, 1);
        return p;
      }
      return c.createGain();
    }
    // ---------------------------------------------------------------- efeitos
    step(kind = "soft", vol = 0.3, pan = 0) {
      if (kind === "heavy") {
        this.noise({ dur: 0.09, vol: vol * 0.7, type: "lowpass", freq: 500, pan });
        this.tone({ type: "sine", freq: 90, freqEnd: 50, dur: 0.1, vol: vol * 0.6, pan });
      } else if (kind === "run") {
        this.noise({ dur: 0.06, vol: vol * 0.6, type: "bandpass", freq: 900, Q: 0.8, pan });
      } else {
        this.noise({ dur: 0.05, vol: vol * 0.25, type: "lowpass", freq: 700, pan });
      }
    }
    hammer(vol = 0.6, pan = 0) {
      this.noise({ dur: 0.12, vol, type: "bandpass", freq: 1400, Q: 2, pan, verb: 0.4 });
      this.tone({ type: "triangle", freq: 180, freqEnd: 70, dur: 0.18, vol: vol * 0.8, pan, verb: 0.3 });
    }
    glass(vol = 0.6, pan = 0) {
      this.noise({ dur: 0.25, vol, type: "highpass", freq: 3e3, pan, verb: 0.3 });
      for (let i = 0; i < 5; i++) this.tone({ type: "sine", freq: 2500 + Math.random() * 3500, dur: 0.08 + Math.random() * 0.1, vol: vol * 0.25, delay: Math.random() * 0.15, pan });
    }
    whoosh() {
      this.noise({ dur: 0.25, vol: 0.18, type: "bandpass", freq: 600, freqEnd: 2200, Q: 1.2 });
    }
    pickup() {
      this.tone({ type: "sine", freq: 880, dur: 0.12, vol: 0.18 });
      this.tone({ type: "sine", freq: 1320, dur: 0.2, vol: 0.14, delay: 0.07 });
    }
    pill() {
      this.tone({ type: "square", freq: 660, dur: 0.05, vol: 0.06 });
      this.tone({ type: "sine", freq: 220, freqEnd: 110, dur: 0.2, vol: 0.2, delay: 0.1 });
      this.tone({ type: "sine", freq: 520, freqEnd: 1040, dur: 0.5, vol: 0.12, delay: 0.25, verb: 0.5 });
    }
    curtain(vol = 0.4, pan = 0) {
      this.noise({ dur: 0.35, vol: vol * 0.5, type: "bandpass", freq: 1800, freqEnd: 900, Q: 0.7, pan });
    }
    creak(vol = 0.4, pan = 0) {
      this.tone({ type: "sawtooth", freq: 140, freqEnd: 210, dur: 0.35, vol: vol * 0.25, pan, filter: { type: "bandpass", freq: 900, Q: 6 } });
    }
    thud(vol = 0.5, pan = 0) {
      this.tone({ type: "sine", freq: 110, freqEnd: 40, dur: 0.25, vol, pan });
      this.noise({ dur: 0.08, vol: vol * 0.4, type: "lowpass", freq: 400, pan });
    }
    beat(vol = 0.5) {
      this.tone({ type: "sine", freq: 62, freqEnd: 40, dur: 0.16, vol, bus: this.sfx });
      this.tone({ type: "sine", freq: 58, freqEnd: 38, dur: 0.14, vol: vol * 0.7, delay: 0.18, bus: this.sfx });
    }
    stinger() {
      for (const n of [50, 51, 56, 62, 63]) this.tone({ type: "sawtooth", freq: NOTE(n), freqEnd: NOTE(n) * 1.03, dur: 1.2, vol: 0.06, attack: 0.05, verb: 0.6, filter: { type: "lowpass", freq: 1800 } });
      this.noise({ dur: 0.6, vol: 0.15, type: "bandpass", freq: 400, freqEnd: 3e3, Q: 1 });
    }
    suspicious() {
      this.tone({ type: "triangle", freq: NOTE(74), dur: 0.25, vol: 0.12, verb: 0.4 });
      this.tone({ type: "triangle", freq: NOTE(75), dur: 0.4, vol: 0.1, delay: 0.12, verb: 0.4 });
    }
    groan(vol = 0.4, pan = 0) {
      this.tone({ type: "sawtooth", freq: 95, freqEnd: 70, dur: 0.9, vol: vol * 0.3, attack: 0.15, pan, filter: { type: "bandpass", freq: 500, Q: 3 } });
    }
    moan(vol = 0.3, pan = 0) {
      const f = 80 + Math.random() * 60;
      this.tone({ type: "sawtooth", freq: f, freqEnd: f * 0.7, dur: 1.4, vol: vol * 0.25, attack: 0.3, pan, verb: 0.5, filter: { type: "bandpass", freq: 380 + Math.random() * 300, Q: 4 } });
    }
    voice(pitch = 100, vol = 0.3, pan = 0, n = 4) {
      for (let i = 0; i < n; i++) {
        const f = pitch * (0.9 + Math.random() * 0.3);
        const formant = [700, 1100, 450, 900, 600][Math.floor(Math.random() * 5)];
        this.tone({ type: "sawtooth", freq: f, freqEnd: f * 0.92, dur: 0.11, vol: vol * 0.35, delay: i * 0.12, pan, filter: { type: "bandpass", freq: formant, Q: 4 } });
      }
    }
    burnHit() {
      this.noise({ dur: 0.3, vol: 0.25, type: "highpass", freq: 2e3 });
    }
    ui(kind = "move") {
      if (kind === "move") this.tone({ type: "square", freq: 440, dur: 0.04, vol: 0.05 });
      else if (kind === "select") {
        this.tone({ type: "square", freq: 523, dur: 0.06, vol: 0.06 });
        this.tone({ type: "square", freq: 784, dur: 0.1, vol: 0.06, delay: 0.06 });
      } else if (kind === "back") this.tone({ type: "square", freq: 330, freqEnd: 220, dur: 0.1, vol: 0.06 });
    }
    type() {
      this.noise({ dur: 0.02, vol: 0.05, type: "bandpass", freq: 2500, Q: 3 });
    }
    caught() {
      this.hammer(0.9);
      this.hammer(0.8);
      this.tone({ type: "sawtooth", freq: NOTE(38), dur: 2.5, vol: 0.2, attack: 0.01, verb: 0.8, filter: { type: "lowpass", freq: 600 } });
      this.noise({ dur: 1.5, vol: 0.3, type: "lowpass", freq: 300, verb: 0.6 });
    }
    saved() {
      for (const [i, n] of [62, 65, 69, 74].entries()) this.tone({ type: "triangle", freq: NOTE(n), dur: 0.8, vol: 0.09, delay: i * 0.09, verb: 0.6 });
    }
    dawn() {
      for (const [i, n] of [50, 57, 62, 66].entries()) this.tone({ type: "sine", freq: NOTE(n), dur: 3, vol: 0.08, attack: 0.6, delay: i * 0.3, verb: 0.8 });
    }
    // ---------------------------------------------------------------- contínuos
    setSizzle(v) {
      if (this.ready) this.sizG.gain.setTargetAtTime(this.muted ? 0 : v * 0.18, this.ctx.currentTime, 0.05);
    }
    setEngine(v, pitch = 1) {
      if (!this.ready) return;
      const t = this.ctx.currentTime;
      this.engG.gain.setTargetAtTime(this.muted ? 0 : v * 0.18, t, 0.2);
      this.eng1.frequency.setTargetAtTime(38 * pitch, t, 0.2);
      this.eng2.frequency.setTargetAtTime(76 * pitch, t, 0.2);
    }
    setDrone(v) {
      if (this.ready) this.droneG.gain.setTargetAtTime(this.muted ? 0 : v * 0.05, this.ctx.currentTime, 0.8);
    }
    setHeart(v) {
      this.heart = v;
    }
    setRecord(v) {
      this.recordLevel = v;
      if (!this.ready) return;
      this.recG.gain.setTargetAtTime(this.muted ? 0 : v, this.ctx.currentTime, 0.3);
      this.crG.gain.setTargetAtTime(this.muted ? 0 : v * 0.05, this.ctx.currentTime, 0.3);
    }
    setAmbient(kind) {
      this.ambient = kind;
      if (!this.ready) return;
      const t = this.ctx.currentTime;
      const v = kind === "day" ? 0.22 : kind === "night" ? 0.16 : kind === "inside" ? 0.06 : 0;
      this.windG.gain.setTargetAtTime(this.muted ? 0 : v, t, 0.8);
      this.windF.frequency.setTargetAtTime(kind === "night" ? 260 : 420, t, 0.8);
    }
    setChase(v) {
      this.chase = v;
    }
    playMusic(name) {
      if (this.music === name) return;
      this.music = name;
      this.musicStep = 0;
      if (this.ready) this.nextStepTime = this.ctx.currentTime + 0.1;
    }
    stopMusic() {
      this.music = null;
    }
    toggleMute() {
      this.muted = !this.muted;
      if (this.ready) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.8, this.ctx.currentTime, 0.05);
      return this.muted;
    }
    // chamado a cada frame
    update() {
      if (!this.ready) return;
      const c = this.ctx, now = c.currentTime;
      if (this.heart > 0.05) {
        if (now >= this.nextBeat) {
          this.beat(0.15 + this.heart * 0.45);
          const bpm = 60 + this.heart * 80;
          this.nextBeat = now + 60 / bpm;
        }
      }
      if (this.ambient === "day" && now > this.nextBird) {
        this.nextBird = now + 3 + Math.random() * 7;
        const f = 2200 + Math.random() * 1500, pan = Math.random() * 2 - 1;
        for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++)
          this.tone({ type: "sine", freq: f, freqEnd: f * (1.2 + Math.random() * 0.3), dur: 0.08, vol: 0.035, delay: i * 0.11, pan, bus: this.amb });
      }
      if (this.ambient === "night" && now > this.nextCricket) {
        this.nextCricket = now + 0.6 + Math.random() * 1.6;
        const pan = Math.random() * 2 - 1;
        for (let i = 0; i < 3; i++) this.tone({ type: "sine", freq: 4400 + Math.random() * 300, dur: 0.03, vol: 0.02, delay: i * 0.05, pan, bus: this.amb });
      }
      if (this.music || this.recordLevel > 1e-3 || this.chase > 0) {
        const spb = 60 / (this.music === "chase" ? 140 : 72) / 2;
        if (this.nextStepTime < now - 0.5) this.nextStepTime = now + 0.05;
        while (this.nextStepTime < now + 0.15) {
          this._musicStep(this.musicStep, this.nextStepTime);
          this.musicStep++;
          this.nextStepTime += spb;
        }
      }
    }
    _pianoNote(n, t, vol, dur = 1.6, bus = null) {
      const c = this.ctx;
      for (const [mult, type, v] of [[1, "triangle", 1], [2, "sine", 0.3], [3, "sine", 0.08]]) {
        const o = c.createOscillator();
        o.type = type;
        o.frequency.value = NOTE(n) * mult;
        const g = c.createGain();
        g.gain.setValueAtTime(1e-4, t);
        g.gain.exponentialRampToValueAtTime(vol * v, t + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
        o.connect(g);
        g.connect(bus || this.mus);
        g.connect(this.verbIn);
        o.start(t);
        o.stop(t + dur + 0.05);
      }
    }
    _musicStep(step, t) {
      const chords = [[50, 53, 57, 62], [46, 50, 53, 58], [53, 57, 60, 65], [45, 49, 52, 57]];
      const melody = [74, -1, 72, -1, 69, -1, 70, 69, 65, -1, -1, -1, 67, -1, 69, -1, 72, -1, 70, -1, 69, 65, 64, -1, 62, -1, -1, -1, -1, -1, -1, -1];
      if (this.music === "title" || this.music === "story" || this.music === "credits") {
        const bar = Math.floor(step / 8) % 4, s = step % 8;
        const ch = chords[bar];
        const arp = [0, 1, 2, 3, 2, 1, 2, 1];
        const vol = this.music === "story" ? 0.05 : 0.07;
        if (this.music !== "story" || s % 2 === 0) this._pianoNote(ch[arp[s]] + (s === 0 ? -12 : 0), t, s === 0 ? vol * 1.3 : vol);
        if (this.music !== "story") {
          const m = melody[step % 32];
          if (m > 0 && Math.floor(step / 32) % 2 === 1) this._pianoNote(m, t, 0.06, 2.2);
        }
      }
      if (this.music === "day") {
        if (step % 16 === 0 && Math.random() < 0.6) {
          const pool = [62, 63, 69, 70, 74, 75];
          this._pianoNote(pool[Math.floor(Math.random() * pool.length)], t, 0.035, 3);
        }
      }
      if (this.chase > 0.01) {
        const bass = [38, 38, 41, 38, 40, 38, 37, 38];
        const c = this.ctx;
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = NOTE(bass[step % 8]);
        const f = c.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = 500;
        const g = c.createGain();
        g.gain.setValueAtTime(1e-4, t);
        g.gain.exponentialRampToValueAtTime(0.12 * this.chase, t + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-4, t + 0.2);
        o.connect(f);
        f.connect(g);
        g.connect(this.mus);
        o.start(t);
        o.stop(t + 0.25);
      }
      if (this.recordLevel > 1e-3) {
        const waltz = [[62, 66, 69], [-1], [74], [73], [-1], [71], [69, 73, 76], [-1], [74], [69], [-1], [66], [67, 71, 74], [-1], [71], [69], [-1], [67], [66, 69, 74], [-1], [-1], [-1], [-1], [-1]];
        const ev = waltz[step % waltz.length];
        for (const n of ev) if (n > 0) this._pianoNote(n - 12, t, 0.5, 1.2, this.recF);
        if (step % 3 === 0) this._pianoNote([38, 43, 45, 38][Math.floor(step / 6) % 4], t, 0.5, 1, this.recF);
      }
    }
  };
  var sound = new Sound();

  // src/sprites.js
  var T = 16;
  var PAL = {
    ink: "#0b0d14",
    ink2: "#151824",
    bone: "#e8e0d0",
    bone2: "#b9b0a0",
    dim: "#7d776e",
    red: "#c0392b",
    red2: "#7a1f24",
    blood: "#6e1a1f",
    blood2: "#9a2a2f",
    sun: "#ffe2a0",
    sunHot: "#fff4d0",
    flash: "#fff0b8",
    night: "#141a2b",
    night2: "#1f2840",
    night3: "#2e3b5c",
    gold: "#d9b25a",
    green: "#7fa06a",
    blue: "#6f9fb5"
  };
  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }
  function rng(seed) {
    let s = seed * 2654435761 >>> 0;
    return () => {
      s ^= s << 13;
      s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5;
      s >>>= 0;
      return s % 1e5 / 1e5;
    };
  }
  function px(ctx, x, y, c, w = 1, h = 1) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  }
  var TPL = {
    down: [
      "................",
      "................",
      "....oooooooo....",
      "...ohhhhhhhho...",
      "...ohhhhhhhho...",
      "...ohssssssho...",
      "...ohsessesho...",
      "...ohssssssho...",
      "....oSssssSo....",
      ".....oSSSSo.....",
      "...otttttttto...",
      "..otttttttttto..",
      "..otTttttttTto..",
      "..otTttttttTto..",
      "..osTTaaaaTTso..",
      "...ooppppppoo...",
      "....opppPppo....",
      "....opPoopPo....",
      "....obboobbo....",
      ".....oo..oo....."
    ],
    up: [
      "................",
      "................",
      "....oooooooo....",
      "...ohhhhhhhho...",
      "...ohhhhhhhho...",
      "...ohhhhhhhho...",
      "...ohhhhhhhho...",
      "...ohHhhhhHho...",
      "....oHHHHHHo....",
      ".....oSSSSo.....",
      "...otttttttto...",
      "..otttttttttto..",
      "..otTttttttTto..",
      "..otTTttttTTto..",
      "..osTTTTTTTTso..",
      "...ooppppppoo...",
      "....opppPppo....",
      "....opPoopPo....",
      "....obboobbo....",
      ".....oo..oo....."
    ],
    right: [
      "................",
      "................",
      ".....oooooo.....",
      "....ohhhhhhho...",
      "...ohhhhhhhho...",
      "...ohhhhhssso...",
      "...ohhhhsseso...",
      "...ohhhssssso...",
      "....ohHSssso....",
      ".....oSSSSo.....",
      "....otttttto....",
      "....ottTttto....",
      "....ottTttto....",
      "....ottTttto....",
      "....otasatto....",
      ".....oppppo.....",
      ".....oppPpo.....",
      ".....opPpPo.....",
      ".....obbbbbo....",
      "......oooooo...."
    ],
    rightWalk: [
      // pernas abertas (linhas 15-19)
      ".....oppppo.....",
      "....oppPPppo....",
      "...opPo..opPo...",
      "...obbo..obbbo..",
      "....oo....ooo..."
    ]
  };
  var LYING = [
    "................",
    ".oooo.ooooooo...",
    "ohhhhooTtttttooo",
    "ohssshottttttppo",
    "ohsSsSostttttppb",
    "ohssshottttttppo",
    "ohhhhooTtttttooo",
    ".oooo.ooooooo..."
  ];
  function gridToCanvas(grid2, pal) {
    const h = grid2.length, w = grid2[0].length;
    const c = makeCanvas(w, h);
    const ctx = c.getContext("2d");
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ch = grid2[y][x];
      if (ch === "." || !pal[ch]) continue;
      px(ctx, x, y, pal[ch]);
    }
    return c;
  }
  function cloneGrid(g) {
    return g.map((r) => r.split(""));
  }
  function setG(g, x, y, ch) {
    if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch;
  }
  function applyStyle(g, view, style) {
    if (style.includes("long")) {
      if (view === "down") {
        for (let y = 8; y <= 12; y++) {
          setG(g, 3, y, "h");
          setG(g, 12, y, "h");
          setG(g, 2, y, "o");
          setG(g, 13, y, "o");
        }
        setG(g, 4, 8, "h");
        setG(g, 11, 8, "h");
        setG(g, 3, 13, "o");
        setG(g, 12, 13, "o");
      } else if (view === "up") {
        for (let y = 8; y <= 13; y++) {
          setG(g, 3, y, "o");
          setG(g, 12, y, "o");
          for (let x = 4; x <= 11; x++) setG(g, x, y, x === 4 || x === 11 ? "H" : "h");
        }
        for (let x = 4; x <= 11; x++) setG(g, x, 14, "o");
      } else if (view === "right") {
        for (let y = 8; y <= 13; y++) {
          setG(g, 3, y, "o");
          setG(g, 4, y, "h");
          setG(g, 5, y, "H");
        }
        setG(g, 4, 14, "o");
        setG(g, 5, 14, "o");
      }
    }
    if (style.includes("beard")) {
      if (view === "down") {
        for (let x = 5; x <= 10; x++) setG(g, x, 8, "h");
        for (let x = 6; x <= 9; x++) setG(g, x, 9, "H");
        setG(g, 7, 7, "H");
        setG(g, 8, 7, "H");
      } else if (view === "right") {
        for (let x = 8; x <= 11; x++) setG(g, x, 7, "h");
        for (let x = 7; x <= 10; x++) setG(g, x, 8, "H");
        setG(g, 7, 9, "H");
        setG(g, 8, 9, "H");
      }
    }
    if (style.includes("bald")) {
      if (view !== "up") {
        for (let x = 5; x <= 10; x++) setG(g, x, 3, "s");
        for (let x = 6; x <= 9; x++) setG(g, x, 4, "s");
      } else {
        for (let x = 5; x <= 10; x++) setG(g, x, 3, "S");
        for (let x = 5; x <= 10; x++) setG(g, x, 4, "S");
      }
    }
    if (style.includes("coat")) {
      if (view === "down" || view === "up") {
        for (let x = 4; x <= 11; x++) setG(g, x, 15, x === 4 || x === 11 ? "o" : "T");
        setG(g, 3, 15, ".");
        setG(g, 12, 15, ".");
      } else {
        for (let x = 6; x <= 9; x++) setG(g, x, 15, "T");
      }
    }
    if (style.includes("dead")) {
      if (view !== "right") {
        setG(g, 5, 12, "S");
        setG(g, 10, 13, "S");
        setG(g, 7, 11, "T");
      } else {
        setG(g, 6, 12, "S");
      }
    }
  }
  function legLift(g, x0, x1) {
    for (let x = x0; x <= x1; x++) {
      for (let y = 16; y <= 18; y++) g[y][x] = g[y + 1][x];
      g[19][x] = ".";
    }
  }
  function makeCharacter(pal, style = "") {
    const out = {};
    const views = ["down", "up", "right"];
    for (const v of views) {
      const base = cloneGrid(TPL[v]);
      applyStyle(base, v, style);
      const frames = [gridToCanvas(base.map((r) => r.join("")), pal)];
      if (v === "right") {
        const w = cloneGrid(TPL[v]);
        for (let i = 0; i < 5; i++) w[15 + i] = TPL.rightWalk[i].split("");
        applyStyle(w, v, style);
        frames.push(gridToCanvas(w.map((r) => r.join("")), pal));
        frames.push(frames[0]);
      } else {
        const a = cloneGrid(base.map((r) => r.join("")));
        legLift(a, 4, 7);
        const b = cloneGrid(base.map((r) => r.join("")));
        legLift(b, 8, 11);
        frames.push(gridToCanvas(a.map((r) => r.join("")), pal));
        frames.push(gridToCanvas(b.map((r) => r.join("")), pal));
      }
      out[v] = frames;
    }
    out.left = out.right.map((fr) => mirror(fr));
    return out;
  }
  function mirror(cv) {
    const c = makeCanvas(cv.width, cv.height);
    const ctx = c.getContext("2d");
    ctx.translate(cv.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(cv, 0, 0);
    return c;
  }
  function makeLying(pal, staked = false) {
    const c = makeCanvas(16, 12);
    const ctx = c.getContext("2d");
    if (staked) {
      ctx.fillStyle = PAL.blood;
      ctx.beginPath();
      ctx.ellipse(9, 7, 7, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, 5, 9, PAL.blood2, 3, 1);
      px(ctx, 11, 4, PAL.blood2, 2, 1);
    }
    const g = gridToCanvas(LYING, pal);
    ctx.drawImage(g, 0, 2);
    if (staked) {
      px(ctx, 9, 1, "#3b2a1c", 2, 6);
      px(ctx, 9, 1, "#8a6a44", 1, 5);
      px(ctx, 9, 0, "#a5845a", 2, 1);
    }
    return c;
  }
  var CHAR_PALS = {
    ruth: { o: "#0b0d14", h: "#2b1d24", H: "#170f14", s: "#cdc4cf", S: "#988ea4", e: "#c23a42", t: "#3d5a4b", T: "#283f34", p: "#2a2a38", P: "#1b1b26", b: "#181212", a: "#7a6040" },
    neville: { o: "#0b0d14", h: "#d2b05a", H: "#a2853c", s: "#e0b18a", S: "#b08062", e: "#2a4f7a", t: "#857648", T: "#5f5432", p: "#384868", P: "#26324c", b: "#3b2a1e", a: "#4a3220" },
    tomas: { o: "#0b0d14", h: "#4a3426", H: "#2e2018", s: "#c9c1c6", S: "#958c9c", e: "#c23a42", t: "#6a4a3a", T: "#4c3428", p: "#3a3a44", P: "#26262e", b: "#1d1612", a: "#8a7a5a" },
    dead1: { o: "#0b0d14", h: "#3a3a36", H: "#24241f", s: "#8e9886", S: "#646d5f", e: "#e04848", t: "#4a4540", T: "#34302c", p: "#3a3430", P: "#26221f", b: "#1a1714", a: "#5a524a" },
    dead2: { o: "#0b0d14", h: "#5a4a3a", H: "#3a2e24", s: "#9a9488", S: "#6e695f", e: "#e04848", t: "#5a3a3a", T: "#3e2828", p: "#2e3440", P: "#1e222c", b: "#1a1714", a: "#6a5a4a" },
    cortman: { o: "#0b0d14", h: "#2a2622", H: "#18140f", s: "#a09a8c", S: "#736e62", e: "#ff5050", t: "#3e4a5a", T: "#2a3442", p: "#2e2e30", P: "#1e1e20", b: "#141210", a: "#c8b070" }
  };
  function crowdPal(i) {
    const shirts = [["#5a4a6a", "#3e3250"], ["#6a5a3a", "#4a3e28"], ["#3a5a6a", "#283e4a"], ["#6a3a3a", "#4a2828"], ["#4a6a4a", "#324a32"], ["#5a5a5a", "#3e3e3e"], ["#7a6a5a", "#56483c"]];
    const hairs = [["#2a1e18", "#18110c"], ["#5a4030", "#3a2a1e"], ["#8a7a6a", "#5a4e44"], ["#1a1a1e", "#0e0e12"], ["#6a3a22", "#4a2616"]];
    const sh = shirts[i % shirts.length], hr = hairs[(i * 3 + 1) % hairs.length];
    return { o: "#0b0d14", h: hr[0], H: hr[1], s: "#c8c0ca", S: "#958ca0", e: "#c23a42", t: sh[0], T: sh[1], p: "#2c2c36", P: "#1c1c24", b: "#161210", a: "#7a6a50" };
  }
  var COL = {
    wood: ["#5a4030", "#634634", "#4f3828", "#6e5038", "#45301f"],
    tile: ["#8b877d", "#9a968b", "#77746b"],
    carpet: ["#5b3242", "#683b4c", "#4a2836", "#7a4a5a"],
    grass: ["#5c5f36", "#666a3c", "#525530", "#73763f", "#7a6a45"],
    dirt: ["#6c553c", "#5e4a34", "#7a6246"],
    asphalt: ["#37383d", "#3e3f44", "#313237", "#2a2b2f"],
    side: ["#85827a", "#7c7972", "#6c6963", "#8f8c84"],
    wallTop: "#211d26",
    wallTop2: "#2c2733",
    wallEdge: "#3d3746",
    paper: ["#5c4b4e", "#665457", "#4a3c3f"]
  };
  function drawFloor(ctx, kind, x, y, seed) {
    const r = rng(seed);
    if (kind === "wood") {
      px(ctx, x, y, COL.wood[0], T, T);
      for (let row = 0; row < 4; row++) {
        const yy = y + row * 4;
        const shade = r() < 0.3 ? COL.wood[1] : r() < 0.5 ? COL.wood[0] : COL.wood[2];
        px(ctx, x, yy, shade, T, 4);
        px(ctx, x, yy + 3, COL.wood[4], T, 1);
        const seam = Math.floor(r() * 16);
        px(ctx, x + seam, yy, COL.wood[4], 1, 3);
        if (r() < 0.4) px(ctx, x + Math.floor(r() * 14), yy + 1, COL.wood[3], 2, 1);
      }
    } else if (kind === "tile") {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        px(ctx, x + i * 8, y + j * 8, (i + j) % 2 ? COL.tile[0] : COL.tile[1], 8, 8);
      }
      px(ctx, x, y + 7, COL.tile[2], T, 1);
      px(ctx, x + 7, y, COL.tile[2], 1, T);
      if (r() < 0.3) px(ctx, x + 2 + Math.floor(r() * 10), y + 2 + Math.floor(r() * 10), "#6a675f", 2, 1);
    } else if (kind === "carpet") {
      px(ctx, x, y, COL.carpet[0], T, T);
      for (let i = 0; i < 16; i += 4) for (let j = 0; j < 16; j += 4) {
        if ((i + j) / 4 % 2 === 0) px(ctx, x + i + 1, y + j + 1, COL.carpet[1], 2, 2);
      }
      if (r() < 0.5) px(ctx, x + Math.floor(r() * 15), y + Math.floor(r() * 15), COL.carpet[2], 1, 1);
    } else if (kind === "grass") {
      px(ctx, x, y, COL.grass[0], T, T);
      for (let i = 0; i < 18; i++) {
        const c = r() < 0.5 ? COL.grass[1] : COL.grass[2];
        px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), c, 1, 1);
      }
      for (let i = 0; i < 3; i++) {
        const gx = x + Math.floor(r() * 15), gy = y + Math.floor(r() * 14);
        px(ctx, gx, gy, COL.grass[3], 1, 2);
      }
      if (r() < 0.2) px(ctx, x + Math.floor(r() * 10), y + Math.floor(r() * 12), COL.grass[4], 5, 3);
    } else if (kind === "dirt") {
      px(ctx, x, y, COL.dirt[0], T, T);
      for (let i = 0; i < 14; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), r() < 0.5 ? COL.dirt[1] : COL.dirt[2], 1, 1);
    } else if (kind === "asphalt" || kind === "lane") {
      px(ctx, x, y, COL.asphalt[0], T, T);
      for (let i = 0; i < 20; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), r() < 0.5 ? COL.asphalt[1] : COL.asphalt[2], 1, 1);
      if (r() < 0.15) {
        let cx = x + Math.floor(r() * 12), cy = y + Math.floor(r() * 12);
        for (let k = 0; k < 6; k++) {
          px(ctx, cx, cy, COL.asphalt[3]);
          cx += r() < 0.5 ? 1 : 0;
          cy += 1;
        }
      }
      if (kind === "lane") px(ctx, x + 3, y + 7, "#a08c4e", 10, 2);
    } else if (kind === "side") {
      px(ctx, x, y, COL.side[0], T, T);
      for (let i = 0; i < 12; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), r() < 0.5 ? COL.side[1] : COL.side[3], 1, 1);
      px(ctx, x, y + 15, COL.side[2], T, 1);
      px(ctx, x + 15, y, COL.side[2], 1, T);
    }
  }
  function wallFaceColors(kind) {
    if (kind === "paper") return { face: COL.paper[0], stripe: COL.paper[1], base: "#3a2e2c", trim: "#7a6858" };
    return kind;
  }
  var HOUSE_SIDINGS = [
    { face: "#4c5a6a", stripe: "#435060", base: "#2c343e", trim: "#8a96a2" },
    // azul
    { face: "#6a5a48", stripe: "#5e4f3f", base: "#3a3026", trim: "#a8977e" },
    // bege
    { face: "#5a4a5a", stripe: "#4f404f", base: "#332833", trim: "#968696" },
    // lilás
    { face: "#4f5e4a", stripe: "#455240", base: "#2c3628", trim: "#8a9a82" },
    // verde
    { face: "#6e4a40", stripe: "#613f36", base: "#3c2a24", trim: "#a8857a" },
    // tijolo
    { face: "#5e5e5a", stripe: "#525250", base: "#34342f", trim: "#9a9a92" }
    // cinza
  ];
  function drawWall(ctx, x, y, hasFace, faceKind, topEdge, seed) {
    const r = rng(seed);
    px(ctx, x, y, COL.wallTop, T, T);
    for (let i = 0; i < 6; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), COL.wallTop2, 1, 1);
    if (topEdge) px(ctx, x, y, COL.wallEdge, T, 1);
    if (hasFace) {
      const f = wallFaceColors(faceKind);
      px(ctx, x, y + 6, f.trim, T, 1);
      px(ctx, x, y + 7, f.face, T, 9);
      if (faceKind === "paper") {
        for (let i = 1; i < 16; i += 4) px(ctx, x + i, y + 7, f.stripe, 1, 7);
        if (r() < 0.2) px(ctx, x + 3 + Math.floor(r() * 8), y + 9, "#4a3a3c", 2, 2);
      } else {
        for (let j = 9; j < 15; j += 3) px(ctx, x, y + j, f.stripe, T, 1);
      }
      px(ctx, x, y + 14, f.base, T, 2);
    }
  }
  function drawWindow(ctx, x, y, hasFace, faceKind, open, sunlit, orient) {
    if (hasFace) {
      const f = wallFaceColors(faceKind);
      px(ctx, x, y, COL.wallTop, T, 6);
      px(ctx, x, y + 6, f.trim, T, 1);
      px(ctx, x, y + 7, f.face, T, 9);
      px(ctx, x + 1, y + 7, "#6a5a48", 14, 8);
      px(ctx, x + 2, y + 8, sunlit ? "#c9e4ee" : "#58889c", 12, 6);
      px(ctx, x + 3, y + 9, sunlit ? "#ffffff" : "#7fb0c4", 3, 1);
      px(ctx, x + 7, y + 8, "#6a5a48", 1, 6);
      px(ctx, x, y + 14, f.base, T, 2);
      if (open) {
        px(ctx, x + 2, y + 8, "#8a3a3a", 2, 6);
        px(ctx, x + 12, y + 8, "#8a3a3a", 2, 6);
      } else {
        px(ctx, x + 2, y + 8, "#8a3a3a", 12, 6);
        for (let i = 3; i < 14; i += 3) px(ctx, x + i, y + 8, "#a24848", 1, 6);
      }
    } else {
      px(ctx, x, y, COL.wallTop, T, T);
      const vx = orient === "v";
      if (vx) {
        px(ctx, x + 5, y + 1, "#6a5a48", 6, 14);
        px(ctx, x + 6, y + 2, sunlit ? "#c9e4ee" : "#58889c", 4, 12);
        if (!open) px(ctx, x + 6, y + 2, "#8a3a3a", 4, 12);
        else {
          px(ctx, x + 6, y + 2, "#8a3a3a", 4, 2);
          px(ctx, x + 6, y + 12, "#8a3a3a", 4, 2);
        }
      } else {
        px(ctx, x + 1, y + 5, "#6a5a48", 14, 6);
        px(ctx, x + 2, y + 6, sunlit ? "#c9e4ee" : "#58889c", 12, 4);
        if (!open) px(ctx, x + 2, y + 6, "#8a3a3a", 12, 4);
      }
    }
  }
  function drawDoorway(ctx, x, y, orient) {
    if (orient === "h") {
      px(ctx, x, y + 6, "#3e2c1e", T, 4);
      px(ctx, x, y + 7, "#7a5a3e", T, 2);
      px(ctx, x, y, "#1c1820", 2, T);
      px(ctx, x + 14, y, "#1c1820", 2, T);
      px(ctx, x + 2, y + 1, "#6b4a30", 2, 12);
      px(ctx, x + 2, y + 1, "#80593a", 1, 12);
    } else {
      px(ctx, x + 6, y, "#3e2c1e", 4, T);
      px(ctx, x + 7, y, "#7a5a3e", 2, T);
      px(ctx, x, y, "#1c1820", T, 2);
      px(ctx, x, y + 14, "#1c1820", T, 2);
      px(ctx, x + 1, y + 2, "#6b4a30", 12, 2);
      px(ctx, x + 1, y + 2, "#80593a", 12, 1);
    }
  }
  function drawFurniture(ctx, ch, x, y, nb, seed) {
    const r = rng(seed);
    switch (ch) {
      case "B": {
        const vertical = nb.u || nb.d;
        if (vertical) {
          px(ctx, x + 1, y + (nb.u ? 0 : 1), "#4a3222", 14, nb.u ? nb.d ? 16 : 15 : 15);
          px(ctx, x + 2, y + (nb.u ? 0 : 2), "#7d7fa0", 12, nb.u ? 14 : 13);
          if (!nb.u) {
            px(ctx, x + 3, y + 3, "#d6d0c2", 10, 4);
            px(ctx, x + 3, y + 6, "#b0aa9c", 10, 1);
          } else {
            px(ctx, x + 2, y, "#5c5f86", 12, 14);
            px(ctx, x + 2, y + 2, "#6a6d94", 12, 1);
          }
          px(ctx, x + 1, y + 15, "#2a1c12", 14, 1);
        } else {
          px(ctx, x + 1, y + 2, "#4a3222", 14, 13);
          px(ctx, x + 2, y + 3, "#7d7fa0", 12, 11);
          px(ctx, x + 3, y + 4, "#d6d0c2", 10, 3);
          px(ctx, x + 2, y + 8, "#5c5f86", 12, 6);
        }
        break;
      }
      case "A": {
        const L = !nb.l, R = !nb.r;
        px(ctx, x, y, "#3e2a1c", T, 5);
        px(ctx, x, y + 5, "#6b4a33", T, 11);
        px(ctx, x, y + 5, "#7d5a40", T, 1);
        if (L) px(ctx, x, y, "#2a1c12", 1, T);
        if (R) px(ctx, x + 15, y, "#2a1c12", 1, T);
        px(ctx, x + 7, y + 6, "#4a3222", 1, 10);
        px(ctx, x + 5, y + 10, "#c9a86a", 1, 2);
        px(ctx, x + 9, y + 10, "#c9a86a", 1, 2);
        px(ctx, x, y + 15, "#2a1c12", T, 1);
        break;
      }
      case "L": {
        px(ctx, x + (nb.l ? 0 : 1), y + 2, "#d8d3c8", nb.l && nb.r ? 16 : 15, 13);
        px(ctx, x + (nb.l ? 0 : 3), y + 4, "#9fb0b8", nb.l ? nb.r ? 16 : 13 : nb.r ? 13 : 10, 9);
        if (!nb.l) px(ctx, x + 4, y + 6, "#8a8a8a", 2, 2);
        break;
      }
      case "S": {
        px(ctx, x, y + 2, "#5a2e2e", T, 5);
        px(ctx, x, y + 7, "#7a4242", T, 7);
        px(ctx, x, y + 7, "#8a5050", T, 1);
        if (!nb.l) px(ctx, x, y + 2, "#4a2424", 3, 12);
        if (!nb.r) px(ctx, x + 13, y + 2, "#4a2424", 3, 12);
        px(ctx, x, y + 14, "#2a1616", T, 1);
        if (nb.r) px(ctx, x + 15, y + 8, "#6a3636", 1, 6);
        break;
      }
      case "T": {
        const x0 = nb.l ? 0 : 1, x1 = nb.r ? 16 : 15, y0 = nb.u ? 0 : 2, y1 = nb.d ? 16 : 13;
        px(ctx, x + x0, y + y0, "#6e4b33", x1 - x0, y1 - y0);
        px(ctx, x + x0, y + y0, "#7e5a3e", x1 - x0, 1);
        if (!nb.d) px(ctx, x + x0, y + y1, "#3a2618", x1 - x0, 2);
        if (r() < 0.4) px(ctx, x + 5 + Math.floor(r() * 5), y + 5 + Math.floor(r() * 4), "#c8c0b0", 3, 3);
        break;
      }
      case "K": {
        px(ctx, x, y, "#9a958a", T, 6);
        px(ctx, x, y, "#b0ab9e", T, 1);
        px(ctx, x, y + 6, "#6b5a48", T, 10);
        px(ctx, x + 7, y + 7, "#4a3e32", 1, 8);
        px(ctx, x + 5, y + 9, "#c9a86a", 1, 1);
        px(ctx, x + 9, y + 9, "#c9a86a", 1, 1);
        const v = seed % 4;
        if (v === 0) {
          px(ctx, x + 4, y + 1, "#7c8a90", 8, 4);
          px(ctx, x + 5, y + 2, "#5c6a70", 6, 2);
        } else if (v === 1) {
          for (const [a, b] of [[3, 1], [9, 1], [3, 3], [9, 3]]) px(ctx, x + a, y + b, "#2a2a2a", 3, 2);
        }
        px(ctx, x, y + 15, "#2a2018", T, 1);
        break;
      }
      case "F": {
        px(ctx, x + 1, y, "#a9a59c", 14, 5);
        px(ctx, x + 1, y + 5, "#d4d0c6", 14, 11);
        px(ctx, x + 1, y + 9, "#a9a59c", 14, 1);
        px(ctx, x + 12, y + 6, "#7a776f", 1, 2);
        px(ctx, x + 12, y + 11, "#7a776f", 1, 3);
        px(ctx, x + 1, y + 15, "#5a574f", 14, 1);
        break;
      }
      case "E": {
        px(ctx, x, y, "#3e2a1e", T, 4);
        px(ctx, x, y + 4, "#5a3d2a", T, 12);
        const books = ["#8a3a3a", "#3a5a7a", "#7a6a3a", "#4a6a4a", "#6a4a6a", "#9a8a6a"];
        for (let shelf = 0; shelf < 2; shelf++) {
          let bx = x + 1;
          while (bx < x + 15) {
            const w = 1 + Math.floor(r() * 2);
            const hh = 3 + Math.floor(r() * 2);
            px(ctx, bx, y + 5 + shelf * 5 + (5 - hh), books[Math.floor(r() * books.length)], w, hh);
            bx += w + (r() < 0.2 ? 1 : 0);
          }
          px(ctx, x, y + 10 + shelf * 5, "#3e2a1e", T, 1);
        }
        break;
      }
      case "v": {
        px(ctx, x + 1, y + 6, "#4a3a2e", 14, 9);
        px(ctx, x + 1, y + 6, "#5a4a3c", 14, 1);
        px(ctx, x + 3, y + 1, "#24242a", 10, 7);
        px(ctx, x + 4, y + 2, "#3a4a54", 8, 5);
        px(ctx, x + 5, y + 3, "#4a5e6a", 2, 1);
        break;
      }
      case "x": {
        px(ctx, x + 1, y + 3, "#8a6d45", 14, 12);
        px(ctx, x + 1, y + 3, "#9e8054", 14, 2);
        px(ctx, x + 7, y + 3, "#a68a5a", 2, 12);
        px(ctx, x + 1, y + 14, "#5a4428", 14, 1);
        if (r() < 0.5) {
          px(ctx, x + 3, y, "#7a5f3c", 8, 5);
          px(ctx, x + 3, y, "#8f7048", 8, 1);
        }
        break;
      }
      case "c": {
        const body = seed % 2 ? "#6a4636" : "#4a5560";
        const roof = seed % 2 ? "#5a3a2c" : "#3e4852";
        const L = !nb.l, R = !nb.r;
        px(ctx, x + (L ? 1 : 0), y + 2, body, L && R ? 14 : 15, 12);
        px(ctx, x + (L ? 1 : 0), y + 2, "#2a2a2a", L && R ? 14 : 15, 1);
        if (L) {
          px(ctx, x + 2, y + 1, "#141414", 4, 2);
          px(ctx, x + 2, y + 13, "#141414", 4, 2);
          px(ctx, x + 4, y + 4, "#2c3a44", 3, 8);
        }
        if (R) {
          px(ctx, x + 10, y + 1, "#141414", 4, 2);
          px(ctx, x + 10, y + 13, "#141414", 4, 2);
          px(ctx, x + 9, y + 4, "#2c3a44", 3, 8);
        }
        if (!L) px(ctx, x, y + 4, roof, R ? 9 : 16, 8);
        else if (!R) px(ctx, x + 7, y + 4, roof, 9, 8);
        for (let i = 0; i < 4; i++) px(ctx, x + 2 + Math.floor(r() * 12), y + 3 + Math.floor(r() * 10), "#8a5a30", 1, 1);
        break;
      }
      case "f": {
        if (nb.u || nb.d) {
          px(ctx, x + 7, y, "#5a4a36", 2, T);
          for (let j = 1; j < 16; j += 5) px(ctx, x + 6, y + j, "#7a6448", 4, 3);
        } else {
          px(ctx, x, y + 6, "#5a4a36", T, 2);
          px(ctx, x, y + 10, "#5a4a36", T, 2);
          for (let i = 1; i < 16; i += 4) {
            px(ctx, x + i, y + 3, "#7a6448", 2, 11);
            px(ctx, x + i, y + 3, "#8f7a5a", 2, 1);
          }
        }
        break;
      }
      case "Y": {
        px(ctx, x + 5, y + 9, "#2a1c12", 6, 6);
        px(ctx, x + 6, y + 8, "#4a3222", 4, 7);
        break;
      }
      case "w": {
        px(ctx, x, y, COL.wallTop, T, T);
        for (let j = 2; j < 16; j += 5) {
          px(ctx, x, y + j, "#6a5236", T, 3);
          px(ctx, x + 2, y + j + 1, "#3a2a1a", 1, 1);
          px(ctx, x + 13, y + j + 1, "#3a2a1a", 1, 1);
        }
        break;
      }
      case "G": {
        px(ctx, x + 3, y + 3, "#6a6a6e", 10, 11);
        px(ctx, x + 4, y + 2, "#7a7a7e", 8, 2);
        px(ctx, x + 3, y + 3, "#8a8a8e", 10, 1);
        px(ctx, x + 6, y + 6, "#4a4a4e", 4, 1);
        px(ctx, x + 7, y + 5, "#4a4a4e", 2, 4);
        px(ctx, x + 2, y + 14, "#3a3a3e", 12, 2);
        break;
      }
      case "R": {
        px(ctx, x, y + 4, "#5a3d2a", T, 3);
        px(ctx, x, y + 8, "#6e4b33", T, 5);
        px(ctx, x, y + 8, "#7e5a3e", T, 1);
        if (!nb.l) px(ctx, x, y + 3, "#3e2a1c", 2, 11);
        if (!nb.r) px(ctx, x + 14, y + 3, "#3e2a1c", 2, 11);
        break;
      }
      case "X": {
        px(ctx, x, y, COL.wallTop, T, T);
        px(ctx, x, y + 6, "#3a3a40", T, 10);
        for (let i = 1; i < 16; i += 3) px(ctx, x + i, y + 6, "#9a9aa2", 1, 10);
        px(ctx, x, y + 6, "#b0b0b8", T, 1);
        break;
      }
    }
  }
  function drawToca(ctx, x, y, indoor, t) {
    if (indoor) {
      px(ctx, x + 1, y + 1, "#3a2818", 14, 14);
      px(ctx, x + 2, y + 2, "#5e4230", 12, 12);
      for (let j = 4; j < 14; j += 3) px(ctx, x + 2, y + j, "#4a3424", 12, 1);
      px(ctx, x + 6, y + 7, "#8a8a8a", 4, 1);
      px(ctx, x + 6, y + 9, "#8a8a8a", 4, 1);
      px(ctx, x + 6, y + 7, "#8a8a8a", 1, 3);
      px(ctx, x + 9, y + 7, "#8a8a8a", 1, 3);
    } else {
      px(ctx, x + 1, y + 1, "#1a1a1c", 14, 14);
      px(ctx, x + 2, y + 2, "#3a3a3e", 12, 12);
      for (let i = 3; i < 14; i += 2) px(ctx, x + i, y + 3, "#0e0e10", 1, 10);
    }
    const a = 0.25 + 0.2 * Math.sin(t * 3);
    ctx.fillStyle = `rgba(120,200,160,${a.toFixed(3)})`;
    ctx.fillRect(x + 1, y + 1, 14, 1);
    ctx.fillRect(x + 1, y + 14, 14, 1);
    ctx.fillRect(x + 1, y + 1, 1, 14);
    ctx.fillRect(x + 14, y + 1, 1, 14);
  }
  function makeCanopy(seed) {
    const c = makeCanvas(40, 40);
    const ctx = c.getContext("2d");
    const r = rng(seed);
    const blobs = [];
    for (let i = 0; i < 7; i++) blobs.push([20 + (r() - 0.5) * 14, 20 + (r() - 0.5) * 12, 7 + r() * 5]);
    const dead = r() < 0.35;
    const cols = dead ? ["#2e2a1e", "#4a3f2a", "#5e5034", "#6e6040"] : ["#1e2616", "#354326", "#46552f", "#5a6a3a"];
    for (let layer = 0; layer < 4; layer++) {
      ctx.fillStyle = cols[layer];
      for (const [bx, by, br] of blobs) {
        const rr = br - layer * 1.6;
        if (rr <= 0) continue;
        ctx.beginPath();
        ctx.arc(Math.round(bx - layer * 0.8), Math.round(by - layer * 1.2), rr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const img = ctx.getImageData(0, 0, 40, 40);
    for (let i = 0; i < img.data.length; i += 4) {
      if (img.data[i + 3] > 0) {
        img.data[i + 3] = 255;
        if (r() < 0.08) {
          img.data[i] *= 0.8;
          img.data[i + 1] *= 0.8;
          img.data[i + 2] *= 0.8;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function drawGarlic(ctx, x, y, t) {
    px(ctx, x + 7, y, "#5a6a3a", 1, 4);
    const bulbs = [[3, 6], [8, 4], [11, 8], [5, 10], [9, 11]];
    for (const [bx, by] of bulbs) {
      px(ctx, x + bx, y + by, "#c9bfa0", 4, 4);
      px(ctx, x + bx, y + by, "#eee6cf", 3, 3);
      px(ctx, x + bx + 1, y + by - 1, "#7a8a4a", 1, 1);
    }
    const k = Math.floor(t * 4) % 3;
    ctx.fillStyle = "rgba(170,200,120,0.35)";
    ctx.fillRect(x + 2 + k * 4, y + 1 - k, 1, 1);
    ctx.fillRect(x + 12 - k * 3, y + 3 - k, 1, 1);
  }
  function drawPill(ctx, x, y, t) {
    const b = Math.round(Math.sin(t * 4) * 1);
    px(ctx, x + 5, y + 5 + b, "#1a1a1a", 6, 8);
    px(ctx, x + 6, y + 6 + b, "#d8d0c0", 4, 6);
    px(ctx, x + 6, y + 4 + b, "#b8323a", 4, 2);
    px(ctx, x + 7, y + 8 + b, "#8a4a8a", 2, 2);
    ctx.fillStyle = "rgba(255,230,255,0.25)";
    ctx.fillRect(x + 4, y + 3 + b, 8, 11);
  }
  function drawBottleItem(ctx, x, y, t) {
    const b = Math.round(Math.sin(t * 4 + 1) * 1);
    px(ctx, x + 7, y + 3 + b, "#2a4a30", 2, 3);
    px(ctx, x + 6, y + 6 + b, "#3a6a44", 4, 7);
    px(ctx, x + 6, y + 6 + b, "#6aa070", 1, 5);
    px(ctx, x + 6, y + 13 + b, "#1e3622", 4, 1);
  }
  function makeWagon() {
    const c = makeCanvas(48, 22);
    const ctx = c.getContext("2d");
    px(ctx, 3, 1, "#121212", 8, 3);
    px(ctx, 34, 1, "#121212", 8, 3);
    px(ctx, 3, 18, "#121212", 8, 3);
    px(ctx, 34, 18, "#121212", 8, 3);
    px(ctx, 1, 3, "#4e5a40", 46, 16);
    px(ctx, 1, 3, "#2a3022", 46, 1);
    px(ctx, 1, 18, "#2a3022", 46, 1);
    px(ctx, 14, 3, "#7a5a3a", 32, 2);
    px(ctx, 14, 17, "#7a5a3a", 32, 2);
    px(ctx, 10, 5, "#2c3a44", 5, 12);
    px(ctx, 15, 5, "#5a6648", 28, 12);
    for (let i = 18; i < 42; i += 6) px(ctx, i, 5, "#3e4832", 1, 12);
    px(ctx, 43, 5, "#2c3a44", 3, 12);
    px(ctx, 1, 4, "#e8dc9a", 2, 3);
    px(ctx, 1, 15, "#e8dc9a", 2, 3);
    px(ctx, 24, 8, "#d8cfb0", 4, 3);
    px(ctx, 30, 10, "#d8cfb0", 3, 3);
    px(ctx, 36, 7, "#8a6d45", 4, 4);
    return c;
  }
  var ICONS = {
    pill: { g: ["....oo..", "...owwo.", "..owwwo.", ".orrwo..", "orrro...", "orro....", ".oo....."], p: { o: "#0b0d14", w: "#e8e0d0", r: "#b8323a" } },
    bottle: { g: ["..oo..", "..gg..", "..oo..", ".oggo.", "oggggo", "ogGggo", "ogGggo", "oggggo", ".oooo."], p: { o: "#0b0d14", g: "#3a6a44", G: "#7ab080" } },
    sun: { g: ["....y....", ".y.....y.", "...yyy...", "..yYYYy..", "y.yYYYy.y", "..yYYYy..", "...yyy...", ".y.....y.", "....y...."], p: { y: "#e8b84a", Y: "#fff0b0" } },
    moon: { g: ["...mmm...", "..mMmm...", ".mMm.....", ".mM......", ".mM......", ".mMm.....", "..mMmm...", "...mmm..."], p: { m: "#b8c4d8", M: "#e8eef8" } },
    skin: { g: [".oo.oo.", "orroRro", "orrrrro", "orrrrro", ".orrro.", "..oro..", "...o..."], p: { o: "#0b0d14", r: "#a83a3a", R: "#e07070" } },
    eye: { g: ["...ooooo...", ".oowwwwwoo.", "owwwoooowwo", "owwooeoowwo", "owwwoooowwo", ".oowwwwwoo.", "...ooooo..."], p: { o: "#0b0d14", w: "#e8e0d0", e: "#c0392b" } },
    person: { g: ["..ooo..", ".ossso.", ".ossso.", "..ooo..", ".ooooo.", "ottttto", "ottttto", ".otTto.", ".oo.oo."], p: { o: "#0b0d14", s: "#cdc4cf", t: "#6a7a8a", T: "#4a5a6a" } },
    stake: { g: [".y.", ".w.", ".w.", ".w.", ".w.", ".w.", ".W.", "..W"], p: { y: "#c8a060", w: "#8a6a44", W: "#5a4028" } },
    hand: { g: ["..o.o...", ".owowo..", ".owowowo", "owwwwwwo", "owwwwwwo", ".owwwwo.", "..oooo.."], p: { o: "#0b0d14", w: "#e8e0d0" } }
  };
  function makeIcons() {
    const out = {};
    for (const [k, v] of Object.entries(ICONS)) out[k] = gridToCanvas(v.g.map((r) => r.padEnd(v.g[0].length, ".")), v.p);
    return out;
  }
  function makeGrain(w, h) {
    const c = makeCanvas(w, h);
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.random() < 0.5 ? 10 : 0;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function makeVignette(w, h, strength = 0.75) {
    const c = makeCanvas(w, h);
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.95);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, `rgba(0,0,0,${strength})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    return c;
  }

  // src/world.js
  var TILE = {
    "#": { wall: 1, solid: 1, opaque: 1, tall: 1, h: 1.6 },
    "O": { wall: 1, win: 1, solid: 1, tall: 1, h: 1.6 },
    "o": { wall: 1, win: 1, solid: 1, tall: 1, h: 1.6, closed: 1 },
    "w": { wall: 1, solid: 1, opaque: 1, tall: 1, h: 1.6 },
    "X": { wall: 1, solid: 1, tall: 1, h: 1.6 },
    "D": { floor: "door", door: 1, walk: 1 },
    ".": { floor: "wood", walk: 1 },
    "_": { floor: "tile", walk: 1 },
    "~": { floor: "carpet", walk: 1 },
    ",": { floor: "grass", walk: 1 },
    ";": { floor: "dirt", walk: 1 },
    "=": { floor: "asphalt", walk: 1 },
    "-": { floor: "lane", walk: 1 },
    ":": { floor: "side", walk: 1 },
    "Y": { solid: 1, opaque: 1, tree: 1, h: 2.2 },
    "c": { solid: 1, opaque: 1, furn: 1, h: 0.7 },
    "f": { solid: 1, furn: 1, h: 0.5 },
    "A": { solid: 1, opaque: 1, furn: 1, tall: 1, hide: "closet", h: 1.4 },
    "B": { solid: 1, furn: 1, hide: "bed", h: 0.4 },
    "L": { solid: 1, furn: 1, hide: "tub", h: 0.4 },
    "S": { solid: 1, furn: 1, h: 0.5 },
    "T": { solid: 1, furn: 1, h: 0.5 },
    "K": { solid: 1, furn: 1, h: 0.6 },
    "v": { solid: 1, furn: 1, h: 0.6 },
    "x": { solid: 1, furn: 1, h: 0.7 },
    "R": { solid: 1, furn: 1, h: 0.5 },
    "F": { solid: 1, opaque: 1, furn: 1, tall: 1, h: 1.3 },
    "E": { solid: 1, opaque: 1, furn: 1, tall: 1, h: 1.3 },
    "G": { solid: 1, furn: 1, h: 0.6 },
    "H": { walk: 1, toca: 1 },
    "r": { floor: "side", walk: 1, roof: 1, h: 1.2 }
  };
  var SPECIAL = "PNzpgaZCMQJVUl";
  var HIDE_NAMES = { closet: "no guarda-roupa", bed: "debaixo da cama", tub: "na banheira" };
  function sunAt(hour) {
    const t = Math.max(0, Math.min(1, (hour - 6) / 12));
    let dx = Math.cos(Math.PI * t), dy = 0.55 * Math.sin(Math.PI * t) + 0.18;
    const l = Math.hypot(dx, dy);
    dx /= l;
    dy /= l;
    const elev = (4 + 66 * Math.sin(Math.PI * t)) * Math.PI / 180;
    const tanE = Math.tan(elev);
    const strength = Math.max(0, Math.min(1, (hour - 6.3) / 1.2)) * Math.max(0, Math.min(1, (17.7 - hour) / 1.2));
    return { dx, dy, tanE, strength, t };
  }
  var Heap = class {
    constructor() {
      this.a = [];
    }
    push(n, p) {
      this.a.push([p, n]);
      this._up(this.a.length - 1);
    }
    pop() {
      const a = this.a;
      const top = a[0];
      const last = a.pop();
      if (a.length) {
        a[0] = last;
        this._down(0);
      }
      return top[1];
    }
    get size() {
      return this.a.length;
    }
    _up(i) {
      const a = this.a;
      while (i > 0) {
        const p = i - 1 >> 1;
        if (a[p][0] <= a[i][0]) break;
        [a[p], a[i]] = [a[i], a[p]];
        i = p;
      }
    }
    _down(i) {
      const a = this.a, n = a.length;
      for (; ; ) {
        let m = i;
        const l = 2 * i + 1, r = l + 1;
        if (l < n && a[l][0] < a[m][0]) m = l;
        if (r < n && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
  };
  var World = class {
    constructor(rows, cfg = {}) {
      this.cfg = cfg;
      const W = Math.max(...rows.map((r) => r.length));
      this.W = W;
      this.H = rows.length;
      this.ch = [];
      for (let y = 0; y < this.H; y++) for (let x = 0; x < W; x++) this.ch.push(rows[y][x] || ",");
      this.N = W * this.H;
      this.indoor = new Uint8Array(this.N);
      this.base = new Array(this.N);
      this.garlic = new Uint8Array(this.N);
      this.carBlock = new Uint8Array(this.N);
      this.room = new Int16Array(this.N).fill(-1);
      this.windows = [];
      this.winAt = /* @__PURE__ */ new Map();
      this.spots = [];
      this.spotAt = /* @__PURE__ */ new Map();
      this.rooms = [];
      this.houses = [];
      this.specials = { P: [], N: [], z: [], p: [], g: [], a: [], Z: [], C: [], M: [], Q: [], J: [], V: [], U: [], l: [] };
      this.tocas = [];
      this.noises = [];
      this.sun = null;
      this.sunHour = -99;
      this.sunDirty = true;
      this._parse();
    }
    idx(x, y) {
      return y * this.W + x;
    }
    inb(x, y) {
      return x >= 0 && y >= 0 && x < this.W && y < this.H;
    }
    c(x, y) {
      return this.inb(x, y) ? this.ch[this.idx(x, y)] : "#";
    }
    prop(x, y) {
      const ch = this.c(x, y);
      return TILE[ch] || (SPECIAL.includes(ch) ? { walk: ch !== "l", special: ch, solid: ch === "l" ? 1 : 0 } : TILE[","]);
    }
    isWallish(x, y) {
      const p = this.prop(x, y);
      return !!p.wall;
    }
    _parse() {
      const { W, H } = this;
      const out = new Uint8Array(this.N);
      const q = [];
      for (let x = 0; x < W; x++) {
        q.push([x, 0], [x, H - 1]);
      }
      for (let y = 0; y < H; y++) {
        q.push([0, y], [W - 1, y]);
      }
      while (q.length) {
        const [x, y] = q.pop();
        if (!this.inb(x, y)) continue;
        const i = this.idx(x, y);
        if (out[i]) continue;
        const p = this.prop(x, y);
        if (p.wall || p.door) continue;
        if (this.cfg.forceIndoor && this.cfg.forceIndoor(x, y)) continue;
        out[i] = 1;
        q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
      }
      for (let i = 0; i < this.N; i++) {
        const x = i % W, y = i / W | 0;
        const p = this.prop(x, y);
        this.indoor[i] = !out[i] && !p.wall ? 1 : 0;
      }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = this.idx(x, y), p = this.prop(x, y);
        if (p.floor && p.floor !== "door") {
          this.base[i] = p.floor;
          continue;
        }
        const counts = {};
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
          const pp = this.prop(x + dx, y + dy);
          if (pp.floor && pp.floor !== "door" && !!this.indoor[this.idx(Math.min(W - 1, Math.max(0, x + dx)), Math.min(H - 1, Math.max(0, y + dy)))] === !!this.indoor[i]) counts[pp.floor] = (counts[pp.floor] || 0) + 1;
        }
        let best = this.indoor[i] ? "wood" : "grass", bc = 0;
        for (const [k, v] of Object.entries(counts)) if (v > bc) {
          best = k;
          bc = v;
        }
        if (p.door) best = "wood";
        this.base[i] = best;
        if (p.special) this.specials[p.special].push({ x, y });
        if (p.toca) this.tocas.push({ x, y, indoor: !!this.indoor[i] });
      }
      for (const g of this.specials.a) this.garlic[this.idx(g.x, g.y)] = 1;
      let rid = 0;
      for (let i = 0; i < this.N; i++) {
        const x = i % W, y = i / W | 0;
        if (!this.indoor[i] || this.room[i] >= 0 || this.prop(x, y).door) continue;
        const tiles = [];
        const st = [[x, y]];
        this.room[i] = rid;
        while (st.length) {
          const [cx, cy] = st.pop();
          tiles.push([cx, cy]);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = cx + dx, ny = cy + dy;
            if (!this.inb(nx, ny)) continue;
            const ni = this.idx(nx, ny);
            if (!this.indoor[ni] || this.room[ni] >= 0 || this.prop(nx, ny).door) continue;
            this.room[ni] = rid;
            st.push([nx, ny]);
          }
        }
        this.rooms.push({ id: rid, tiles, house: -1, doors: [] });
        rid++;
      }
      this.doors = [];
      for (let i = 0; i < this.N; i++) {
        const x = i % W, y = i / W | 0;
        if (!this.prop(x, y).door) continue;
        const adjRooms = /* @__PURE__ */ new Set();
        let outside = false;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy;
          if (!this.inb(nx, ny)) continue;
          const ni = this.idx(nx, ny);
          if (this.room[ni] >= 0) adjRooms.add(this.room[ni]);
          else if (!this.indoor[ni] && !this.prop(nx, ny).wall) outside = true;
        }
        const orient = this.isWallish(x - 1, y) || this.isWallish(x + 1, y) ? "h" : "v";
        const d = { x, y, rooms: [...adjRooms], outside, orient };
        this.doors.push(d);
        for (const r of adjRooms) this.rooms[r].doors.push(d);
        if (adjRooms.size) this.room[i] = [...adjRooms][0];
      }
      const parent = this.rooms.map((_, i) => i);
      const find = (a) => parent[a] === a ? a : parent[a] = find(parent[a]);
      for (const d of this.doors) for (let k = 1; k < d.rooms.length; k++) parent[find(d.rooms[k])] = find(d.rooms[0]);
      const hmap = /* @__PURE__ */ new Map();
      for (const r of this.rooms) {
        const root = find(r.id);
        if (!hmap.has(root)) {
          hmap.set(root, this.houses.length);
          this.houses.push({ id: this.houses.length, rooms: [], exits: [], cleared: false });
        }
        r.house = hmap.get(root);
        this.houses[r.house].rooms.push(r);
      }
      for (const d of this.doors) if (d.outside && d.rooms.length) this.houses[this.rooms[d.rooms[0]].house].exits.push(d);
      for (const r of this.rooms) {
        const walk = r.tiles.filter(([x, y]) => this.walkable(x, y, "neville"));
        r.walk = walk;
        if (!walk.length) {
          r.wps = [];
          continue;
        }
        const cx = walk.reduce((s, t) => s + t[0], 0) / walk.length, cy = walk.reduce((s, t) => s + t[1], 0) / walk.length;
        const nearest = (px2, py) => walk.reduce((b, t) => Math.hypot(t[0] - px2, t[1] - py) < Math.hypot(b[0] - px2, b[1] - py) ? t : b, walk[0]);
        r.center = nearest(cx, cy);
        r.wps = [r.center];
        if (walk.length > 70) {
          const xs = walk.map((t) => t[0]), ys = walk.map((t) => t[1]);
          const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
          if (w >= h) r.wps = [nearest(cx - w / 4, cy), nearest(cx + w / 4, cy)];
          else r.wps = [nearest(cx, cy - h / 4), nearest(cx, cy + h / 4)];
        }
        r.area = r.tiles.length;
      }
      for (let i = 0; i < this.N; i++) {
        const x = i % W, y = i / W | 0;
        const p = this.prop(x, y);
        if (!p.win) continue;
        const hasFace = !this.isWallish(x, y + 1);
        const orient = this.isWallish(x - 1, y) || this.isWallish(x + 1, y) ? "h" : "v";
        let room = -1;
        for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
          const ni = this.idx(Math.max(0, Math.min(W - 1, x + dx)), Math.max(0, Math.min(H - 1, y + dy)));
          if (this.room[ni] >= 0 && this.indoor[ni]) {
            room = this.room[ni];
            break;
          }
        }
        const w = { x, y, open: !p.closed, hasFace, orient, room, swing: 0 };
        this.windows.push(w);
        this.winAt.set(i, w);
      }
      const seen = new Uint8Array(this.N);
      for (let i = 0; i < this.N; i++) {
        const x = i % W, y = i / W | 0;
        const p = this.prop(x, y);
        if (!p.hide || seen[i]) continue;
        const ch = this.c(x, y);
        const tiles = [];
        const st = [[x, y]];
        seen[i] = 1;
        while (st.length) {
          const [cx2, cy2] = st.pop();
          tiles.push([cx2, cy2]);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = cx2 + dx, ny = cy2 + dy;
            if (!this.inb(nx, ny) || seen[this.idx(nx, ny)] || this.c(nx, ny) !== ch) continue;
            seen[this.idx(nx, ny)] = 1;
            st.push([nx, ny]);
          }
        }
        const access = [];
        for (const [tx, ty] of tiles) for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
          const nx = tx + dx, ny = ty + dy;
          if (this.walkable(nx, ny, "neville") && !access.some((a) => a[0] === nx && a[1] === ny)) access.push([nx, ny]);
        }
        const cx = tiles.reduce((s, t) => s + t[0], 0) / tiles.length + 0.5, cy = tiles.reduce((s, t) => s + t[1], 0) / tiles.length + 0.5;
        const spot = { id: this.spots.length, type: p.hide, tiles, access, x: cx, y: cy, room: this.room[this.idx(tiles[0][0], tiles[0][1])], occupant: null, checkedBy: -1 };
        this.spots.push(spot);
        for (const [tx, ty] of tiles) this.spotAt.set(this.idx(tx, ty), spot);
      }
      for (const r of this.rooms) r.spots = this.spots.filter((s) => s.room === r.id);
    }
    walkable(x, y, who = "player") {
      if (!this.inb(x, y)) return false;
      const i = this.idx(x, y);
      const p = this.prop(x, y);
      if (!p.walk || p.solid) return false;
      if (this.carBlock[i]) return false;
      if (who === "player" && this.garlic[i]) return false;
      return true;
    }
    solidAt(px2, py, who = "player") {
      return !this.walkable(Math.floor(px2), Math.floor(py), who);
    }
    opaque(x, y) {
      if (!this.inb(x, y)) return true;
      const p = this.prop(x, y);
      if (p.opaque) return true;
      if (p.win) {
        const w = this.winAt.get(this.idx(x, y));
        return w ? !w.open : false;
      }
      if (this.carBlock[this.idx(x, y)]) return true;
      return false;
    }
    roomAt(x, y) {
      return this.inb(Math.floor(x), Math.floor(y)) ? this.room[this.idx(Math.floor(x), Math.floor(y))] : -1;
    }
    houseAt(x, y) {
      const r = this.roomAt(x, y);
      return r >= 0 ? this.rooms[r].house : -1;
    }
    isIndoor(x, y) {
      return this.inb(Math.floor(x), Math.floor(y)) ? !!this.indoor[this.idx(Math.floor(x), Math.floor(y))] : false;
    }
    // ----------------------------------------------------------------- SOL
    updateSun(hour, night = false) {
      if (!this.sunDirty && Math.abs(hour - this.sunHour) < 0.04) return false;
      this.sunHour = hour;
      this.sunDirty = false;
      const W2 = this.W * 2, H2 = this.H * 2;
      if (!this.sun) this.sun = new Float32Array(W2 * H2);
      const S = sunAt(hour);
      this.sunInfo = S;
      if (night || S.strength <= 0) {
        this.sun.fill(0);
        return true;
      }
      const inv = 1 / Math.max(0.05, S.tanE);
      const maxOut = Math.min(10, 2.2 * inv), winDepth = Math.min(6.5, 1.25 * inv), doorDepth = Math.min(7, 1.9 * inv);
      const step = 0.25;
      for (let cy = 0; cy < H2; cy++) for (let cx = 0; cx < W2; cx++) {
        const x0 = (cx + 0.5) / 2, y0 = (cy + 0.5) / 2;
        const tx = Math.floor(x0), ty = Math.floor(y0);
        const startIndoor = this.indoor[this.idx(tx, ty)];
        const startWall = this.prop(tx, ty).wall;
        let lit = 1;
        const sp = this.prop(tx, ty);
        const roofed = sp.roof || sp.toca && ["r"].includes(this.c(tx - 1, ty)) && this.c(tx + 1, ty) === "r";
        if (startWall || !startIndoor && roofed) {
          lit = 0;
        } else if (!startIndoor) {
          for (let d = step; d <= maxOut; d += step) {
            const sx = Math.floor(x0 + S.dx * d), sy = Math.floor(y0 + S.dy * d);
            if (!this.inb(sx, sy)) break;
            const i = this.idx(sx, sy);
            const p = this.prop(sx, sy);
            let h = 0;
            if (p.wall || this.indoor[i]) h = 1.6;
            else if (p.tree) h = 2.2;
            else if (p.h) h = p.h;
            if (this.carBlock[i]) h = Math.max(h, 0.8);
            if (h > 0 && d <= h * inv) {
              lit = 0;
              break;
            }
          }
        } else {
          lit = 0;
          for (let d = step; d <= doorDepth; d += step) {
            const sx = Math.floor(x0 + S.dx * d), sy = Math.floor(y0 + S.dy * d);
            if (!this.inb(sx, sy)) break;
            const i = this.idx(sx, sy);
            const p = this.prop(sx, sy);
            if (p.win) {
              const w = this.winAt.get(i);
              if (w && w.open && d <= winDepth) lit = 1;
              break;
            }
            if (p.wall) break;
            if (p.tall && this.indoor[i]) break;
            if (!this.indoor[i]) {
              if (d <= doorDepth) lit = 1;
              break;
            }
          }
        }
        this.sun[cy * W2 + cx] = lit;
      }
      return true;
    }
    sunCell(px2, py) {
      if (!this.sun) return 0;
      const cx = Math.floor(px2 * 2), cy = Math.floor(py * 2);
      if (cx < 0 || cy < 0 || cx >= this.W * 2 || cy >= this.H * 2) return 0;
      return this.sun[cy * this.W * 2 + cx];
    }
    // fração do corpo exposto (amostra 3 pontos ao redor dos pés)
    sunExposure(px2, py) {
      return (this.sunCell(px2, py) * 2 + this.sunCell(px2 - 0.25, py - 0.2) + this.sunCell(px2 + 0.25, py - 0.2)) / 4;
    }
    // ------------------------------------------------------------ VISÃO
    // DDA: distância até o primeiro tile opaco (em tiles)
    ray(x0, y0, ang, maxD) {
      const dx = Math.cos(ang), dy = Math.sin(ang);
      let mx = Math.floor(x0), my = Math.floor(y0);
      const ddx = Math.abs(1 / (dx || 1e-9)), ddy = Math.abs(1 / (dy || 1e-9));
      const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
      let sdx = (dx < 0 ? x0 - mx : mx + 1 - x0) * ddx;
      let sdy = (dy < 0 ? y0 - my : my + 1 - y0) * ddy;
      let d = 0;
      for (let k = 0; k < 64; k++) {
        if (sdx < sdy) {
          d = sdx;
          sdx += ddx;
          mx += sx;
        } else {
          d = sdy;
          sdy += ddy;
          my += sy;
        }
        if (d > maxD) return maxD;
        if (this.opaque(mx, my)) return d;
      }
      return maxD;
    }
    los(x0, y0, x1, y1) {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      if (dist < 0.01) return true;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const tx = Math.floor(x1), ty = Math.floor(y1);
      const dx = Math.cos(ang), dy = Math.sin(ang);
      let mx = Math.floor(x0), my = Math.floor(y0);
      const ddx = Math.abs(1 / (dx || 1e-9)), ddy = Math.abs(1 / (dy || 1e-9));
      const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
      let sdx = (dx < 0 ? x0 - mx : mx + 1 - x0) * ddx;
      let sdy = (dy < 0 ? y0 - my : my + 1 - y0) * ddy;
      for (let k = 0; k < 80; k++) {
        let d;
        if (sdx < sdy) {
          d = sdx;
          sdx += ddx;
          mx += sx;
        } else {
          d = sdy;
          sdy += ddy;
          my += sy;
        }
        if (d >= dist) return true;
        if (mx === tx && my === ty) return true;
        if (this.opaque(mx, my)) return false;
      }
      return true;
    }
    wallsBetween(x0, y0, x1, y1) {
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const n = Math.ceil(dist * 3);
      let walls = 0, last = -1;
      for (let k = 1; k < n; k++) {
        const x = Math.floor(x0 + (x1 - x0) * k / n), y = Math.floor(y0 + (y1 - y0) * k / n);
        const i = this.idx(x, y);
        if (i !== last && this.inb(x, y) && this.prop(x, y).wall) walls++;
        last = i;
      }
      return walls;
    }
    // ------------------------------------------------------------ A*
    path(sx, sy, gx, gy, who = "neville") {
      sx = Math.floor(sx);
      sy = Math.floor(sy);
      gx = Math.floor(gx);
      gy = Math.floor(gy);
      if (!this.walkable(gx, gy, who)) {
        let best = null, bd = 1e9;
        for (let r = 1; r <= 3 && !best; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (this.walkable(gx + dx, gy + dy, who)) {
            const d = Math.hypot(dx, dy);
            if (d < bd) {
              bd = d;
              best = [gx + dx, gy + dy];
            }
          }
        }
        if (!best) return null;
        [gx, gy] = best;
      }
      const W = this.W;
      const start = sy * W + sx, goal = gy * W + gx;
      const g = new Float32Array(this.N).fill(1e9);
      const from = new Int32Array(this.N).fill(-1);
      const closed = new Uint8Array(this.N);
      const h = (i) => {
        const x = i % W, y = i / W | 0;
        const dx = Math.abs(x - gx), dy = Math.abs(y - gy);
        return Math.max(dx, dy) + 0.41 * Math.min(dx, dy);
      };
      const heap = new Heap();
      g[start] = 0;
      heap.push(start, h(start));
      let iter = 0;
      while (heap.size && iter++ < 2e4) {
        const cur = heap.pop();
        if (cur === goal) break;
        if (closed[cur]) continue;
        closed[cur] = 1;
        const cx = cur % W, cy = cur / W | 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = cx + dx, ny = cy + dy;
          if (!this.walkable(nx, ny, who)) continue;
          if (dx && dy && (!this.walkable(cx + dx, cy, who) || !this.walkable(cx, cy + dy, who))) continue;
          const ni = ny * W + nx;
          const cost = dx && dy ? 1.414 : 1;
          const ng = g[cur] + cost;
          if (ng < g[ni]) {
            g[ni] = ng;
            from[ni] = cur;
            heap.push(ni, ng + h(ni));
          }
        }
      }
      if (from[goal] < 0 && goal !== start) return null;
      const out = [];
      for (let c = goal; c !== start && c >= 0; c = from[c]) out.push([c % W + 0.5, (c / W | 0) + 0.5]);
      out.reverse();
      return out;
    }
    // ------------------------------------------------------------ RUÍDO
    addNoise(x, y, r, pri, src = "player", show = true) {
      const n = { x, y, r, pri, src, t: 0, show, id: Math.random() };
      this.noises.push(n);
      return n;
    }
  };

  // src/render.js
  var VW = 480;
  var VH = 270;
  var clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));
  var Renderer = class {
    constructor(ctx, font) {
      this.ctx = ctx;
      this.font = font;
      this.icons = makeIcons();
      this.grain = makeGrain(VW, VH);
      this.vignette = makeVignette(VW, VH, 0.7);
      this.vignetteHard = makeVignette(VW, VH, 0.95);
      this.wagon = makeWagon();
      this.dark = makeCanvas(VW, VH);
      this.dctx = this.dark.getContext("2d");
      this.lightC = makeCanvas(VW, VH);
      this.lctx = this.lightC.getContext("2d");
      this.cellC = makeCanvas(64, 40);
      this.cctx = this.cellC.getContext("2d");
      this.sunC = makeCanvas(64, 40);
      this.sctx = this.sunC.getContext("2d");
      this.lyingCache = /* @__PURE__ */ new Map();
    }
    lying(pal, staked) {
      const k = JSON.stringify(pal) + staked;
      let c = this.lyingCache.get(k);
      if (!c) {
        c = makeLying(pal, staked);
        this.lyingCache.set(k, c);
      }
      return c;
    }
    // -------------------------------------------------------------- estático
    buildStatic(world, cfg) {
      const W = world.W, H = world.H;
      const c = makeCanvas(W * T, H * T);
      const ctx = c.getContext("2d");
      const sidingOf = (x, y) => {
        for (let k = 1; k <= 3; k++) {
          const h = world.houseAt(x, y - k);
          if (h >= 0) return HOUSE_SIDINGS[(h + (cfg.siding || 0)) % HOUSE_SIDINGS.length];
          if (!world.isWallish(x, y - k)) break;
        }
        for (const dx of [-1, 1, -2, 2]) {
          const h = world.houseAt(x + dx, y - 1);
          if (h >= 0) return HOUSE_SIDINGS[(h + (cfg.siding || 0)) % HOUSE_SIDINGS.length];
        }
        return HOUSE_SIDINGS[(cfg.siding || 0) % HOUSE_SIDINGS.length];
      };
      this.faceKind = new Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = world.idx(x, y), ch = world.ch[i], p = world.prop(x, y);
        const px2 = x * T, py = y * T, seed = i * 7 + 13;
        if (p.wall) {
          const below = !world.isWallish(x, y + 1);
          const kind = below ? world.indoor[world.idx(x, Math.min(H - 1, y + 1))] ? "paper" : sidingOf(x, y) : null;
          this.faceKind[i] = kind;
          if (p.win) continue;
          if (ch === "w") {
            drawFurniture(ctx, "w", px2, py, {}, seed);
            if (below) {
              const f = kind === "paper" ? null : kind;
              if (f) {
                ctx.fillStyle = f.base;
                ctx.fillRect(px2, py + 14, T, 2);
              }
            }
            continue;
          }
          if (ch === "X") {
            drawFurniture(ctx, "X", px2, py, {}, seed);
            continue;
          }
          drawWall(ctx, px2, py, below, kind, !world.isWallish(x, y - 1), seed);
          continue;
        }
        drawFloor(ctx, world.base[i] === "door" ? "wood" : world.base[i], px2, py, seed);
        if (p.door) {
          const d = world.doors.find((d2) => d2.x === x && d2.y === y);
          drawDoorway(ctx, px2, py, d ? d.orient : "h");
        }
        if (p.furn || p.tree || ch === "Y") {
          const nb = { l: world.c(x - 1, y) === ch, r: world.c(x + 1, y) === ch, u: world.c(x, y - 1) === ch, d: world.c(x, y + 1) === ch };
          drawFurniture(ctx, ch, px2, py, nb, seed);
        }
        if (ch === "r") {
          ctx.fillStyle = "rgba(60,40,24,0.85)";
          for (let k = 1; k < 16; k += 4) ctx.fillRect(px2, py + k, T, 2);
          ctx.fillStyle = "rgba(110,80,50,0.6)";
          for (let k = 1; k < 16; k += 4) ctx.fillRect(px2, py + k, T, 1);
          if (world.c(x - 1, y) !== "r" && world.c(x, y - 1) !== "r") {
            ctx.fillStyle = "#3a2818";
            ctx.fillRect(px2, py, 3, 3);
          }
          if (world.c(x + 1, y) !== "r" && world.c(x, y + 1) !== "r") {
            ctx.fillStyle = "#3a2818";
            ctx.fillRect(px2 + 13, py + 13, 3, 3);
          }
        }
        if (ch === "l") {
          ctx.fillStyle = "#2a2a2e";
          ctx.fillRect(px2 + 6, py + 4, 4, 11);
          ctx.fillStyle = "#4a4a4e";
          ctx.fillRect(px2 + 5, py + 2, 6, 3);
        }
      }
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      for (let y = 0; y < H - 1; y++) for (let x = 0; x < W; x++) {
        if (world.isWallish(x, y) && !world.isWallish(x, y + 1)) ctx.fillRect(x * T, (y + 1) * T, T, 2);
      }
      this.static = c;
      this.canopies = [];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (world.c(x, y) === "Y") this.canopies.push({ x, y, c: makeCanopy(x * 31 + y * 17) });
    }
    // -------------------------------------------------------------- personagem
    drawChar(ctx, spr, e, cam, opts = {}) {
      let frame = 0;
      const view = e.dir === "left" ? "left" : e.dir === "right" ? "right" : e.dir === "up" ? "up" : "down";
      const frames = spr[view];
      if (e.moving) {
        const k = Math.floor(e.anim) % 4;
        frame = view === "left" || view === "right" ? k % 2 === 0 ? 1 : 0 : [1, 0, 2, 0][k];
      }
      const bob = e.moving && frame === 0 ? -1 : 0;
      const sx = Math.round(e.x * T - 8 - cam.x), sy = Math.round(e.y * T - 19 - cam.y) + bob + (opts.kneel ? 3 : 0);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(sx + 4, Math.round(e.y * T - cam.y) - 1, 8, 2);
      ctx.fillRect(sx + 3, Math.round(e.y * T - cam.y), 10, 1);
      if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
      if (opts.kneel) ctx.drawImage(frames[0], 0, 0, 16, 17, sx, sy, 16, 17);
      else ctx.drawImage(frames[frame], sx, sy);
      ctx.globalAlpha = 1;
      return { sx, sy };
    }
    // -------------------------------------------------------------- cena
    draw(S) {
      const ctx = this.ctx, W = S.world, cam = S.cam;
      const cx = Math.round(cam.x), cy = Math.round(cam.y);
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, VW, VH);
      ctx.drawImage(this.static, cx, cy, VW, VH, 0, 0, VW, VH);
      const c = { x: cx, y: cy };
      const tx0 = Math.max(0, Math.floor(cx / T) - 1), ty0 = Math.max(0, Math.floor(cy / T) - 1);
      const tx1 = Math.min(W.W - 1, Math.ceil((cx + VW) / T) + 1), ty1 = Math.min(W.H - 1, Math.ceil((cy + VH) / T) + 2);
      for (const w of W.windows) {
        if (w.x < tx0 || w.x > tx1 || w.y < ty0 || w.y > ty1) continue;
        const sunlit = !S.cfg.night && W.sunInfo && W.sunInfo.strength > 0.2;
        drawWindow(ctx, w.x * T - cx, w.y * T - cy, w.hasFace, this.faceKind[W.idx(w.x, w.y)] || "paper", w.open, sunlit, w.orient);
        if (w.swing > 0) {
          w.swing -= 0.03;
          ctx.fillStyle = `rgba(255,255,255,${(w.swing * 0.2).toFixed(2)})`;
          ctx.fillRect(w.x * T - cx, w.y * T - cy, T, T);
        }
      }
      for (const t of W.tocas) drawToca(ctx, t.x * T - cx, t.y * T - cy, t.indoor, S.time);
      if (S.cfg.evac) {
        const e = S.cfg.evac;
        const a = 0.18 + 0.08 * Math.sin(S.time * 2);
        ctx.strokeStyle = `rgba(140,220,170,${a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(e.x * T - cx, e.y * T - cy, e.r * T, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) if (W.garlic[W.idx(x, y)]) drawGarlic(ctx, x * T - cx, y * T - cy, S.time);
      for (const sp of W.spots) if (sp.opening) {
        const [tx, ty] = sp.tiles[0];
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        if (sp.type === "closet") ctx.fillRect(tx * T - cx + 6, ty * T - cy + 6, 4, 10);
        else ctx.fillRect(tx * T - cx + 1, ty * T - cy + 12, 14, 3);
      }
      for (const it of S.items) if (!it.taken) (it.kind === "p" ? drawPill : drawBottleItem)(ctx, it.x * T - 8 - cx, it.y * T - 8 - cy, S.time);
      for (const s of S.sleepers) {
        if (s.state === "sleep" || s.state === "staked") {
          const img = this.lying(s.pal, s.state === "staked");
          const br = s.state === "sleep" && Math.sin(S.time * 1.4 + s.breath) > 0.7 ? -1 : 0;
          ctx.drawImage(img, Math.round(s.x * T - 8 - cx), Math.round(s.y * T - 7 - cy) + br);
        }
      }
      const ents = [];
      const P = S.player;
      if (P && !P.hidden) ents.push({ y: P.y, f: () => this.drawPlayer(ctx, S, c) });
      if (S.neville && S.neville.state !== "gone") {
        const N = S.neville;
        ents.push({ y: N.y, f: () => this.drawNeville(ctx, S, c) });
      }
      if (S.car && S.car.state !== "gone" && S.car.state !== "wait") ents.push({ y: S.car.y + 0.5, f: () => this.drawCar(ctx, S, c) });
      for (const n of S.npcs) ents.push({ y: n.y, f: () => this.drawChar(ctx, n.spr, n, c) });
      ents.sort((a, b) => a.y - b.y);
      for (const e of ents) e.f();
      if (P && P.hidden) {
        const sp = P.hidden;
        const [tx, ty] = sp.tiles[0];
        const blink = Math.sin(S.time * 0.9) > 0.95;
        if (!blink) {
          ctx.fillStyle = "#e04848";
          const ex = Math.round(sp.x * T - cx), ey = Math.round((sp.type === "closet" ? ty * T + 9 : sp.y * T + 4) - cy);
          ctx.fillRect(ex - 3, ey, 1, 1);
          ctx.fillRect(ex + 1, ey, 1, 1);
        }
      }
      for (const b of S.bottles) if (!b.done) {
        const bx = b.x * T - cx, by = b.y * T - cy;
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.fillRect(Math.round(bx) - 2, Math.round(by), 4, 2);
        ctx.fillStyle = "#4a8a54";
        ctx.fillRect(Math.round(bx) - 1, Math.round(by - b.h * T) - 3, 3, 5);
        ctx.fillStyle = "#9ad0a0";
        ctx.fillRect(Math.round(bx) - 1, Math.round(by - b.h * T) - 3, 1, 2);
      }
      for (const p of S.particles.list) {
        ctx.globalAlpha = clamp2(p.life / (p.max || 1), 0, 1) * (p.a || 1);
        ctx.fillStyle = p.c;
        ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), p.s || 1, p.s || 1);
      }
      ctx.globalAlpha = 1;
      for (const cp of this.canopies) {
        const px2 = cp.x * T + 8 - 20 - cx, py = cp.y * T + 2 - 20 - cy;
        if (px2 < -40 || py < -40 || px2 > VW || py > VH) continue;
        let a = 1;
        if (P && Math.hypot(P.x - (cp.x + 0.5), P.y - (cp.y + 0.2)) < 1.4) a = 0.55;
        ctx.globalAlpha = a;
        ctx.drawImage(cp.c, Math.round(px2), Math.round(py));
        ctx.globalAlpha = 1;
      }
      this.drawLighting(S, c, tx0, ty0, tx1, ty1);
      this.drawRings(ctx, S, c);
      this.drawSleeperLabels(ctx, S, c);
      this.drawBubbles(ctx, S, c);
      for (const ft of S.floatTexts) {
        ctx.globalAlpha = clamp2(ft.life, 0, 1);
        this.font.draw(ctx, ft.text, ft.x * T - cx, ft.y * T - cy - (1.6 - ft.life) * 8, ft.color, { align: "center", outline: "#0b0d14" });
      }
      ctx.globalAlpha = 1;
      if (S.flashT > 0) {
        ctx.globalAlpha = clamp2(S.flashT, 0, 1) * 0.6;
        ctx.fillStyle = S.flashC;
        ctx.fillRect(0, 0, VW, VH);
        ctx.globalAlpha = 1;
      }
      ctx.drawImage(P && P.hidden ? this.vignetteHard : this.vignette, 0, 0);
      if (P && S.cfg.lucidity && P.lucid < 25) {
        const k = 1 - P.lucid / 25;
        ctx.fillStyle = `rgba(40,10,60,${(0.15 + 0.3 * k * (0.7 + 0.3 * Math.sin(S.time * 2))).toFixed(3)})`;
        ctx.fillRect(0, 0, VW, VH);
      }
      if (P && P.exposure > 0.04) {
        const k = clamp2(P.exposure, 0, 1);
        ctx.fillStyle = `rgba(255,${200 - k * 80},140,${(0.08 + 0.18 * k * (0.6 + 0.4 * Math.random())).toFixed(3)})`;
        ctx.fillRect(0, 0, VW, VH);
        const g = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.3, VW / 2, VH / 2, VH * 0.8);
        g.addColorStop(0, "rgba(255,80,40,0)");
        g.addColorStop(1, `rgba(255,80,40,${(0.35 * k).toFixed(3)})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, VW, VH);
      }
      if (P && P.skin < 50) {
        const g = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.4, VW / 2, VH / 2, VH * 0.9);
        g.addColorStop(0, "rgba(120,0,0,0)");
        g.addColorStop(1, `rgba(120,0,0,${((50 - P.skin) / 50 * 0.6).toFixed(3)})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, VW, VH);
      }
      ctx.globalAlpha = 0.5 + Math.random() * 0.5;
      ctx.drawImage(this.grain, Math.floor(Math.random() * 4) - 2, Math.floor(Math.random() * 4) - 2);
      ctx.globalAlpha = 1;
    }
    drawPlayer(ctx, S, c) {
      const P = S.player;
      const { sx, sy } = this.drawChar(ctx, S.sprites.ruth, P, c);
      if (P.carrying) {
        const img = this.lying(P.carrying.pal, false);
        ctx.drawImage(img, sx, sy - 3);
      }
    }
    drawNeville(ctx, S, c) {
      const N = S.neville;
      if (!S.nevilleVisible) return;
      const { sx, sy } = this.drawChar(ctx, S.sprites.neville, N, c, { kneel: N.kneel, alpha: S.nevilleAlpha });
      const hx = sx + 8 + Math.round(Math.cos(N.look) * 6), hy = sy + 13 + Math.round(Math.sin(N.look) * 3);
      ctx.fillStyle = "#2a2a2a";
      ctx.fillRect(hx - 1, hy - 1, 3, 3);
      ctx.fillStyle = "#fff0b8";
      ctx.fillRect(hx + Math.round(Math.cos(N.look)), hy + Math.round(Math.sin(N.look)), 1, 1);
      if (N.task && N.task.type === "stake" && N.task.phase === 1) {
        const up = N.task.t % 0.7 < 0.35;
        ctx.fillStyle = "#5a4028";
        ctx.fillRect(sx + 11, sy + (up ? 2 : 8), 1, 6);
        ctx.fillStyle = "#6a6a6a";
        ctx.fillRect(sx + 9, sy + (up ? 0 : 6), 5, 3);
      }
      if (N.detect > 0.02 || N.state === "chase") {
        const eye = this.icons.eye;
        const ex = sx + 8 - 5, ey = sy - 10;
        ctx.globalAlpha = 0.9;
        ctx.drawImage(eye, ex, ey);
        const f = N.state === "chase" ? 1 : N.detect;
        ctx.fillStyle = N.state === "chase" ? "#ff3030" : f > 0.33 ? "#e8a030" : "#e8e0d0";
        ctx.fillRect(ex, ey + 8, Math.round(11 * f), 2);
        ctx.globalAlpha = 1;
      }
    }
    drawCar(ctx, S, c) {
      const car = S.car;
      const x = Math.round(car.x * T - 24 - c.x), y = Math.round(car.y * T - 11 - c.y);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(x + 2, y + 18, 46, 5);
      ctx.drawImage(this.wagon, x, y);
    }
    drawLighting(S, c, tx0, ty0, tx1, ty1) {
      const W = S.world, cfg = S.cfg;
      const night = !!cfg.night;
      const hour = S.hour;
      const sunS = W.sunInfo ? W.sunInfo.strength : 0;
      const cx0 = Math.floor(c.x / 8) - 1, cy0 = Math.floor(c.y / 8) - 1;
      const cw = Math.ceil(VW / 8) + 3, ch = Math.ceil(VH / 8) + 3;
      if (this.cellC.width !== cw || this.cellC.height !== ch) {
        this.cellC.width = this.sunC.width = cw;
        this.cellC.height = this.sunC.height = ch;
      }
      const img = this.cctx.createImageData(cw, ch);
      const simg = this.sctx.createImageData(cw, ch);
      const W2 = W.W * 2, H2 = W.H * 2;
      let skyR = 255, skyG = 226, skyB = 160;
      if (hour < 8) {
        const k = (8 - hour) / 2;
        skyR = 255;
        skyG = 190 - 40 * k;
        skyB = 120 - 30 * k;
      } else if (hour > 16) {
        const k = clamp2((hour - 16) / 2, 0, 1);
        skyR = 255;
        skyG = 200 - 90 * k;
        skyB = 140 - 70 * k;
      }
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
        let gx = cx0 + x, gy = cy0 + y;
        const o = (y * cw + x) * 4;
        if (gx < 0 || gy < 0 || gx >= W2 || gy >= H2) {
          img.data[o + 3] = 255;
          continue;
        }
        let tx = gx >> 1, ty = gy >> 1;
        let sampleY = gy, faceless = false;
        if (W.prop(tx, ty).wall) {
          if (!W.isWallish(tx, ty + 1) && ty + 1 < W.H) {
            ty = ty + 1;
            sampleY = ty * 2;
          } else faceless = true;
        }
        const indoor = W.indoor[W.idx(tx, ty)];
        const lit = W.sun && !faceless ? W.sun[sampleY * W2 + gx] : 0;
        let a, r = 6, g = 10, b = 28;
        if (faceless) {
          a = night ? 0.8 : 0.5;
        } else if (night) {
          a = indoor ? 0.78 : 0.6;
          r = 4;
          g = 8;
          b = 26;
        } else if (indoor) {
          a = lit ? 0.04 : 0.64 - 0.1 * (1 - sunS);
        } else {
          a = lit ? 0 : 0.36;
          r = 14;
          g = 22;
          b = 48;
          a += (1 - sunS) * 0.35;
        }
        img.data[o] = r;
        img.data[o + 1] = g;
        img.data[o + 2] = b;
        img.data[o + 3] = Math.round(a * 255);
        if (!night && lit && sunS > 0) {
          simg.data[o] = skyR;
          simg.data[o + 1] = skyG;
          simg.data[o + 2] = skyB;
          simg.data[o + 3] = Math.round((indoor ? 0.62 : 0.3) * sunS * 255);
        }
      }
      this.cctx.putImageData(img, 0, 0);
      this.sctx.putImageData(simg, 0, 0);
      const offX = cx0 * 8 - c.x, offY = cy0 * 8 - c.y;
      const d = this.dctx;
      d.globalCompositeOperation = "source-over";
      d.clearRect(0, 0, VW, VH);
      d.imageSmoothingEnabled = true;
      d.drawImage(this.cellC, 0, 0, cw, ch, offX - 4, offY - 4, cw * 8, ch * 8);
      d.globalCompositeOperation = "destination-out";
      const P = S.player;
      if (P) {
        const r = night ? 3.5 : 3;
        const g = d.createRadialGradient(P.x * T - c.x, P.y * T - 6 - c.y, 0, P.x * T - c.x, P.y * T - 6 - c.y, r * T);
        g.addColorStop(0, "rgba(0,0,0,0.42)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        d.fillStyle = g;
        d.fillRect(0, 0, VW, VH);
      }
      for (const L of S.lights) {
        const lx = L.x * T - c.x, ly = L.y * T - c.y;
        const fl = L.flicker ? 0.85 + Math.random() * 0.15 : 1;
        const g = d.createRadialGradient(lx, ly, 0, lx, ly, L.r * T * fl);
        g.addColorStop(0, `rgba(0,0,0,${L.a || 0.9})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        d.fillStyle = g;
        d.fillRect(lx - L.r * T, ly - L.r * T, L.r * T * 2, L.r * T * 2);
      }
      const N = S.neville;
      let poly = null;
      if (N && N.state !== "gone") {
        poly = this.flashPoly(S, N);
        const ex = N.x * T - c.x, ey = (N.y - 0.35) * T - c.y;
        const indoorN = W.isIndoor(N.x, N.y);
        const strength = (S.nevilleVisible ? 1 : 0.45) * (indoorN || night ? 1 : 0.35);
        const g = d.createRadialGradient(ex, ey, 0, ex, ey, N.range * T);
        g.addColorStop(0, `rgba(0,0,0,${0.95 * strength})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        d.fillStyle = g;
        d.beginPath();
        d.moveTo(ex, ey);
        for (const [x, y] of poly) d.lineTo(x * T - c.x, y * T - c.y);
        d.closePath();
        d.fill();
      }
      d.globalCompositeOperation = "source-over";
      const ctx = this.ctx;
      ctx.drawImage(this.dark, 0, 0);
      if (!night && sunS > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(this.sunC, 0, 0, cw, ch, offX - 4, offY - 4, cw * 8, ch * 8);
        ctx.restore();
        ctx.imageSmoothingEnabled = false;
      }
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const L of S.lights) {
        if (!L.glow) continue;
        const lx = L.x * T - c.x, ly = L.y * T - c.y;
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, L.r * T * 0.8);
        g.addColorStop(0, L.glow);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(lx - L.r * T, ly - L.r * T, L.r * T * 2, L.r * T * 2);
      }
      if (poly) {
        const ex = N.x * T - c.x, ey = (N.y - 0.35) * T - c.y;
        const indoorN = W.isIndoor(N.x, N.y);
        const k = (S.nevilleVisible ? 1 : 0.5) * (indoorN || night ? 0.26 : 0.07);
        const g = ctx.createRadialGradient(ex, ey, 0, ex, ey, N.range * T);
        g.addColorStop(0, `rgba(255,236,170,${k})`);
        g.addColorStop(0.7, `rgba(255,220,140,${k * 0.5})`);
        g.addColorStop(1, "rgba(255,220,140,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        for (const [x, y] of poly) ctx.lineTo(x * T - c.x, y * T - c.y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
      if (!night) {
        let tint = null;
        if (hour < 8) tint = `rgba(255,150,80,${(0.1 * (8 - hour) / 2).toFixed(3)})`;
        else if (hour > 15.5) tint = `rgba(255,90,40,${(0.16 * clamp2((hour - 15.5) / 2.5, 0, 1)).toFixed(3)})`;
        if (tint) {
          ctx.save();
          ctx.globalCompositeOperation = "soft-light";
          ctx.fillStyle = tint;
          ctx.fillRect(0, 0, VW, VH);
          ctx.restore();
        }
      } else {
        ctx.save();
        ctx.globalCompositeOperation = "soft-light";
        ctx.fillStyle = "rgba(60,90,200,0.18)";
        ctx.fillRect(0, 0, VW, VH);
        ctx.restore();
      }
    }
    flashPoly(S, N) {
      const W = S.world, out = [];
      const ex = N.x, ey = N.y - 0.35;
      const n = 26;
      for (let i = 0; i <= n; i++) {
        const a = N.look - N.half + 2 * N.half * i / n;
        const d = W.ray(ex, ey, a, N.range);
        out.push([ex + Math.cos(a) * d, ey + Math.sin(a) * d]);
      }
      return out;
    }
    drawRings(ctx, S, c) {
      for (const r of S.rings) {
        const k = r.t / r.dur;
        const rad = r.r * T * (0.3 + 0.7 * k);
        ctx.globalAlpha = (1 - k) * (r.a || 0.6);
        ctx.strokeStyle = r.c;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const steps = Math.max(12, Math.floor(rad / 2));
        for (let i = 0; i < steps; i += 2) {
          const a0 = i / steps * Math.PI * 2, a1 = (i + 1) / steps * Math.PI * 2;
          ctx.moveTo(Math.round(r.x * T - c.x + Math.cos(a0) * rad), Math.round(r.y * T - c.y + Math.sin(a0) * rad * 0.8));
          ctx.lineTo(Math.round(r.x * T - c.x + Math.cos(a1) * rad), Math.round(r.y * T - c.y + Math.sin(a1) * rad * 0.8));
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    drawSleeperLabels(ctx, S, c) {
      const P = S.player;
      if (!P) return;
      for (const n of S.npcs) {
        if (!n.name || n === S.jailed || n.shout || n.bubble && n.bubbleT > 0) continue;
        const d = Math.hypot(n.x - P.x, n.y - P.y);
        if (d > 3) continue;
        ctx.globalAlpha = clamp2((3 - d) / 1, 0, 1);
        this.font.draw(ctx, n.name, n.x * T - c.x, n.y * T - c.y - 32, "#9ad0b0", { align: "center", outline: "#0b0d14" });
        ctx.globalAlpha = 1;
      }
      for (const s of S.sleepers) {
        if (s.state !== "sleep" && s.state !== "staked") continue;
        const d = Math.hypot(s.x - P.x, s.y - P.y);
        if (d > 2.6) continue;
        ctx.globalAlpha = clamp2((2.6 - d) / 1, 0, 1);
        this.font.draw(ctx, s.state === "staked" ? s.name + " \u2020" : s.name, s.x * T - c.x, s.y * T - c.y - 20, s.state === "staked" ? "#c05050" : "#b9b0a0", { align: "center", outline: "#0b0d14" });
        ctx.globalAlpha = 1;
      }
    }
    drawBubbles(ctx, S, c) {
      const list = [];
      if (S.neville && S.neville.bubble && S.neville.bubbleT > 0 && S.neville.state !== "gone") {
        const N = S.neville, d = Math.hypot(N.x - S.player.x, N.y - S.player.y);
        if (S.nevilleVisible || d < 15) list.push({ e: N, muffled: !S.nevilleVisible, color: "#f0e6c8" });
      }
      for (const n of S.npcs) if (n.bubble && n.bubbleT > 0) list.push({ e: n, muffled: false, color: n.bubbleColor || "#d8d0d8" });
      for (const b of list) {
        const e = b.e;
        const text = b.muffled ? "(" + e.bubble + ")" : e.bubble;
        const w = this.font.measure(text) + 6;
        let x = Math.round(e.x * T - c.x - w / 2), y = Math.round(e.y * T - c.y - 40);
        x = clamp2(x, 2, VW - w - 2);
        y = clamp2(y, 2, VH - 16);
        ctx.globalAlpha = clamp2(e.bubbleT, 0, 1) * (b.muffled ? 0.75 : 1);
        ctx.fillStyle = b.muffled ? "rgba(20,22,34,0.75)" : "rgba(12,13,20,0.88)";
        ctx.fillRect(x, y, w, 13);
        ctx.fillStyle = b.muffled ? "#555a70" : "#8a8070";
        ctx.fillRect(x, y + 13, w, 1);
        this.font.draw(ctx, text, x + 3, y + 1, b.muffled ? "#a0a4b8" : b.color);
        ctx.globalAlpha = 1;
      }
    }
  };

  // src/entities.js
  var clamp3 = (v, a, b) => Math.max(a, Math.min(b, v));
  var angDiff = (a, b) => {
    let d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  };
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function dirFromVec(x, y, cur) {
    if (Math.abs(x) < 0.01 && Math.abs(y) < 0.01) return cur;
    if (Math.abs(x) > Math.abs(y) * 1.1) return x > 0 ? "right" : "left";
    return y > 0 ? "down" : "up";
  }
  function dirFromAngle(a) {
    const x = Math.cos(a), y = Math.sin(a);
    return dirFromVec(x, y, "down");
  }
  function moveBody(world, e, dx, dy, who, hw = 0.28, hh = 0.18) {
    const tryAxis = (nx, ny) => {
      const pts = [[nx - hw, ny - hh], [nx + hw, ny - hh], [nx - hw, ny + hh], [nx + hw, ny + hh]];
      return !pts.some(([px2, py]) => world.solidAt(px2, py, who));
    };
    if (dx && tryAxis(e.x + dx, e.y)) e.x += dx;
    else if (dx) {
      for (const s of [0.12, -0.12]) if (tryAxis(e.x + dx, e.y + s) && tryAxis(e.x, e.y + s)) {
        e.y += s * 0.5;
        break;
      }
    }
    if (dy && tryAxis(e.x, e.y + dy)) e.y += dy;
    else if (dy) {
      for (const s of [0.12, -0.12]) if (tryAxis(e.x + s, e.y + dy) && tryAxis(e.x + s, e.y)) {
        e.x += s * 0.5;
        break;
      }
    }
  }
  var Player = class {
    constructor(scene, x, y) {
      this.scene = scene;
      this.x = x;
      this.y = y;
      this.dir = "down";
      this.aim = Math.PI / 2;
      this.anim = 0;
      this.moving = false;
      this.carrying = null;
      this.hidden = null;
      this.skin = 100;
      this.lucid = 100;
      this.pills = 0;
      this.bottles = 0;
      this.noStepT = 0;
      this.regenDelay = 0;
      this.sleepT = 0;
      this.groanT = 4;
      this.burnFx = 0;
      this.running = false;
      this.exposure = 0;
      this.nausea = 0;
      this.dead = null;
      this.visibleT = 0;
      this.justHid = 0;
      this.lastHideSpot = null;
      this.prompt = null;
    }
    get wx() {
      return this.x;
    }
    get wy() {
      return this.y;
    }
    update(dt, input) {
      const S = this.scene, W = S.world, cfg = S.cfg;
      if (this.dead) return;
      this.justHid = Math.max(0, this.justHid - dt);
      if (cfg.lucidity) {
        let rate = 100 / (cfg.lucidSeconds || 95) * S.diff.lucid;
        if (this.nausea > 0) rate *= 1.5;
        this.lucid = Math.max(0, this.lucid - rate * dt * S.timeRunning);
        if (this.lucid <= 0) {
          this.sleepT += dt;
          if (this.sleepT > 5) return this.die("sleep");
        } else this.sleepT = 0;
        if (this.lucid < 25 && this.lucid > 0) {
          this.groanT -= dt;
          if (this.groanT <= 0) {
            this.groanT = 5 + Math.random() * 4;
            W.addNoise(this.x, this.y, 4.5, 1, "groan");
            sound.groan(0.5);
            S.floatText(this.x, this.y - 1.4, "hnnn...", "#9a90a8");
          }
        }
      }
      if (input.pressed("pill")) {
        if (!cfg.lucidity) {
        } else if (this.pills <= 0) S.toast("Sem p\xEDlulas.", "#b9b0a0");
        else if (this.lucid > 92) S.toast("Voc\xEA ainda est\xE1 l\xFAcida.", "#b9b0a0");
        else {
          this.pills--;
          this.lucid = 100;
          this.sleepT = 0;
          sound.pill();
          S.stats.pills++;
          S.flash("#e0c8ff", 0.25);
          S.floatText(this.x, this.y - 1.4, "+ lucidez", "#d8c0ff");
        }
      }
      if (this.hidden) {
        this.exposure = 0;
        this.skin = Math.min(100, this.skin + 12 * dt);
        if (input.pressed("interact")) this.exitHide();
        else if (input.pressed("throw")) this.throwBottle(input);
        this.prompt = { k: "interact", t: "Sair" + (this.bottles ? "   " : ""), k2: this.bottles ? "throw" : null, t2: this.bottles ? "Arremessar" : null };
        sound.setSizzle(0);
        return;
      }
      const m = input.move();
      let speed = 2.9;
      this.running = input.down("run") && !this.carrying && (m.x || m.y);
      if (this.running) speed = 4.8;
      if (this.carrying) speed = 1.75;
      if (cfg.lucidity && this.lucid < 25) speed *= 0.72;
      if (cfg.lucidity && this.lucid <= 0) speed *= 0.4;
      this.nausea = 0;
      const tx = Math.floor(this.x), ty = Math.floor(this.y);
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        if (W.inb(tx + dx, ty + dy) && W.garlic[W.idx(tx + dx, ty + dy)]) {
          const d = Math.hypot(tx + dx + 0.5 - this.x, ty + dy + 0.5 - this.y);
          if (d < 1.9) this.nausea = Math.max(this.nausea, 1 - d / 1.9);
        }
      }
      if (this.nausea > 0) speed *= 1 - this.nausea * 0.5;
      let mx = m.x, my = m.y;
      if (cfg.lucidity && this.lucid < 25) {
        mx += Math.sin(S.time * 2.3) * 0.18;
        my += Math.cos(S.time * 1.7) * 0.18;
      }
      this.moving = Math.hypot(mx, my) > 0.05;
      if (this.moving) {
        moveBody(W, this, mx * speed * dt, my * speed * dt, "player");
        this.dir = dirFromVec(m.x, m.y, this.dir);
        this.anim += dt * speed * 2.2;
        this.aim = Math.atan2(m.y, m.x);
        this.noStepT -= dt;
        if (this.noStepT <= 0) {
          if (this.running) {
            this.noStepT = 0.28;
            W.addNoise(this.x, this.y, 4.2, 1, "run");
            sound.step("run", 0.35);
            S.dust(this.x, this.y);
          } else if (this.carrying) {
            this.noStepT = 0.45;
            W.addNoise(this.x, this.y, 2.4, 1, "carry");
            sound.step("heavy", 0.18);
          } else {
            this.noStepT = 0.38;
            sound.step("soft", 0.18);
          }
        }
      } else this.anim = 0;
      if (input.mouse.active && S.mouseWorld) {
        const a = Math.atan2(S.mouseWorld.y - this.y, S.mouseWorld.x - this.x);
        if (input.device === "kb") this.aim = a;
      }
      if (input.rstick.x || input.rstick.y) this.aim = Math.atan2(input.rstick.y, input.rstick.x);
      const sunS = W.sunInfo ? W.sunInfo.strength : 0;
      this.exposure = cfg.night ? 0 : W.sunExposure(this.x, this.y) * sunS;
      if (this.exposure > 0.04) {
        const outdoor = !W.isIndoor(this.x, this.y);
        const dmg = this.exposure * (outdoor ? 44 : 34) * S.diff.sun * (cfg.sunResist || 1);
        this.skin -= dmg * dt;
        this.regenDelay = 1.3;
        this.burnFx += dt;
        if (this.burnFx > 0.06) {
          this.burnFx = 0;
          S.smoke(this.x, this.y);
        }
        sound.setSizzle(Math.min(1, this.exposure * 1.4));
        if (!S.flags.burnHint) {
          S.flags.burnHint = 1;
          S.hint("A luz do sol queima. Fuja para a sombra!");
        }
        if (this.skin <= 0) return this.die("sun");
      } else {
        sound.setSizzle(0);
        this.regenDelay -= dt;
        if (this.regenDelay <= 0) this.skin = Math.min(100, this.skin + 11 * dt);
      }
      if (this.carrying) {
        this.carrying.x = this.x;
        this.carrying.y = this.y;
      }
      this.prompt = this.findPrompt();
      if (input.pressed("interact") && this.prompt && this.prompt.act) this.prompt.act();
      if (input.pressed("throw")) this.throwBottle(input);
      for (const it of S.items) {
        if (it.taken) continue;
        if (Math.hypot(it.x - this.x, it.y - this.y) < 0.7) {
          it.taken = true;
          sound.pickup();
          if (it.kind === "p") {
            this.pills++;
            S.floatText(it.x, it.y - 1, "+1 p\xEDlula", "#d8c0ff");
            if (!S.flags.pillHint) {
              S.flags.pillHint = 1;
              S.hint(`P\xEDlulas mant\xEAm voc\xEA acordada de dia. [${S.input.label("pill")}] tomar.`);
            }
          } else {
            this.bottles++;
            S.floatText(it.x, it.y - 1, "+1 garrafa", "#9ad0a0");
            if (!S.flags.bottleHint) {
              S.flags.bottleHint = 1;
              S.hint(`[${S.input.label("throw")}] Arremessar garrafa: o barulho atrai a Lenda.`);
            }
          }
        }
      }
    }
    findPrompt() {
      const S = this.scene, W = S.world;
      const fx = this.x + Math.cos(this.aim) * 0.6, fy = this.y + Math.sin(this.aim) * 0.6;
      const score = (x, y) => Math.hypot(x - fx, y - fy);
      if (this.carrying) {
        for (const t of W.tocas) if (Math.hypot(t.x + 0.5 - this.x, t.y + 0.5 - this.y) < 1.25)
          return { k: "interact", t: "Descer pelo al\xE7ap\xE3o", act: () => this.saveCarried(t) };
        let best2 = null, bs2 = 1.25;
        for (const sp of W.spots) {
          if (sp.occupant) continue;
          for (const [tx, ty] of sp.tiles) {
            const d = score(tx + 0.5, ty + 0.5);
            if (d < bs2) {
              bs2 = d;
              best2 = sp;
            }
          }
        }
        if (best2) return { k: "interact", t: "Esconder adormecido " + HIDE_NAMES[best2.type], act: () => this.hideCarried(best2) };
        return { k: "interact", t: "Soltar", act: () => this.dropCarried() };
      }
      let best = null, bs = 1.3;
      for (const s of S.sleepers) {
        if (s.state !== "sleep") continue;
        const d = score(s.x, s.y);
        if (d < bs) {
          bs = d;
          best = { k: "interact", t: "Carregar " + s.name, act: () => this.carry(s) };
        }
      }
      for (const sp of W.spots) {
        for (const [tx, ty] of sp.tiles) {
          const d = score(tx + 0.5, ty + 0.5) + 0.05;
          if (d < bs) {
            bs = d;
            if (!sp.occupant) best = { k: "interact", t: "Esconder-se " + HIDE_NAMES[sp.type], act: () => this.hide(sp) };
            else if (sp.occupant.isSleeper && sp.occupant.state === "hidden") {
              const sl = sp.occupant;
              best = { k: "interact", t: "Retirar " + sl.name, act: () => {
                sp.occupant = null;
                sl.spot = null;
                this.carry(sl);
              } };
            }
          }
        }
      }
      for (const w of W.windows) {
        if (w.room < 0 || this.scene.cfg.noCurtains) continue;
        if (W.isIndoor(this.x, this.y) === false) continue;
        const d = score(w.x + 0.5, w.y + 0.5) + 0.15;
        if (d < bs) {
          bs = d;
          best = { k: "interact", t: w.open ? "Fechar cortina" : "Abrir cortina", act: () => this.toggleCurtain(w) };
        }
      }
      if (S.extraPrompt) {
        const ep = S.extraPrompt(this);
        if (ep) return ep;
      }
      return best;
    }
    carry(s) {
      this.carrying = s;
      s.state = "carried";
      s.spot = null;
      sound.thud(0.3);
      this.scene.world.addNoise(this.x, this.y, 2.2, 1, "carry");
      if (!this.scene.flags.carryHint && this.scene.world.tocas.length) {
        this.scene.flags.carryHint = 1;
        this.scene.hint("Leve-o ao al\xE7ap\xE3o brilhante. Correr \xE9 imposs\xEDvel carregando.");
      }
    }
    dropCarried() {
      const s = this.carrying;
      if (!s) return;
      this.carrying = null;
      s.state = "sleep";
      s.x = this.x;
      s.y = this.y;
      sound.thud(0.3);
    }
    hideCarried(sp) {
      const s = this.carrying;
      if (!s) return;
      this.carrying = null;
      s.state = "hidden";
      s.spot = sp;
      sp.occupant = s;
      s.x = sp.x;
      s.y = sp.y;
      sound.creak(0.4);
      this.scene.world.addNoise(this.x, this.y, 2.4, 1, "creak");
      this.scene.floatText(sp.x, sp.y - 1, "escondido", "#b9b0a0");
    }
    saveCarried(t) {
      const s = this.carrying;
      if (!s) return;
      this.carrying = null;
      s.state = "saved";
      s.x = t.x + 0.5;
      s.y = t.y + 0.5;
      sound.saved();
      this.scene.onSaved(s);
    }
    hide(sp) {
      this.hidden = sp;
      sp.occupant = this;
      this.lastHideSpot = sp;
      this.justHid = 0.7;
      this.preHide = { x: this.x, y: this.y };
      this.x = sp.x;
      this.y = sp.y + 0.01;
      sound.creak(0.5);
      this.scene.world.addNoise(this.x, this.y, 2.2, 1, "creak");
      this.scene.stats.hides++;
    }
    exitHide() {
      const sp = this.hidden;
      if (!sp) return;
      sp.occupant = null;
      this.hidden = null;
      let best = sp.access[0], bd = 1e9;
      for (const a of sp.access) {
        if (!this.scene.world.walkable(a[0], a[1], "player")) continue;
        const d = this.preHide ? Math.hypot(a[0] + 0.5 - this.preHide.x, a[1] + 0.5 - this.preHide.y) : 0;
        if (d < bd) {
          bd = d;
          best = a;
        }
      }
      if (best) {
        this.x = best[0] + 0.5;
        this.y = best[1] + 0.5;
      }
      sound.creak(0.4);
      this.scene.world.addNoise(this.x, this.y, 2.2, 1, "creak");
    }
    toggleCurtain(w) {
      w.open = !w.open;
      w.swing = 1;
      this.scene.world.sunDirty = true;
      sound.curtain(0.5);
      this.scene.world.addNoise(w.x + 0.5, w.y + 0.5, 3.4, 1, "curtain");
      if (!w.open) this.scene.stats.curtains++;
    }
    throwBottle(input) {
      const S = this.scene;
      if (this.carrying) return;
      if (this.bottles <= 0) {
        if (S.cfg.bottles) S.toast("Sem garrafas.", "#b9b0a0");
        return;
      }
      this.bottles--;
      let dist = 5.5;
      let ang = this.aim;
      if (input.mouse.active && input.device === "kb" && S.mouseWorld) {
        dist = clamp3(Math.hypot(S.mouseWorld.x - this.x, S.mouseWorld.y - this.y), 1.5, 7);
        ang = Math.atan2(S.mouseWorld.y - this.y, S.mouseWorld.x - this.x);
      }
      const sx = this.hidden ? this.hidden.x : this.x, sy = this.hidden ? this.hidden.y : this.y;
      S.bottles.push(new Bottle(S, sx, sy - 0.2, ang, dist));
      sound.whoosh();
      S.stats.throws++;
    }
    die(cause) {
      if (this.dead) return;
      this.dead = cause;
      sound.setSizzle(0);
      this.scene.onPlayerDeath(cause);
    }
  };
  var Sleeper = class {
    constructor(x, y, info, pal) {
      this.x = x + 0.5;
      this.y = y + 0.5;
      this.name = info.name;
      this.bio = info.bio || "";
      this.state = "sleep";
      this.spot = null;
      this.pal = pal;
      this.isSleeper = true;
      this.breath = Math.random() * 6;
    }
  };
  var Bottle = class {
    constructor(S, x, y, ang, dist) {
      this.S = S;
      this.x0 = x;
      this.y0 = y;
      const maxD = S.world.ray(x, y, ang, dist);
      const d = Math.max(0.6, Math.min(dist, maxD - 0.35));
      this.x1 = x + Math.cos(ang) * d;
      this.y1 = y + Math.sin(ang) * d;
      this.t = 0;
      this.dur = 0.2 + d / 11;
      this.done = false;
      this.x = x;
      this.y = y;
      this.h = 0;
    }
    update(dt) {
      this.t += dt / this.dur;
      const t = Math.min(1, this.t);
      this.x = this.x0 + (this.x1 - this.x0) * t;
      this.y = this.y0 + (this.y1 - this.y0) * t;
      this.h = Math.sin(t * Math.PI) * (0.6 + this.dur * 1.5);
      if (this.t >= 1 && !this.done) {
        this.done = true;
        const S = this.S;
        S.world.addNoise(this.x, this.y, 8.5, 2, "bottle");
        const p = S.neville ? clamp3((this.x - S.player.x) / 10, -1, 1) : 0;
        sound.glass(0.6, p);
        S.shards(this.x, this.y);
      }
    }
  };
  var LINES = {
    arrive: ["Mais um dia.", "Vamos ao trabalho.", "Quantos hoje?"],
    room: ["Sei que voc\xEAs est\xE3o aqui.", "Sil\xEAncio demais.", "Hm.", "Vamos ver..."],
    found: ["Achei um.", "A\xED est\xE1 voc\xEA.", "Dormindo..."],
    empty: ["Nada.", "Vazio.", "Hm. Nada."],
    noise: ["Quem est\xE1 a\xED?", "Ouvi isso.", "?", "O que foi isso?"],
    alert: ["?", "Tem algu\xE9m a\xED?", "Hein?"],
    chase: ["Ei! Volte aqui!", "Te vi!", "Acordada?!"],
    lost: ["Onde voc\xEA se meteu?", "Droga...", "Sei que est\xE1 por aqui."],
    leave: ["Est\xE1 ficando tarde.", "O sol vai se p\xF4r.", "Hora de voltar."],
    missing: ["Estava aqui...", "Algu\xE9m o tirou daqui.", "Como...?"],
    garlic: ["Pronto.", "Limpa.", "Mais uma."]
  };
  var Neville = class {
    constructor(S, x, y) {
      this.S = S;
      this.x = x;
      this.y = y;
      this.look = Math.PI;
      this.lookTarget = Math.PI;
      this.dir = "left";
      this.anim = 0;
      this.moving = false;
      this.queue = [];
      this.task = null;
      this.state = "work";
      this.detect = 0;
      this.lostT = 0;
      this.alertT = 0;
      this.lastSeen = null;
      this.known = /* @__PURE__ */ new Set();
      this.heardIds = /* @__PURE__ */ new Set();
      this.checkedSpots = /* @__PURE__ */ new Set();
      this.bubble = null;
      this.bubbleT = 0;
      this.speedMul = 1;
      this.stepT = 0;
      this.kneel = false;
      this.hammerT = 0;
      this.visibleToPlayer = false;
      this.seesPlayer = false;
      this.range = 7.5;
      this.half = 0.56;
      this.roomHeat = /* @__PURE__ */ new Map();
      this.leaving = false;
      this.atCar = false;
      this.sawHideSpot = null;
    }
    say(key, force = false) {
      if (!force && this.bubbleT > 0.4) return;
      const t = LINES[key] ? pick(LINES[key]) : key;
      this.bubble = t;
      this.bubbleT = 2.2;
      const p = clamp3((this.x - this.S.player.x) / 10, -1, 1);
      const d = Math.hypot(this.x - this.S.player.x, this.y - this.S.player.y);
      sound.voice(92, clamp3(1 - d / 16, 0.05, 0.6), p, Math.min(6, 2 + Math.floor(t.length / 6)));
    }
    // ---------------------------------------------------------------- tarefas
    push(...tasks) {
      this.queue.push(...tasks);
    }
    front(...tasks) {
      this.queue.unshift(...tasks);
    }
    interrupt(...tasks) {
      if (this.task && this.task.resumable !== false) this.queue.unshift(this.task.redo ? this.task.redo() : this.task);
      this.task = null;
      this.kneel = false;
      this.queue.unshift(...tasks);
    }
    planHouses(order) {
      for (const h of order) this.push({ type: "house", house: h });
      this.push({ type: "car" });
    }
    expand(t) {
      const S = this.S, W = S.world;
      switch (t.type) {
        case "house": {
          const H = W.houses[t.house];
          if (!H || H.cleared) return [];
          const exits = H.exits.slice().sort((a, b) => Math.hypot(a.x - this.x, a.y - this.y) - Math.hypot(b.x - this.x, b.y - this.y));
          const ent = exits[0];
          const out = [];
          if (ent) out.push({ type: "move", x: ent.x + 0.5, y: ent.y + 0.5 });
          let rooms = H.rooms.filter((r) => r.wps && r.wps.length);
          let cx = ent ? ent.x : this.x, cy = ent ? ent.y : this.y;
          const ordered = [];
          while (rooms.length) {
            rooms.sort((a, b) => Math.hypot(a.center[0] - cx, a.center[1] - cy) - Math.hypot(b.center[0] - cx, b.center[1] - cy));
            const r = rooms.shift();
            ordered.push(r);
            cx = r.center[0];
            cy = r.center[1];
          }
          for (const r of ordered) out.push({ type: "room", room: r.id });
          out.push({ type: "exit", house: t.house });
          return out;
        }
        case "room": {
          const r = W.rooms[t.room];
          const out = [];
          for (const [i, wp] of r.wps.entries()) {
            out.push({ type: "move", x: wp[0] + 0.5, y: wp[1] + 0.5 });
            out.push({ type: "sweep", dur: i === 0 ? 2.3 : 1.6, room: r.id, openCurtains: true });
          }
          if (Math.random() < 0.18) out.splice(1, 0, { type: "say", key: "room" });
          const heat = this.roomHeat.get(r.id) || 0;
          const recent = S.time - heat < 25 ? 0.32 : 0;
          const base = S.cfg.search != null ? S.cfg.search : 0.4;
          const spots = r.spots.slice().sort((a, b) => Math.hypot(a.x - r.center[0], a.y - r.center[1]) - Math.hypot(b.x - r.center[0], b.y - r.center[1]));
          for (const sp of spots) {
            if (this.checkedSpots.has(sp.id)) continue;
            const p = clamp3(base + recent, 0, 0.95) * S.diff.search;
            if (Math.random() < p) out.push({ type: "check", spot: sp.id });
          }
          return out;
        }
        case "exit": {
          const H = W.houses[t.house];
          const exits = H.exits.slice().sort((a, b) => Math.hypot(a.x - this.x, a.y - this.y) - Math.hypot(b.x - this.x, b.y - this.y));
          const e = exits[0];
          if (!e) {
            H.cleared = true;
            return [];
          }
          return [{ type: "move", x: e.x + 0.5, y: e.y + 0.5 }, { type: "garlic", door: e, house: t.house }];
        }
        case "investigate": {
          const out = [{ type: "move", x: t.x, y: t.y, speed: t.lost ? 1.3 : 1.15, near: 0.8 }, { type: "sweep", dur: t.lost ? 2 : 1.5 }];
          const prob = (t.lost ? 0.85 : 0.5) * S.diff.search;
          const near = W.spots.filter((sp) => Math.hypot(sp.x - t.x, sp.y - t.y) < (t.lost ? 5 : 3.5) && (!sp.lastCheck || S.time - sp.lastCheck > 8)).sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y)).slice(0, t.lost ? 3 : 2);
          for (const sp of near) if (Math.random() < prob) out.push({ type: "check", spot: sp.id, fromInvestigate: true });
          return out;
        }
        case "car": {
          const c = S.car;
          return [{ type: "move", x: c.doorX, y: c.doorY, near: 0.5 }, { type: "drive" }];
        }
      }
      return null;
    }
    startTask(t) {
      const S = this.S, W = S.world;
      t.t = 0;
      if (t.type === "move") {
        t.path = W.path(this.x, this.y, t.x, t.y, "neville");
        t.i = 0;
        t.repath = 0;
        if (!t.path) t.fail = true;
      } else if (t.type === "sweep") {
        t.start = this.look;
        t.k = 0;
        if (t.openCurtains && t.room != null) {
          let opened = false;
          for (const w of W.windows) if (w.room === t.room && !w.open && !S.cfg.keepCurtains) {
            w.open = true;
            w.swing = 1;
            opened = true;
          }
          if (opened) {
            W.sunDirty = true;
            sound.curtain(this.volFor(0.5), this.panFor());
          }
        }
      } else if (t.type === "check") {
        const sp = W.spots[t.spot];
        let best = null, bd = 1e9;
        for (const a of sp.access) {
          const d = Math.hypot(a[0] + 0.5 - this.x, a[1] + 0.5 - this.y);
          if (d < bd) {
            bd = d;
            best = a;
          }
        }
        t.sp = sp;
        t.phase = 0;
        if (best) {
          t.move = { type: "move", x: best[0] + 0.5, y: best[1] + 0.5 };
          this.startTask(t.move);
        } else t.fail = true;
        t.redo = () => ({ type: "check", spot: t.spot, fromInvestigate: t.fromInvestigate });
      } else if (t.type === "stake") {
        const s = t.sleeper;
        t.phase = 0;
        t.hits = 0;
        t.move = { type: "move", x: s.x, y: s.y, near: 0.9 };
        this.startTask(t.move);
        t.redo = () => ({ type: "stake", sleeper: s, lx: t.lx, ly: t.ly });
      } else if (t.type === "garlic") {
        t.dur = 1.1;
      } else if (t.type === "say") {
        this.say(t.key);
        t.done = true;
      } else if (t.type === "drive") {
        this.state = "gone";
        S.car.depart();
        t.done = true;
      }
    }
    followPath(t, dt, speed) {
      const p = t.path;
      if (!p || t.i >= p.length) return true;
      const [tx, ty] = p[t.i];
      const dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy);
      const near = t.i === p.length - 1 ? t.near || 0.12 : 0.25;
      if (d < near) {
        t.i++;
        return t.i >= p.length;
      }
      const step = Math.min(d, speed * dt);
      this.x += dx / d * step;
      this.y += dy / d * step;
      this.moving = true;
      this.anim += dt * speed * 2.2;
      this.lookTarget = Math.atan2(dy, dx);
      this.dir = dirFromVec(dx, dy, this.dir);
      this.stepT -= dt;
      if (this.stepT <= 0) {
        this.stepT = speed > 3 ? 0.24 : 0.42;
        sound.step("heavy", this.volFor(0.5), this.panFor());
        this.S.footRing(this.x, this.y);
      }
      return false;
    }
    volFor(v) {
      const d = Math.hypot(this.x - this.S.player.x, this.y - this.S.player.y);
      return clamp3(v * (1 - d / 18), 0, v);
    }
    panFor() {
      return clamp3((this.x - this.S.player.x) / 9, -1, 1);
    }
    runTask(t, dt) {
      const S = this.S, W = S.world;
      t.t += dt;
      const baseSpeed = 2.05 * S.diff.speed * this.speedMul;
      switch (t.type) {
        case "move": {
          if (t.fail) return true;
          return this.followPath(t, dt, baseSpeed * (t.speed || 1));
        }
        case "sweep": {
          const n = 4, seg = t.dur / n;
          const k = Math.min(n, Math.floor(t.t / seg));
          this.lookTarget = t.start + (k + Math.min(1, (t.t - k * seg) / (seg * 0.6))) * (Math.PI * 2 / n);
          return t.t >= t.dur;
        }
        case "check": {
          if (t.fail) return true;
          const sp = t.sp;
          if (t.phase === 0) {
            if (this.followPath(t.move, dt, baseSpeed * 1.1) || t.move.fail) {
              t.phase = 1;
              t.t = 0;
              this.lookTarget = Math.atan2(sp.y - this.y, sp.x - this.x);
            }
            return false;
          }
          if (t.phase === 1) {
            this.lookTarget = Math.atan2(sp.y - this.y, sp.x - this.x);
            if (t.t > 0.15 && !t.creaked) {
              t.creaked = true;
              sound.creak(this.volFor(0.7), this.panFor());
              sp.opening = 1;
            }
            if (t.t >= 0.95) {
              sp.opening = 0;
              sp.lastCheck = S.time;
              this.checkedSpots.add(sp.id);
              const occ = sp.occupant;
              if (occ === S.player && !S.player.ghost) {
                this.catchPlayer("spot");
                return true;
              }
              if (occ && occ.isSleeper) {
                occ.state = "sleep";
                occ.spot = null;
                sp.occupant = null;
                const a = sp.access[0];
                if (a) {
                  occ.x = a[0] + 0.5;
                  occ.y = a[1] + 0.5;
                }
                this.say("found", true);
                this.known.add(occ);
                this.front({ type: "stake", sleeper: occ, lx: occ.x, ly: occ.y });
                return true;
              }
              if (Math.random() < 0.5) this.say("empty");
              return true;
            }
          }
          return false;
        }
        case "stake": {
          const s = t.sleeper;
          if (s.state === "staked") return true;
          if (t.phase === 0) {
            if (s.state !== "sleep") {
              this.say("missing", true);
              this.front({ type: "investigate", x: t.lx != null ? t.lx : s.x, y: t.ly != null ? t.ly : s.y, lost: true });
              return true;
            }
            t.move.x = s.x;
            t.move.y = s.y;
            if (this.followPath(t.move, dt, baseSpeed * 1.1) || t.move.fail) {
              t.phase = 1;
              t.t = 0;
            }
            return false;
          }
          if (t.phase === 1) {
            if (s.state !== "sleep") {
              this.kneel = false;
              this.say("missing", true);
              this.front({ type: "investigate", x: t.lx != null ? t.lx : s.x, y: t.ly != null ? t.ly : s.y, lost: true });
              return true;
            }
            this.kneel = true;
            this.lookTarget = Math.atan2(s.y - this.y, s.x - this.x);
            const hitAt = [0.7, 1.4, 2.1];
            if (t.hits < 3 && t.t >= hitAt[t.hits]) {
              t.hits++;
              sound.hammer(this.volFor(0.9) + 0.05, this.panFor());
              S.shake(0.6 * this.volFor(1));
              W.addNoise(this.x, this.y, 0, 0, "hammer", false);
              if (t.hits === 1 && !S.flags.stakeHint) {
                S.flags.stakeHint = 1;
                S.hint(S.cfg.bottles ? "Ele est\xE1 cravando a estaca! Um barulho forte pode interromp\xEA-lo." : "Ele encontrou algu\xE9m...");
              }
            }
            if (t.t >= 2.6) {
              this.kneel = false;
              s.state = "staked";
              S.onStaked(s);
              return true;
            }
          }
          return false;
        }
        case "garlic": {
          this.lookTarget = Math.atan2(t.door.y + 0.5 - this.y, t.door.x + 0.5 - this.x);
          this.kneel = t.t > 0.2 && t.t < 0.9;
          if (t.t >= t.dur) {
            this.kneel = false;
            W.garlic[W.idx(t.door.x, t.door.y)] = 1;
            W.houses[t.house].cleared = true;
            sound.thud(this.volFor(0.4), this.panFor());
            if (Math.random() < 0.6) this.say("garlic");
            if (!S.flags.garlicHint && S.cfg.lucidity) {
              S.flags.garlicHint = 1;
              S.hint("Ele pendura alho nas portas das casas que j\xE1 vasculhou. Voc\xEA n\xE3o consegue passar.");
            }
            return true;
          }
          return false;
        }
      }
      return true;
    }
    // ---------------------------------------------------------------- percepção
    perceive(dt) {
      const S = this.S, W = S.world, P = S.player;
      const outdoor = !W.isIndoor(this.x, this.y);
      this.range = outdoor ? 9.5 : 7.5;
      this.half = outdoor ? 0.62 : 0.56;
      const ex = this.x, ey = this.y - 0.35;
      let visible = false, rate = 0;
      if (!P.dead && !P.hidden && !P.ghost && this.state !== "gone") {
        const px2 = P.x, py = P.y - 0.3;
        const d = Math.hypot(px2 - ex, py - ey);
        const a = Math.atan2(py - ey, px2 - ex);
        const ad = Math.abs(angDiff(this.look, a));
        if (d < 14 && W.los(ex, ey, px2, py)) {
          if (d <= this.range && ad <= this.half) {
            visible = true;
            rate = 0.28 + 1.55 * Math.pow(1 - d / this.range, 1.2);
          } else if (d < 1.7) {
            visible = true;
            rate = 0.9;
          } else if (P.exposure > 0.25 && d < 12 && ad < 1.45) {
            visible = true;
            rate = 0.75;
          }
          if (visible) {
            if (P.running) rate *= 1.35;
            if (P.carrying) rate *= 1.2;
            rate *= S.diff.detect;
          }
        }
      }
      if (P.hidden && P.justHid > 0 && this.seesPlayer && this.detect > 0.25 && this.state !== "gone") {
        this.sawHideSpot = P.hidden;
      }
      this.seesPlayer = visible;
      if (visible) {
        this.detect = Math.min(1, this.detect + rate * dt);
        this.lastSeen = { x: P.x, y: P.y, t: S.time };
        this.lostT = 0;
        S.stats.seenTime += dt;
      } else {
        this.detect = Math.max(0, this.detect - (this.state === "chase" ? 0.12 : 0.2) * dt);
      }
      if (this.state === "work" || this.state === "alert") {
        for (const s of S.sleepers) {
          if (s.state !== "sleep" || this.known.has(s)) continue;
          const d = Math.hypot(s.x - ex, s.y - ey);
          const a = Math.atan2(s.y - ey, s.x - ex);
          if (d <= this.range && Math.abs(angDiff(this.look, a)) <= this.half && W.los(ex, ey, s.x, s.y)) {
            this.known.add(s);
            this.say("found", true);
            if (this.state === "work") this.interrupt({ type: "stake", sleeper: s, lx: s.x, ly: s.y });
            else this.queue.unshift({ type: "stake", sleeper: s, lx: s.x, ly: s.y });
          }
        }
      }
      for (const n of W.noises) {
        if (this.heardIds.has(n.id)) continue;
        this.heardIds.add(n.id);
        if (n.r <= 0 || n.src === "neville") continue;
        const walls = W.wallsBetween(this.x, this.y, n.x, n.y);
        const eff = Math.hypot(n.x - this.x, n.y - this.y) * (1 + 0.75 * walls);
        if (eff > n.r) continue;
        this.onHear(n);
      }
    }
    onHear(n) {
      const S = this.S;
      const r = S.world.roomAt(n.x, n.y);
      if (r >= 0) this.roomHeat.set(r, S.time);
      if (this.state === "chase") {
        if (n.src !== "bottle") this.lastSeen = { x: n.x, y: n.y, t: S.time };
        return;
      }
      if (this.state === "leave" || this.state === "gone") return;
      if (this.task && this.task.type === "stake" && this.task.phase === 1 && n.pri < 2) return;
      if (this.task && this.task.type === "investigate-move" && n.pri < 2) return;
      this.say("noise");
      sound.suspicious();
      this.state = "work";
      this.queue = this.queue.filter((q) => q.type !== "investigate");
      if (this.task && this.task.fromInvestigate) this.task = null;
      this.interrupt({ type: "investigate", x: n.x, y: n.y, lost: false });
      S.stats.heard++;
    }
    catchPlayer(how) {
      const S = this.S;
      if (S.player.dead) return;
      this.state = "caught";
      this.say(how === "spot" ? "Achei voc\xEA." : "Te peguei.", true);
      S.player.die("caught");
    }
    // ---------------------------------------------------------------- loop
    update(dt) {
      const S = this.S, W = S.world, P = S.player;
      this.bubbleT -= dt;
      this.moving = false;
      if (this.state === "gone" || this.state === "caught") {
        this.detect = Math.max(0, this.detect - dt);
        return;
      }
      this.perceive(dt);
      if (!this.leaving && S.hour >= S.cfg.leaveHour && this.state !== "caught") {
        this.leaving = true;
        this.state = "leave";
        this.detect = Math.min(this.detect, 0.3);
        this.queue = [{ type: "car" }];
        this.task = null;
        this.kneel = false;
        this.say("leave", true);
      }
      if (this.state !== "leave") {
        if (this.sawHideSpot && this.state !== "chase-spot") {
          const sp = this.sawHideSpot;
          this.sawHideSpot = null;
          this.state = "chase-spot";
          this.say("Vi voc\xEA entrar a\xED.", true);
          sound.stinger();
          this.task = null;
          this.kneel = false;
          this.queue.unshift({ type: "check", spot: sp.id });
          this.checkedSpots.delete(sp.id);
        }
        if (this.detect >= 1 && this.state !== "chase" && this.state !== "chase-spot") {
          this.state = "chase";
          this.say("chase", true);
          sound.stinger();
          S.stats.chases++;
          if (this.task) this.interrupt();
          this.task = null;
          this.kneel = false;
          this.chasePath = null;
          this.repathT = 0;
        } else if (this.state === "work" && this.detect >= 0.33 && this.seesPlayer) {
          this.state = "alert";
          this.alertT = 0;
          this.say("alert", true);
          sound.suspicious();
          if (this.task) this.interrupt();
          this.kneel = false;
        }
      }
      if (this.state === "alert") {
        this.alertT += dt;
        if (this.lastSeen) this.lookTarget = Math.atan2(this.lastSeen.y - this.y, this.lastSeen.x - this.x);
        if (!this.seesPlayer && S.time - (this.lastSeen ? this.lastSeen.t : 0) > 0.9) {
          this.state = "work";
          this.front({ type: "investigate", x: this.lastSeen.x, y: this.lastSeen.y, lost: false });
        }
      } else if (this.state === "chase") {
        this.repathT -= dt;
        const target = this.seesPlayer ? { x: P.x, y: P.y } : this.lastSeen;
        if (this.repathT <= 0 && target) {
          this.repathT = 0.25;
          this.chasePath = { type: "move", path: W.path(this.x, this.y, target.x, target.y, "neville"), i: 0, near: 0.3 };
        }
        if (this.chasePath && this.chasePath.path) {
          const done2 = this.followPath(this.chasePath, dt, 4.25 * S.diff.speed * (this.S.cfg.chaseMul || 1));
          if (done2 && !this.seesPlayer) this.lostT += dt * 3;
        }
        if (this.seesPlayer && Math.hypot(P.x - this.x, P.y - this.y) < 0.8) this.catchPlayer("chase");
        if (!this.seesPlayer) {
          this.lostT += dt;
          if (this.lostT > 2.2) {
            this.state = "work";
            this.detect = 0.45;
            this.say("lost", true);
            this.front({ type: "investigate", x: this.lastSeen.x, y: this.lastSeen.y, lost: true });
          }
        }
      } else {
        if (!this.task) {
          const next = this.queue.shift();
          if (next) {
            const exp = this.expand(next);
            if (exp) {
              this.queue.unshift(...exp);
            } else {
              this.task = next;
              this.startTask(next);
            }
          } else if (this.state === "chase-spot") this.state = "work";
        } else {
          const done2 = this.runTask(this.task, dt);
          if (done2) {
            if (this.state === "chase-spot" && this.task.type === "check") this.state = "work";
            this.task = null;
          }
        }
      }
      const da = angDiff(this.look, this.lookTarget);
      const turn = (this.state === "chase" ? 9 : 4.2) * dt;
      this.look += clamp3(da, -turn, turn);
      this.look += Math.sin(S.time * 7.3) * 4e-3;
      if (!this.moving) this.dir = dirFromAngle(this.look);
    }
  };
  var Car = class {
    constructor(S, nx, ny) {
      this.S = S;
      this.parkX = nx + 1.5;
      this.y = ny + 0.5;
      this.nx = nx;
      this.ny = ny;
      this.x = S.world.W + 4;
      this.state = "wait";
      this.speed = 0;
      this.doorX = nx + 1;
      this.doorY = ny - 0.5;
      if (!S.world.walkable(nx + 1, ny - 1, "neville")) {
        this.doorY = ny + 1.5;
      }
    }
    arrive() {
      this.state = "arrive";
      this.speed = 7;
    }
    depart() {
      this.state = "depart";
      this.speed = 0;
      this.setBlock(false);
    }
    setBlock(on) {
      const W = this.S.world;
      for (let i = 0; i < 3; i++) if (W.inb(this.nx + i, this.ny)) W.carBlock[W.idx(this.nx + i, this.ny)] = on ? 1 : 0;
      W.sunDirty = true;
    }
    update(dt) {
      const S = this.S;
      const d = Math.hypot(this.x - S.player.x, this.y - S.player.y);
      if (this.state === "arrive") {
        const rem = this.x - this.parkX;
        this.speed = Math.max(1.2, Math.min(7, rem * 0.9));
        this.x -= this.speed * dt;
        sound.setEngine(clamp3(1 - d / 30, 0.1, 1), 0.9 + this.speed * 0.06);
        if (this.x <= this.parkX) {
          this.x = this.parkX;
          this.state = "parked";
          this.setBlock(true);
          sound.setEngine(0);
          sound.thud(0.3);
          S.onNevilleArrive();
        }
      } else if (this.state === "depart") {
        this.speed = Math.min(8, this.speed + dt * 4);
        this.x -= this.speed * dt;
        sound.setEngine(clamp3(1 - d / 30, 0.05, 1), 0.9 + this.speed * 0.06);
        if (this.x < -5) {
          this.state = "gone";
          sound.setEngine(0);
          S.onNevilleGone();
        }
      } else if (this.state === "parked") {
      }
    }
  };
  var Wanderer = class {
    constructor(S, x, y, pal, opts = {}) {
      this.S = S;
      this.x = x + 0.5;
      this.y = y + 0.5;
      this.hx = this.x;
      this.hy = this.y;
      this.pal = pal;
      this.dir = "down";
      this.anim = 0;
      this.moving = false;
      this.t = Math.random() * 3;
      this.tx = this.x;
      this.ty = this.y;
      this.radius = opts.radius || 4;
      this.speed = opts.speed || 0.9;
      this.shout = opts.shout || null;
      this.shoutT = 2 + Math.random() * 3;
      this.bubble = null;
      this.bubbleT = 0;
      this.moanT = 3 + Math.random() * 8;
      this.face = opts.face;
      this.still = opts.still;
      this.name = opts.name;
    }
    update(dt) {
      const W = this.S.world;
      this.bubbleT -= dt;
      this.moving = false;
      if (!this.still) {
        this.t -= dt;
        if (this.t <= 0) {
          this.t = 1.5 + Math.random() * 3;
          for (let k = 0; k < 6; k++) {
            const nx = this.hx + (Math.random() * 2 - 1) * this.radius, ny = this.hy + (Math.random() * 2 - 1) * this.radius;
            if (W.walkable(Math.floor(nx), Math.floor(ny), "player")) {
              this.tx = nx;
              this.ty = ny;
              break;
            }
          }
        }
        const dx = this.tx - this.x, dy = this.ty - this.y, d = Math.hypot(dx, dy);
        if (d > 0.15) {
          moveBody(W, this, dx / d * this.speed * dt, dy / d * this.speed * dt, "player");
          this.moving = true;
          this.anim += dt * this.speed * 2;
          this.dir = dirFromVec(dx, dy, this.dir);
        }
      }
      if (this.face && !this.moving) this.dir = this.face;
      if (this.shout) {
        this.shoutT -= dt;
        if (this.shoutT <= 0) {
          this.shoutT = 4 + Math.random() * 3;
          this.bubble = pick(this.shout);
          this.bubbleT = 2.4;
          const P = this.S.player, d = Math.hypot(this.x - P.x, this.y - P.y);
          sound.voice(120, clamp3(1 - d / 22, 0.05, 0.7), clamp3((this.x - P.x) / 10, -1, 1), 5);
        }
      }
      this.moanT -= dt;
      if (this.moanT <= 0 && this.S.cfg.night) {
        this.moanT = 6 + Math.random() * 10;
        const P = this.S.player, d = Math.hypot(this.x - P.x, this.y - P.y);
        if (d < 16 && !this.name) sound.moan(clamp3(1 - d / 16, 0, 0.5), clamp3((this.x - P.x) / 10, -1, 1));
      }
    }
  };
  var Particles = class {
    constructor() {
      this.list = [];
    }
    add(p) {
      if (this.list.length < 400) this.list.push(p);
    }
    update(dt) {
      for (const p of this.list) {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += (p.g || 0) * dt;
        if (p.drag) {
          p.vx *= 1 - p.drag * dt;
          p.vy *= 1 - p.drag * dt;
        }
      }
      this.list = this.list.filter((p) => p.life > 0);
    }
  };

  // src/play.js
  var DIFF = {
    normal: { sun: 1, detect: 1, search: 1, speed: 1, lucid: 1 },
    historia: { sun: 0.55, detect: 0.6, search: 0.7, speed: 0.88, lucid: 0.7 }
  };
  var fmtHour = (h) => {
    const hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 5) * 5;
    return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
  };
  var PlayScene = class {
    constructor(game, cfg, opts = {}) {
      this.game = game;
      this.cfg = cfg;
      this.input = game.input;
      this.font = game.font;
      this.R = game.renderer;
      this.diff = DIFF[game.settings.difficulty] || DIFF.normal;
      this.opts = opts;
      this.world = new World(cfg.map, cfg);
      this.R.buildStatic(this.world, cfg);
      this.sprites = game.sprites;
      this.time = 0;
      this.elapsed = 0;
      this.timeRunning = 1;
      this.hour = cfg.startHour;
      this.secPerHour = cfg.duration / Math.max(0.01, cfg.endHour - cfg.startHour);
      this.particles = new Particles();
      this.rings = [];
      this.floatTexts = [];
      this.bottles = [];
      this.lights = (cfg.lights || []).map((l) => ({ ...l }));
      this.flags = {};
      this.stats = { saved: [], lost: [], pills: 0, hides: 0, curtains: 0, throws: 0, seenTime: 0, heard: 0, chases: 0 };
      this.hints = [];
      this.hintCur = null;
      this.toasts = [];
      this.cam = { x: 0, y: 0, shake: 0 };
      this.flashT = 0;
      this.flashC = "#fff";
      this.paused = false;
      this.pauseSel = 0;
      this.over = null;
      this.won = null;
      this.npcs = [];
      const W = this.world;
      const ps = W.specials.P[0] || { x: 2, y: 2 };
      this.player = new Player(this, ps.x + 0.5, ps.y + 0.5);
      this.player.pills = cfg.startPills || 0;
      this.player.bottles = cfg.startBottles || 0;
      if (opts.debugPos) {
        this.player.x = opts.debugPos[0];
        this.player.y = opts.debugPos[1];
      }
      this.sleepers = W.specials.z.map((p, i) => new Sleeper(p.x, p.y, (cfg.sleepers || [])[i] || { name: "Desconhecido" }, crowdPal(i * 2 + (cfg.palOffset || 0))));
      this.items = [...W.specials.p.map((p) => ({ kind: "p", x: p.x + 0.5, y: p.y + 0.5 })), ...W.specials.g.map((p) => ({ kind: "g", x: p.x + 0.5, y: p.y + 0.5 }))];
      this.neville = null;
      this.car = null;
      if (W.specials.N.length) this.car = new Car(this, W.specials.N[0].x, W.specials.N[0].y);
      W.specials.Z.forEach((p, i) => this.npcs.push(this.makeNpc(p, i % 2 ? "dead2" : "dead1", { radius: 3.5, speed: 0.6 })));
      W.specials.C.forEach((p) => {
        const n = this.makeNpc(p, "cortman", { radius: 1.5, speed: 0.7, shout: cfg.cortmanLines, name: "Cortman" });
        n.bubbleColor = "#ffb0a0";
        this.npcs.push(n);
      });
      W.specials.Q.forEach((p, i) => this.npcs.push(this.makeNpc(p, null, { still: true, face: cfg.crowdFace || "up", pal: crowdPal(i + 3) })));
      if (cfg.init) cfg.init(this);
      this.updateCamera(1);
      W.updateSun(this.hour, cfg.night);
      sound.setAmbient(cfg.night ? "night" : "day");
      sound.playMusic(cfg.music || (cfg.night ? null : "day"));
      if (!cfg.music && cfg.night) sound.stopMusic();
      sound.setDrone(cfg.night ? 0.3 : 0.6);
      this.introT = 3.2;
      if (cfg.objective) this.objective = cfg.objective;
    }
    makeNpc(p, palKey, opts) {
      const pal = opts.pal || CHAR_PALS[palKey];
      const style = palKey && palKey.startsWith("dead") ? "dead" : palKey === "cortman" ? "bald" : "";
      const key = JSON.stringify(pal) + style;
      if (!this.game.spriteCache[key]) this.game.spriteCache[key] = makeCharacter(pal, style);
      const n = new Wanderer(this, p.x, p.y, pal, opts);
      n.spr = this.game.spriteCache[key];
      return n;
    }
    // ------------------------------------------------------------ eventos
    hint(text, dur = 5.5) {
      if (this.hints.some((h) => h.text === text) || this.hintCur && this.hintCur.text === text) return;
      this.hints.push({ text, dur, t: 0 });
    }
    toast(text, color = "#e8e0d0", dur = 2.4) {
      this.toasts.push({ text, color, t: 0, dur });
      if (this.toasts.length > 4) this.toasts.shift();
    }
    floatText(x, y, text, color) {
      this.floatTexts.push({ x, y, text, color, life: 1.6 });
    }
    flash(c, t = 0.3) {
      this.flashC = c;
      this.flashT = t;
    }
    shake(v) {
      this.cam.shake = Math.max(this.cam.shake, v);
    }
    ring(x, y, r, c, dur = 0.9, a = 0.6) {
      this.rings.push({ x, y, r, c, t: 0, dur, a });
    }
    footRing(x, y) {
      if (!this.nevilleVisible) this.ring(x, y, 1.6, "#e8d8a0", 0.7, 0.55);
    }
    dust(x, y) {
      for (let i = 0; i < 3; i++) this.particles.add({ x: x * T + (Math.random() - 0.5) * 6, y: y * T, vx: (Math.random() - 0.5) * 10, vy: -Math.random() * 8, life: 0.4, max: 0.4, c: "#8a8070", a: 0.6 });
    }
    smoke(x, y) {
      this.particles.add({ x: x * T + (Math.random() - 0.5) * 10, y: y * T - 4 - Math.random() * 12, vx: (Math.random() - 0.5) * 6, vy: -14 - Math.random() * 10, life: 0.8, max: 0.8, c: Math.random() < 0.3 ? "#ffb060" : "#c8c0b8", a: 0.8, drag: 1 });
    }
    shards(x, y) {
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, s = 20 + Math.random() * 50;
        this.particles.add({ x: x * T, y: y * T, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.6, life: 0.5, max: 0.5, c: Math.random() < 0.5 ? "#9ad0a0" : "#e8f0e8", drag: 5 });
      }
      this.ring(x, y, 8.5, "#9ad0a0", 1.2, 0.7);
    }
    onNevilleArrive() {
      const W = this.world, car = this.car;
      this.neville = new Neville(this, car.doorX, car.doorY);
      this.neville.look = Math.PI / 2 * (car.doorY < car.y ? -1 : 1);
      const order = this.houseOrder();
      this.neville.planHouses(order);
      this.neville.say("arrive", true);
      if (this.cfg.onArrive) this.cfg.onArrive(this);
      if (!this.flags.arriveHint) {
        this.flags.arriveHint = 1;
        this.hint("Ele chegou. Fuja da lanterna. Esconda-se se ele chegar perto.", 6);
      }
    }
    onNevilleGone() {
      if (this.cfg.onGone) return this.cfg.onGone(this);
      if (this.cfg.winOn === "neville_gone" || this.cfg.winOn === "time") this.win("gone");
    }
    houseOrder() {
      const W = this.world;
      if (this.cfg.houseOrder) return this.cfg.houseOrder.map(([x, y]) => W.houseAt(x, y)).filter((h) => h >= 0);
      const hs = W.houses.filter((h) => h.exits.length && h.rooms.reduce((s, r) => s + r.area, 0) > 12).map((h) => h.id);
      const out = [];
      let cx = this.car.doorX, cy = this.car.doorY;
      while (hs.length) {
        hs.sort((a, b) => {
          const da = Math.min(...W.houses[a].exits.map((e2) => Math.hypot(e2.x - cx, e2.y - cy)));
          const db = Math.min(...W.houses[b].exits.map((e2) => Math.hypot(e2.x - cx, e2.y - cy)));
          return da - db;
        });
        const h = hs.shift();
        out.push(h);
        const e = W.houses[h].exits[0];
        cx = e.x;
        cy = e.y;
      }
      return out;
    }
    onSaved(s) {
      this.stats.saved.push(s.name);
      this.toast(`${s.name} est\xE1 a salvo nos t\xFAneis.`, "#9ad0b0", 3);
      this.ring(s.x, s.y, 2.5, "#9ad0b0", 1, 0.8);
      if (this.cfg.onSaved) this.cfg.onSaved(this, s);
    }
    onStaked(s) {
      this.stats.lost.push(s.name);
      this.toast(`A Lenda cravou a estaca em ${s.name}.`, "#e07070", 3.5);
      this.flash("#600", 0.35);
      if (this.cfg.onStaked) this.cfg.onStaked(this, s);
    }
    onPlayerDeath(cause) {
      if (cause === "caught" && this.cfg.onCaught && this.cfg.onCaught(this)) {
        this.player.dead = null;
        this.player.surrendered = true;
        return;
      }
      this.over = { cause, t: 0, sel: 0 };
      sound.setChase(0);
      sound.setHeart(0);
      sound.setSizzle(0);
      if (cause === "caught") {
        sound.caught();
        this.shake(4);
        this.flash("#800", 0.8);
      } else if (cause === "sun") {
        sound.burnHit();
        this.flash("#fff2c0", 1);
      } else {
        sound.groan(0.6);
      }
    }
    win(how) {
      if (this.won || this.over) return;
      this.won = { how, t: 0 };
      sound.setChase(0);
      sound.setHeart(0);
      sound.setSizzle(0);
      sound.setEngine(0);
      if (!this.cfg.night) sound.dawn();
    }
    // ------------------------------------------------------------ loop
    update(dt) {
      const input = this.input;
      if (input.pressed("mute")) {
        const m = sound.toggleMute();
        this.toast(m ? "Som desligado (M)" : "Som ligado", "#b9b0a0");
      }
      if (this.over) return this.updateOver(dt);
      if (this.won) {
        this.won.t += dt;
        this.time += dt;
        this.particles.update(dt);
        if (this.won.t > 2.2) this.game.levelComplete(this);
        return;
      }
      if (input.pressed("pause")) {
        this.paused = !this.paused;
        this.pauseSel = 0;
        sound.ui(this.paused ? "select" : "back");
      }
      if (this.paused) return this.updatePause();
      this.time += dt;
      this.introT -= dt;
      if (!this.cfg.freezeTime) {
        this.elapsed += dt * this.timeRunning;
        this.hour = Math.min(this.cfg.endHour, this.cfg.startHour + this.elapsed / this.secPerHour);
      }
      const W = this.world;
      W.updateSun(this.hour, this.cfg.night);
      if (this.car && this.car.state === "wait" && this.hour >= this.cfg.arriveHour) {
        this.car.arrive();
        this.toast("Um motor ao longe...", "#e8d8a0", 3);
      }
      if (this.cfg.hintsAt) {
        for (const h of this.cfg.hintsAt) if (!h.done && this.hour >= h.hour) {
          h.done = true;
          this.hint(h.text, h.dur || 6);
        }
      }
      this.mouseWorld = { x: (this.input.mouse.x + this.cam.x) / T, y: (this.input.mouse.y + this.cam.y) / T };
      this.player.update(dt, input);
      if (this.car) this.car.update(dt);
      if (this.neville) this.neville.update(dt);
      for (const n of this.npcs) n.update(dt);
      for (const b of this.bottles) b.update(dt);
      this.bottles = this.bottles.filter((b) => !b.done || b.t < 1.05);
      for (const n of W.noises) {
        if (n.t === 0 && n.show && n.src !== "bottle" && n.r > 0) {
          const col = { run: "#e8e0d0", carry: "#c8b8a0", creak: "#b0a0c8", curtain: "#a8c8d8", groan: "#c090e0" }[n.src] || "#e8e0d0";
          this.ring(n.x, n.y, n.r, col, 0.8, 0.45);
        }
        n.t += dt;
      }
      W.noises = W.noises.filter((n) => n.t < 0.6);
      this.particles.update(dt);
      for (const r of this.rings) r.t += dt;
      this.rings = this.rings.filter((r) => r.t < r.dur);
      for (const f of this.floatTexts) f.life -= dt;
      this.floatTexts = this.floatTexts.filter((f) => f.life > 0);
      for (const t of this.toasts) t.t += dt;
      this.toasts = this.toasts.filter((t) => t.t < t.dur);
      if (!this.hintCur && this.hints.length) this.hintCur = this.hints.shift();
      if (this.hintCur) {
        this.hintCur.t += dt;
        if (this.hintCur.t > this.hintCur.dur) this.hintCur = null;
      }
      this.flashT -= dt;
      if (!this.cfg.night && Math.random() < 0.5) {
        const x = this.cam.x / T + Math.random() * VW / T, y = this.cam.y / T + Math.random() * VH / T;
        if (W.isIndoor(x, y) && W.sunCell(x, y) > 0) this.particles.add({ x: x * T, y: y * T, vx: (Math.random() - 0.5) * 3, vy: -1 - Math.random() * 2, life: 2.5, max: 2.5, c: "#fff0c8", a: 0.6 });
      }
      const N = this.neville;
      if (N && N.state !== "gone") {
        const P = this.player;
        const ex = P.hidden ? P.hidden.x : P.x, ey = (P.hidden ? P.hidden.y : P.y) - 0.3;
        const d = Math.hypot(N.x - ex, N.y - ey);
        const vis = d < 2.2 || d < 18 && W.los(ex, ey, N.x, N.y - 0.4);
        this.nevilleVisible = vis;
        this.nevilleAlpha = 1;
        const prox = clamp3(1 - d / 10, 0, 1);
        sound.setHeart(P.dead ? 0 : Math.max(prox * 0.8, N.detect * 0.9, N.state === "chase" ? 1 : 0));
        sound.setChase(N.state === "chase" ? 1 : 0);
        if (N.state === "chase" && sound.music !== "chase") {
        }
      } else {
        this.nevilleVisible = false;
        sound.setHeart(0);
        sound.setChase(0);
      }
      if (this.hour >= this.cfg.endHour && (this.cfg.winOn === "time" || this.cfg.winOn === "neville_gone")) {
        if (!this.neville || this.neville.state === "gone" || this.cfg.winOn === "time") this.win("time");
      }
      if (this.cfg.update) this.cfg.update(this, dt);
      this.updateCamera(dt);
    }
    updateCamera(dt) {
      const P = this.player, W = this.world;
      let tx = (P.hidden ? P.hidden.x : P.x) * T - VW / 2, ty = (P.hidden ? P.hidden.y : P.y) * T - VH / 2 - 8;
      if (this.cfg.camFocus) {
        const f = this.cfg.camFocus(this);
        if (f) {
          tx = f.x * T - VW / 2;
          ty = f.y * T - VH / 2;
        }
      }
      const mw = W.W * T, mh = W.H * T;
      tx = mw <= VW ? (mw - VW) / 2 : clamp3(tx, 0, mw - VW);
      ty = mh <= VH ? (mh - VH) / 2 : clamp3(ty, 0, mh - VH);
      const k = dt >= 1 ? 1 : 1 - Math.pow(15e-4, dt);
      this.cam.x += (tx - this.cam.x) * k;
      this.cam.y += (ty - this.cam.y) * k;
      this.cam.shake = Math.max(0, this.cam.shake - dt * 6);
      this.cam.x += (Math.random() - 0.5) * this.cam.shake;
      this.cam.y += (Math.random() - 0.5) * this.cam.shake;
    }
    updatePause() {
      const d = this.input.menuDelta();
      const items = ["Continuar", "Reiniciar o dia", "Menu principal"];
      if (d) {
        this.pauseSel = (this.pauseSel + d + items.length) % items.length;
        sound.ui("move");
      }
      if (this.input.pressed("confirm") || this.input.pressed("interact")) {
        sound.ui("select");
        if (this.pauseSel === 0) this.paused = false;
        else if (this.pauseSel === 1) this.game.restartLevel();
        else this.game.toTitle();
      }
    }
    updateOver(dt) {
      this.over.t += dt;
      this.time += dt;
      this.particles.update(dt);
      if (this.neville) {
        this.neville.bubbleT -= dt;
      }
      if (this.over.t < 1.2) return;
      const d = this.input.menuDelta();
      if (d) {
        this.over.sel = (this.over.sel + d + 2) % 2;
        sound.ui("move");
      }
      if (this.input.pressed("confirm") || this.input.pressed("interact")) {
        sound.ui("select");
        if (this.over.sel === 0) this.game.restartLevel();
        else this.game.toTitle();
      }
    }
    // ------------------------------------------------------------ desenho
    draw(ctx) {
      this.R.draw(this);
      this.drawHUD(ctx);
      if (this.paused) this.drawPause(ctx);
      if (this.over) this.drawOver(ctx);
      if (this.won) {
        const k = clamp3(this.won.t / 2, 0, 1);
        ctx.fillStyle = `rgba(0,0,0,${k})`;
        ctx.fillRect(0, 0, VW, VH);
        if (this.won.t > 0.4) this.font.draw(ctx, this.cfg.winText || (this.cfg.night ? "" : "O sol se p\xF4s."), VW / 2, VH / 2 - 6, "#e8d8a0", { align: "center", scale: 2 });
      }
    }
    drawBar(ctx, x, y, w, v, col, back = "#20202a") {
      ctx.fillStyle = "#0b0d14";
      ctx.fillRect(x - 1, y - 1, w + 2, 6);
      ctx.fillStyle = back;
      ctx.fillRect(x, y, w, 4);
      ctx.fillStyle = col;
      ctx.fillRect(x, y, Math.round(w * clamp3(v, 0, 1)), 4);
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.fillRect(x, y, Math.round(w * clamp3(v, 0, 1)), 1);
    }
    drawHUD(ctx) {
      const F = this.font, P = this.player, I = this.R.icons, cfg = this.cfg;
      if (cfg.noHud) {
        this.drawPromptAndHints(ctx);
        return;
      }
      ctx.fillStyle = "rgba(8,9,14,0.72)";
      ctx.fillRect(4, 4, 104, cfg.lucidity ? 44 : 32);
      ctx.drawImage(cfg.night ? I.moon : I.sun, 8, 7);
      F.draw(ctx, cfg.night && !cfg.showClock ? "NOITE" : fmtHour(this.hour), 21, 6, "#e8e0d0");
      F.draw(ctx, cfg.title, 104, 6, "#8a8070", { align: "right" });
      if (!cfg.night) {
        const k = (this.hour - cfg.startHour) / (cfg.endHour - cfg.startHour);
        ctx.fillStyle = "#30303a";
        ctx.fillRect(21, 17, 83, 1);
        ctx.fillStyle = "#e8b84a";
        ctx.fillRect(21, 17, Math.round(83 * k), 1);
        if (cfg.leaveHour < cfg.endHour) {
          const lk = (cfg.leaveHour - cfg.startHour) / (cfg.endHour - cfg.startHour);
          ctx.fillStyle = "#c05050";
          ctx.fillRect(21 + Math.round(83 * lk), 15, 1, 4);
        }
      }
      ctx.drawImage(I.skin, 8, 22);
      this.drawBar(ctx, 18, 24, 60, P.skin / 100, P.exposure > 0.04 ? "#ff7040" : "#b83a3a");
      if (P.bottles || cfg.bottles) {
        ctx.drawImage(I.bottle, 84, 20);
        F.draw(ctx, "x" + P.bottles, 92, 21, "#9ad0a0");
      }
      if (cfg.lucidity) {
        ctx.drawImage(I.pill, 8, 34);
        const low = P.lucid < 25;
        this.drawBar(ctx, 18, 36, 60, P.lucid / 100, low ? Math.sin(this.time * 8) > 0 ? "#c060ff" : "#6a3a8a" : "#9a70c8");
        F.draw(ctx, "x" + P.pills, 84, 33, "#d8c0ff");
        if (low) F.draw(ctx, P.lucid <= 0 ? "ADORMECENDO!" : "sonolenta", 18, 40, "#c090e0");
      }
      if (this.sleepers.length && !cfg.noSleepersHud) {
        const saved = this.sleepers.filter((s) => s.state === "saved").length, lost = this.sleepers.filter((s) => s.state === "staked").length;
        const w = 92;
        ctx.fillStyle = "rgba(8,9,14,0.72)";
        ctx.fillRect(VW - w - 4, 4, w, 22);
        ctx.drawImage(I.person, VW - w + 1, 7);
        F.draw(ctx, `Salvos ${saved}/${this.sleepers.length}`, VW - w + 11, 5, "#9ad0b0");
        F.draw(ctx, `Perdidos ${lost}`, VW - w + 11, 14, lost ? "#e07070" : "#7d776e");
      }
      if (cfg.hud) cfg.hud(this, ctx);
      const N = this.neville;
      if (N && N.state !== "gone" && (N.detect > 0.3 || N.state === "chase")) {
        const sx = N.x * T - this.cam.x, sy = N.y * T - this.cam.y;
        if (sx < 0 || sy < 0 || sx > VW || sy > VH) {
          const ax = clamp3(sx, 8, VW - 8), ay = clamp3(sy, 30, VH - 8);
          ctx.fillStyle = N.state === "chase" ? "#ff3030" : "#e8a030";
          ctx.fillRect(ax - 2, ay - 2, 5, 5);
        }
      }
      if (P.hidden) F.draw(ctx, "ESCONDIDA", VW / 2, 34, "#9a90a8", { align: "center" });
      if (P.carrying && this.world.tocas.length) {
        let best = null, bd = 1e9;
        for (const t of this.world.tocas) {
          const d = Math.hypot(t.x + 0.5 - P.x, t.y + 0.5 - P.y);
          if (d < bd) {
            bd = d;
            best = t;
          }
        }
        const sx = (best.x + 0.5) * T - this.cam.x, sy = (best.y + 0.5) * T - this.cam.y;
        if (sx < 10 || sy < 10 || sx > VW - 10 || sy > VH - 10) {
          const a = Math.atan2(sy - VH / 2, sx - VW / 2);
          const ax = clamp3(VW / 2 + Math.cos(a) * 220, 12, VW - 12), ay = clamp3(VH / 2 + Math.sin(a) * 120, 40, VH - 30);
          ctx.save();
          ctx.translate(Math.round(ax), Math.round(ay));
          ctx.rotate(a);
          ctx.fillStyle = `rgba(140,220,170,${0.6 + 0.3 * Math.sin(this.time * 5)})`;
          ctx.beginPath();
          ctx.moveTo(6, 0);
          ctx.lineTo(-4, -4);
          ctx.lineTo(-2, 0);
          ctx.lineTo(-4, 4);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          F.draw(ctx, Math.round(bd) + "m", Math.round(ax), Math.round(ay) + 6, "#9ad0b0", { align: "center", outline: "#0b0d14" });
        }
      }
      if (P.bottles > 0 && !P.carrying && this.input.device === "kb" && this.input.mouse.active && this.mouseWorld) {
        const ox = P.hidden ? P.hidden.x : P.x, oy = P.hidden ? P.hidden.y : P.y;
        const dist = clamp3(Math.hypot(this.mouseWorld.x - ox, this.mouseWorld.y - oy), 1.5, 7);
        const ang = Math.atan2(this.mouseWorld.y - oy, this.mouseWorld.x - ox);
        const d = Math.max(0.6, Math.min(dist, this.world.ray(ox, oy - 0.2, ang, dist) - 0.35));
        const rx = (ox + Math.cos(ang) * d) * T - this.cam.x, ry = (oy - 0.2 + Math.sin(ang) * d) * T - this.cam.y;
        ctx.strokeStyle = "rgba(154,208,160,0.7)";
        ctx.lineWidth = 1;
        ctx.strokeRect(Math.round(rx) - 3.5, Math.round(ry) - 3.5, 7, 7);
        ctx.fillStyle = "rgba(154,208,160,0.9)";
        ctx.fillRect(Math.round(rx), Math.round(ry), 1, 1);
      }
      this.drawPromptAndHints(ctx);
      if (this.introT > 0) {
        const a = clamp3(this.introT, 0, 1);
        ctx.globalAlpha = a;
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, VH / 2 - 34, VW, 62);
        F.draw(ctx, cfg.title, VW / 2, VH / 2 - 28, "#e8d8a0", { align: "center", scale: 2 });
        F.draw(ctx, cfg.subtitle || "", VW / 2, VH / 2 - 2, "#b9b0a0", { align: "center" });
        if (this.objective) F.draw(ctx, this.objective, VW / 2, VH / 2 + 12, "#8a8070", { align: "center" });
        ctx.globalAlpha = 1;
      }
    }
    drawPromptAndHints(ctx) {
      const F = this.font, P = this.player;
      if (P.prompt && !this.over && !this.won) {
        const pr = P.prompt;
        let txt = `[${this.input.label(pr.k)}] ${pr.t}`;
        if (pr.k2) txt += `   [${this.input.label(pr.k2)}] ${pr.t2}`;
        const w = F.measure(txt) + 10;
        ctx.fillStyle = "rgba(8,9,14,0.8)";
        ctx.fillRect(VW / 2 - w / 2, VH - 22, w, 14);
        F.draw(ctx, txt, VW / 2, VH - 21, "#e8e0d0", { align: "center" });
      }
      if (this.over || this.paused) return;
      if (this.hintCur) {
        const h = this.hintCur;
        const a = clamp3(Math.min(h.t * 3, (h.dur - h.t) * 2), 0, 1);
        ctx.globalAlpha = a;
        const lines = F.wrap(h.text, 300);
        const w = Math.max(...lines.map((l) => F.measure(l))) + 14;
        const y = VH - 40 - (lines.length - 1) * 11;
        ctx.fillStyle = "rgba(30,24,12,0.85)";
        ctx.fillRect(VW / 2 - w / 2, y - 2, w, lines.length * 11 + 4);
        ctx.fillStyle = "#e8b84a";
        ctx.fillRect(VW / 2 - w / 2, y - 2, 2, lines.length * 11 + 4);
        lines.forEach((l, i) => F.draw(ctx, l, VW / 2, y + i * 11, "#f0e0b0", { align: "center" }));
        ctx.globalAlpha = 1;
      }
      this.toasts.forEach((t, i) => {
        const a = clamp3(Math.min(t.t * 4, (t.dur - t.t) * 2), 0, 1);
        ctx.globalAlpha = a;
        F.draw(ctx, t.text, VW / 2, 52 + i * 11, t.color, { align: "center", outline: "#0b0d14" });
      });
      ctx.globalAlpha = 1;
    }
    drawPause(ctx) {
      const F = this.font;
      ctx.fillStyle = "rgba(5,6,10,0.8)";
      ctx.fillRect(0, 0, VW, VH);
      F.draw(ctx, "PAUSA", VW / 2, 40, "#e8d8a0", { align: "center", scale: 2 });
      if (this.objective) F.draw(ctx, this.objective, VW / 2, 70, "#b9b0a0", { align: "center" });
      ["Continuar", "Reiniciar o dia", "Menu principal"].forEach((t, i) => {
        const sel = i === this.pauseSel;
        F.draw(ctx, (sel ? "> " : "  ") + t, VW / 2, 100 + i * 16, sel ? "#f0e0b0" : "#8a8070", { align: "center" });
      });
      this.game.drawControls(ctx, 160);
    }
    drawOver(ctx) {
      const F = this.font, o = this.over;
      const k = clamp3(o.t / 1.2, 0, 1);
      ctx.fillStyle = o.cause === "sun" ? `rgba(255,240,200,${k * 0.85})` : `rgba(20,0,0,${k * 0.85})`;
      ctx.fillRect(0, 0, VW, VH);
      if (o.t < 0.6) return;
      const msgs = {
        caught: ["A LENDA TE ENCONTROU", "Uma estaca. Um martelo. Um a menos."],
        sun: ["O SOL TE CONSUMIU", "A luz do dia n\xE3o perdoa os nossos."],
        sleep: ["VOC\xCA ADORMECEU", "Sem as p\xEDlulas, o sono do dia te levou."],
        fail: ["ELE CHEGOU AO ABRIGO", "Os nossos n\xE3o tiveram tempo de fugir."],
        gone: ["ELE FOI EMBORA", "A evacua\xE7\xE3o n\xE3o terminou. Ele voltar\xE1 amanh\xE3, e saber\xE1 onde procurar."]
      };
      const [a, b] = msgs[o.cause] || msgs.caught;
      const col = o.cause === "sun" ? "#5a2a1a" : "#e07070";
      F.draw(ctx, a, VW / 2, 80, col, { align: "center", scale: 2 });
      F.draw(ctx, b, VW / 2, 108, o.cause === "sun" ? "#3a2010" : "#c8b8b0", { align: "center" });
      if (o.t < 1.2) return;
      ["Tentar de novo", "Menu principal"].forEach((t, i) => {
        const sel = i === o.sel;
        F.draw(ctx, (sel ? "> " : "  ") + t, VW / 2, 150 + i * 16, sel ? o.cause === "sun" ? "#2a1008" : "#f0e0b0" : o.cause === "sun" ? "#7a5a40" : "#8a7070", { align: "center" });
      });
    }
  };

  // src/levels.js
  var rep = (s, n) => s.repeat(n);
  function grid(w, h, fill) {
    return Array.from({ length: h }, () => Array(w).fill(fill));
  }
  function put(g, x, y, rows, name = "") {
    const w = rows[0].length;
    rows.forEach((r, j) => {
      if (r.length !== w) throw new Error(`bloco ${name} linha ${j} tem ${r.length} (esperado ${w}): ${r}`);
      for (let i = 0; i < r.length; i++) if (r[i] !== "?") g[y + j][x + i] = r[i];
    });
  }
  function fillRect(g, x0, y0, x1, y1, ch) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch;
  }
  function set(g, pts, ch) {
    for (const [x, y] of pts) g[y][x] = ch;
  }
  var done = (g) => g.map((r) => r.join(""));
  function buildPrologo() {
    const g = grid(40, 24, ",");
    fillRect(g, 0, 0, 39, 0, "f");
    put(g, 2, 2, [
      "#########",
      "#.......#",
      "#..x....#",
      "#.......#",
      "#....x..#",
      "#.......#",
      "#.......#",
      "#########"
    ], "oeste");
    put(g, 14, 2, [
      "#############",
      "#....#......#",
      "w....#......w",
      "#....#......#",
      "#U...#......#",
      "w....#......w",
      "#....#......#",
      "####w###w####"
    ], "lenda");
    put(g, 14, 10, ["a,a,,,C,,,a,a"], "alho");
    set(g, [[30, 2], [30, 5], [4, 22]], "Y");
    set(g, [[19, 1], [12, 10], [28, 10]], "Z");
    fillRect(g, 0, 11, 39, 11, ":");
    set(g, [[8, 11], [31, 11]], "l");
    set(g, [[17, 11], [24, 11]], "Z");
    fillRect(g, 0, 12, 39, 15, "=");
    for (let x = 0; x < 40; x++) if (x % 4 < 2) g[14][x] = "-";
    set(g, [[21, 12]], "Z");
    set(g, [[2, 13]], "P");
    set(g, [[3, 13]], "M");
    fillRect(g, 0, 16, 39, 16, ":");
    put(g, 2, 17, [
      "###########",
      "#xx.......#",
      "#.........#",
      "#....x....#",
      "#.........#",
      "###########"
    ], "ruina");
    put(g, 17, 20, ["ffffff"], "cerca");
    set(g, [[19, 18]], "Y");
    put(g, 26, 17, [
      "####D#######",
      "#....#A...B#",
      "#.SS.#....B#",
      "#....D.....#",
      "#.T..#.....#",
      "#....#E...x#",
      "############"
    ], "ruth");
    return done(g);
  }
  var DIA1 = [
    rep("f", 45),
    ",,,,Y" + rep(",", 35) + "Y,,,,",
    ",,,,####OO#########O#######OO#####OO#####,,,,",
    ",,,,#.B......AA#LL___K#AA...........B...#,,,,",
    ",,,,#.B..~~~~..#______#.............B...#,,,,",
    ",,,,O....~~~~..#______#.................O,,,,",
    ",,,,O....~P~~..#______#........z........O,,,,",
    ",,,,#..........#______#.................#,,,,",
    ",,,,#E.........#______#.x..............v#,,,,",
    ",,,,#E.........#______#................v#,,,,",
    ",,,,######D#######D###########D##########,,,,",
    ",,,,#" + rep(".", 35) + "D,,,,",
    ",,,,#" + rep("~", 35) + "#,,,,",
    ",,,,########D###############D############,,,,",
    ",,,,#A................E#KKKK___KF#AA___x#,,,,",
    ",,,,#..SSSS............#_________#_____x#,,,,",
    ",,,,O......~~~~~~......#_________#______O,,,,",
    ",,,,O...z..~~TT~~......D___TT____D______O,,,,",
    ",,,,#......~~~~~~......#___TT____#___H__#,,,,",
    ",,,,#..vvv.............#_________#______#,,,,",
    ",,,,#..................#_________#KK____#,,,,",
    ",,,,###OO#####D###OO#######OOO###########,,,,",
    rep(",", 14) + ":" + rep(",", 30),
    rep(",", 14) + ":" + rep(",", 15) + "Y" + rep(",", 14),
    rep(":", 45),
    "=====cc" + rep("=", 38),
    rep("=", 18) + "N" + rep("=", 26),
    rep("--==", 12).slice(0, 45),
    rep("=", 45),
    rep(":", 45)
  ];
  function buildDia2() {
    const g = grid(56, 36, ",");
    fillRect(g, 0, 0, 55, 0, "f");
    fillRect(g, 0, 35, 55, 35, "f");
    set(g, [[4, 1], [42, 1], [51, 1]], "Y");
    put(g, 2, 2, [
      "#####OO###OO####",
      "#AA...B.#KKKK_F#",
      "O.....B.#______#",
      "O..P....#_TT___O",
      "#E......#_TT__p#",
      "####D#######D###",
      "#......SSS.....D",
      "#......~~~~...z#",
      "O......~~~~....#",
      "#.vv..........E#",
      "###OO##D##OO####"
    ], "A");
    fillRect(g, 18, 8, 21, 9, "r");
    put(g, 22, 2, [
      "#####OO#####OO####",
      "#E.......A#A....B#",
      "#.........D.....B#",
      "#..SS.....#..z...O",
      "#..SS..~~~#......O",
      "#......~~~########",
      "D......~~~#_____x#",
      "#.........#_H___xO",
      "#T........D______#",
      "#T.......p#KK____#",
      "####OO#D####OO####"
    ], "C");
    for (let y = 3; y <= 12; y++) g[y][55] = "f";
    set(g, [[42, 3], [47, 5], [43, 8], [52, 8], [46, 11]], "Y");
    g[13][9] = ":";
    g[14][9] = ":";
    g[13][29] = ":";
    g[14][29] = ":";
    set(g, [[40, 13], [4, 14]], "Y");
    fillRect(g, 0, 15, 55, 15, ":");
    fillRect(g, 0, 16, 55, 20, "=");
    for (let x = 0; x < 56; x++) if (x % 4 < 2) g[18][x] = "-";
    set(g, [[30, 16], [31, 16], [6, 17], [7, 17], [40, 20], [41, 20]], "c");
    g[19][19] = "N";
    fillRect(g, 0, 21, 55, 21, ":");
    put(g, 10, 22, [
      "####OO#D###OO####OO#####",
      "#E..........A#FKKKK____#",
      "#............#_________#",
      "O..SSSS......D___TT____O",
      "O....~~~~....#___TT____O",
      "#....~~~~..vv#_________#",
      "####D#####D#######D#####",
      "#A.....B#__LL_#B......A#",
      "D......B#_____#B.......#",
      "#...z...#____p#....z...O",
      "#E......#K____#...vv...#",
      "##OO######OO######OO####"
    ], "B");
    g[30][6] = "H";
    set(g, [[8, 32], [3, 24]], "Y");
    set(g, [[38, 23], [45, 25], [50, 28], [40, 30], [52, 32]], "Y");
    return done(g);
  }
  function buildDia3() {
    const g = grid(60, 40, ",");
    fillRect(g, 0, 0, 59, 0, "f");
    fillRect(g, 28, 1, 32, 35, ";");
    fillRect(g, 0, 17, 59, 21, ";");
    fillRect(g, 29, 9, 31, 11, "r");
    fillRect(g, 29, 18, 31, 20, "r");
    g[19][30] = "H";
    fillRect(g, 8, 18, 11, 20, "r");
    fillRect(g, 46, 18, 49, 20, "r");
    set(g, [[30, 3], [30, 27], [20, 17], [55, 20], [3, 19]], "Y");
    put(g, 2, 2, [
      "####OO######O######OO#####",
      "#AA....B.#LL__#..A.....BB#",
      "#......B.#____#..........O",
      "O..~~~~..#___p#...z......O",
      "O..~~~~..#____#..........#",
      "#........#____#.x......vv#",
      "#E.......#K___#.x........#",
      "#####D#####D#######D######",
      "#...............#FK____KK#",
      "#.SSSS..........#________#",
      "#.....~~~~~.....D___TT___#",
      "#.....~~~~~..z..#___TT___D",
      "O.....~~~~~.....#________#",
      "#vv............A#g______K#",
      "###OO###D#####OO#####OO###"
    ], "NO");
    g[5][4] = "P";
    put(g, 33, 2, [
      "##############OO####OO###",
      "#xx......x#A......B....A#",
      "#x........#.......B.....#",
      "#.........#.....~~~~..z.O",
      "D..cc.....#.....~~~~....O",
      "#..cc.....#E............#",
      "#.........#E.......vv...#",
      "#......H..#######D#######",
      "#.........#KKKK_F.......#",
      "#xx.......#_____........#",
      "#.........D____TT.SSS...#",
      "#x....g...#____TT.......O",
      "#xx.......#.....p.......#",
      "#.........#A..........vv#",
      "####DD######D############"
    ], "NE");
    put(g, 2, 22, [
      "####D#######OO#######OO###",
      "#E..........A#KKKKK__F___#",
      "#............#___________#",
      "O..SSS.......#___TT______D",
      "O.....~~~~...D___TT______#",
      "#.....~~~~..z#_______g___#",
      "#vv..........#K__________#",
      "######D#############D#####",
      "#A...B.....#B.....A......#",
      "#....B.....#B............O",
      "O..z.......#.....z......p#",
      "#E.........#vv...........#",
      "###OO#######OO#####D######"
    ], "SO");
    put(g, 33, 22, [
      "#######D#########OO##OO##",
      "#E....A.......#A......B.#",
      "#.............#.......B.#",
      "O..SSS........D..z......O",
      "#.....~~~~~...#.........#",
      "#.....~~~~~...#.x.....vv#",
      "#vv...........#.x.......#",
      "#######D###########D#####",
      "#KKKKF________#LL_______#",
      "D_____________#_________#",
      "#____TT____g__#____p____O",
      "#____TT_______#K___z____#",
      "###OO######D###OO####OO##"
    ], "SE");
    set(g, [[10, 35], [48, 35]], "Y");
    g[35][23] = ":";
    g[35][44] = ":";
    fillRect(g, 0, 36, 59, 36, ":");
    fillRect(g, 0, 37, 59, 38, "=");
    fillRect(g, 0, 39, 59, 39, ":");
    set(g, [[12, 37], [13, 37], [44, 38], [45, 38]], "c");
    g[38][30] = "N";
    return done(g);
  }
  function buildDia4() {
    const g = grid(56, 36, ",");
    fillRect(g, 0, 0, 55, 0, "f");
    put(g, 19, 2, [
      "#######O##O#######",
      "#E....#_____#...E#",
      "#.....#__H__#....#",
      "#.....D_____D....#",
      "O.....###D###....O",
      "#................#",
      "#.RRRR....RRRR...#",
      "D................D",
      "#.RRRR....RRRR...#",
      "O................O",
      "#.RRRR....RRRR...#",
      "#................#",
      "#######DD#########"
    ], "igreja");
    for (let x = 39; x <= 53; x++) {
      g[3][x] = "f";
      g[13][x] = "f";
    }
    for (let y = 3; y <= 13; y++) {
      g[y][39] = "f";
      g[y][53] = "f";
    }
    g[8][39] = ",";
    g[9][39] = ",";
    for (let y = 5; y <= 11; y += 3) for (let x = 41; x <= 51; x += 3) g[y][x] = "G";
    set(g, [[46, 7], [50, 12]], "Y");
    put(g, 2, 4, [
      "####OO#####OO#",
      "#A...B#......O",
      "#....B#..z...#",
      "#.....D......#",
      "O..p..#..SS..#",
      "#E....#......D",
      "###D###......#",
      "#..........vv#",
      "O.TT.......g.#",
      "#.TT.........#",
      "###OO###D#####"
    ], "oeste");
    put(g, 38, 17, [
      "####OO####OO##",
      "#A....#..B...#",
      "O.....#..B...O",
      "#..z..D......#",
      "D.....#....p.#",
      "#E....###D####",
      "#............#",
      "O..SSS.....vvO",
      "#..........x.#",
      "#####D########"
    ], "leste");
    set(g, [[8, 18], [14, 22], [22, 19], [30, 23], [17, 27], [6, 26], [35, 17], [28, 28]], "Y");
    set(g, [[24, 21], [25, 21], [10, 29], [11, 29]], "c");
    fillRect(g, 2, 16, 12, 16, "f");
    g[25][19] = "g";
    g[19][33] = "g";
    g[22][4] = "g";
    g[29][36] = "g";
    g[13][22] = "P";
    fillRect(g, 0, 31, 55, 31, ":");
    fillRect(g, 0, 32, 55, 34, "=");
    fillRect(g, 0, 35, 55, 35, ":");
    for (let x = 0; x < 56; x++) if (x % 4 < 2) g[33][x] = "-";
    g[34][26] = "N";
    return done(g);
  }
  function buildEpilogo() {
    const g = grid(40, 26, ":");
    fillRect(g, 0, 0, 39, 0, ",");
    put(g, 13, 1, [
      "##############",
      "#.....#......#",
      "#.....#..x...#",
      "#.....D......#",
      "#xx...#......#",
      "#.....#......#",
      "#.....J......#",
      "#####XX#######"
    ], "prisao");
    fillRect(g, 0, 1, 12, 8, ",");
    fillRect(g, 27, 1, 39, 8, ",");
    set(g, [[4, 3], [9, 6], [32, 2], [36, 6]], "Y");
    set(g, [[11, 10], [28, 10], [6, 17], [33, 17], [14, 22], [25, 22]], "l");
    const crowd = [
      [16, 11],
      [18, 11],
      [22, 11],
      [24, 11],
      [15, 12],
      [17, 13],
      [23, 13],
      [25, 12],
      [13, 14],
      [19, 14],
      [21, 14],
      [27, 14],
      [11, 15],
      [15, 15],
      [24, 15],
      [29, 15],
      [9, 13],
      [31, 13],
      [12, 17],
      [17, 17],
      [22, 17],
      [28, 17],
      [8, 15],
      [32, 15],
      [14, 19],
      [26, 19],
      [20, 18]
    ];
    for (const [x, y] of crowd) g[y][x] = "Q";
    g[24][20] = "P";
    return done(g);
  }
  var LEVELS = {
    prologo: {
      id: "prologo",
      title: "PR\xD3LOGO",
      subtitle: "A \xFAltima noite",
      map: buildPrologo(),
      night: true,
      showClock: true,
      startHour: 4.75,
      endHour: 6.3,
      duration: 400,
      lucidity: true,
      lucidSeconds: 115,
      startPills: 0,
      noCurtains: true,
      noSleepersHud: true,
      winOn: "script",
      noReport: true,
      winText: "O sono veio.",
      objective: "Leve Tom\xE1s para casa antes do amanhecer.",
      cortmanLines: ["NEVILLE! SAIA DA\xCD!", "SAIA, NEVILLE!", "NEVILLE!!", "EU SEI QUE VOC\xCA EST\xC1 A\xCD!"],
      lights: [
        { x: 8.5, y: 11.2, r: 4.5, a: 0.85, glow: "rgba(255,190,110,0.32)" },
        { x: 31.5, y: 11.2, r: 4.5, a: 0.85, glow: "rgba(255,190,110,0.32)" },
        { x: 18.5, y: 10, r: 2.4, a: 0.7, glow: "rgba(255,160,70,0.3)", flicker: 1 },
        { x: 22.5, y: 10, r: 2.4, a: 0.7, glow: "rgba(255,160,70,0.3)", flicker: 1 },
        { x: 13.6, y: 4.5, r: 1.8, a: 0.6, glow: "rgba(255,160,70,0.25)", flicker: 1 },
        { x: 27.4, y: 7.5, r: 1.8, a: 0.6, glow: "rgba(255,160,70,0.25)", flicker: 1 }
      ],
      hintsAt: [{ hour: 4.76, text: "WASD / anal\xF3gico: andar. Tom\xE1s segue voc\xEA. O dia est\xE1 chegando." }],
      init(S) {
        const m = S.world.specials.M[0];
        const t = S.makeNpc(m, "tomas", { still: true, name: "Tom\xE1s" });
        t.spr = S.game.sprites.tomas;
        t.face = "right";
        S.tomas = t;
        S.npcs.push(t);
        S.flags.phase = "follow";
      },
      update(S, dt) {
        const P = S.player, W = S.world;
        const rec = W.specials.U[0];
        if (rec) sound.setRecord(clamp3(1 - Math.hypot(P.x - rec.x, P.y - rec.y) / 14, 0, 1) * 0.3);
        if (S.flags.phase === "follow") {
          const t = S.tomas;
          const dx = P.x - t.x, dy = P.y - t.y, d = Math.hypot(dx, dy);
          t.moving = false;
          if (d > 1.3) {
            const sp = Math.min(3.2, d * 1.6) * dt;
            t.x += dx / d * sp;
            t.y += dy / d * sp;
            t.moving = true;
            t.anim += sp * 2.5;
            t.dir = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up";
          }
          if (!S.flags.t1 && S.time > 1.5) {
            S.flags.t1 = 1;
            t.bubble = "Ruth... est\xE1 clareando.";
            t.bubbleT = 3;
            sound.voice(110, 0.3, 0, 4);
          }
          if (P.x > 9.5 || S.time > 16) {
            S.flags.phase = "carry";
            t.bubble = "N\xE3o aguento... o sono...";
            t.bubbleT = 2.5;
            sound.voice(100, 0.3, 0, 4);
            S.flags.collapseT = 1.2;
          }
        }
        if (S.flags.collapseT != null) {
          S.flags.collapseT -= dt;
          if (S.flags.collapseT <= 0) {
            S.flags.collapseT = null;
            const t = S.tomas;
            S.npcs = S.npcs.filter((n) => n !== t);
            const sl = new Sleeper(Math.floor(t.x), Math.floor(t.y), { name: "Tom\xE1s", bio: "meu marido" }, CHAR_PALS.tomas);
            sl.x = t.x;
            sl.y = t.y;
            S.sleepers.push(sl);
            sound.thud(0.4);
            S.hint(`Tom\xE1s caiu no sono do dia. [${S.input.label("interact")}] carreg\xE1-lo. Nossa casa fica \xE0 direita, depois da casa dele.`, 7);
          }
        }
        const tom = S.sleepers.find((s) => s.name === "Tom\xE1s");
        if (!S.flags.cort && P.x > 14 && P.x < 27) {
          S.flags.cort = 1;
          S.hint("Os mortos cercam a casa da Lenda toda noite. Eles n\xE3o nos atacam.", 6);
        }
        if (!S.flags.home && Math.hypot(P.x - 30.5, P.y - 17.5) < 3) {
          S.flags.home = 1;
          S.hint("Esconda Tom\xE1s debaixo da cama. Depois, esconda-se no guarda-roupa.", 8);
        }
        if (tom && tom.state === "hidden" && P.hidden && !S.won) S.win("script");
        if (tom && tom.state !== "hidden" && P.hidden && !S.flags.warnT) {
          S.flags.warnT = 1;
          S.hint("Tom\xE1s ainda est\xE1 exposto. Saia e esconda-o primeiro.", 5);
        }
        if (!P.hidden) S.flags.warnT = 0;
      }
    },
    dia1: {
      id: "dia1",
      title: "DIA 1",
      subtitle: "A casa azul",
      map: DIA1,
      startHour: 7,
      endHour: 13,
      duration: 210,
      arriveHour: 8,
      leaveHour: 12.4,
      search: 0.28,
      lucidity: false,
      bottles: false,
      winOn: "neville_gone",
      sleepers: [{ name: "Marta", bio: "professora de piano" }, { name: "Seu Elias", bio: "relojoeiro" }],
      objective: "Salve os adormecidos levando-os ao al\xE7ap\xE3o. N\xE3o seja vista.",
      hintsAt: [
        { hour: 7.02, text: "Hoje a col\xF4nia me deu uma dose forte: n\xE3o preciso de p\xEDlulas at\xE9 a noite." },
        { hour: 7.4, text: "Dois vizinhos dormem nesta casa. Leve-os ao al\xE7ap\xE3o da lavanderia (sudeste)." },
        { hour: 7.75, text: "Os feixes de sol das janelas se movem com as horas. Cortinas fechadas fazem sombra." }
      ]
    },
    dia2: {
      id: "dia2",
      title: "DIA 2",
      subtitle: "Tr\xEAs casas",
      map: buildDia2(),
      startHour: 6.4,
      endHour: 15,
      duration: 330,
      arriveHour: 7.7,
      leaveHour: 14.1,
      search: 0.38,
      lucidity: true,
      lucidSeconds: 100,
      startPills: 1,
      bottles: false,
      winOn: "neville_gone",
      houseOrder: [[20, 26], [9, 9], [28, 6]],
      siding: 1,
      palOffset: 3,
      sleepers: [
        { name: "Joana", bio: "costureira" },
        { name: "Beto", bio: "menino de recados" },
        { name: "Pedro", bio: "mec\xE2nico" },
        { name: "Dona L\xFAcia", bio: "av\xF3 de tr\xEAs" }
      ],
      objective: "Salve quem puder. A lucidez acaba: tome as p\xEDlulas.",
      hintsAt: [
        { hour: 6.42, text: "O sol ainda est\xE1 fraco. \xC9 agora ou nunca para atravessar a rua." },
        { hour: 6.8, text: "H\xE1 dois al\xE7ap\xF5es: um na casa C (norte, pela p\xE9rgola) e um bueiro a oeste da casa B (sul)." },
        { hour: 9.6, text: "Perto do meio-dia as sombras quase somem. De tarde, elas mudam de lado." }
      ]
    },
    dia3: {
      id: "dia3",
      title: "DIA 3",
      subtitle: "O quarteir\xE3o",
      map: buildDia3(),
      startHour: 7,
      endHour: 16,
      duration: 350,
      arriveHour: 7.6,
      leaveHour: 15.3,
      search: 0.45,
      lucidity: true,
      lucidSeconds: 100,
      startPills: 1,
      startBottles: 2,
      bottles: true,
      winOn: "neville_gone",
      houseOrder: [[40, 26], [10, 26], [10, 12], [50, 6]],
      siding: 2,
      palOffset: 6,
      sleepers: [
        { name: "Irm\xE3 Clara", bio: "freira" },
        { name: "Davi", bio: "estudante" },
        { name: "Rosa", bio: "florista" },
        { name: "Sr. Okada", bio: "jardineiro" },
        { name: "Lia", bio: "enfermeira" },
        { name: "Caio", bio: "carteiro" },
        { name: "Dona In\xEAs", bio: "cozinheira" },
        { name: "Ti\xE3o", bio: "pescador" }
      ],
      objective: "Garrafas fazem barulho: use-as para afast\xE1-lo dos nossos.",
      hintsAt: [
        { hour: 7.05, text: "Garrafas: [Q] ou clique para arremessar. O estilha\xE7o atrai a Lenda at\xE9 o barulho." },
        { hour: 7.4, text: "Al\xE7ap\xF5es: na garagem da casa nordeste e um bueiro sob a p\xE9rgola, no cruzamento dos becos." }
      ]
    },
    dia4: {
      id: "dia4",
      title: "DIA 4",
      subtitle: "A isca",
      map: buildDia4(),
      startHour: 16.3,
      endHour: 18.9,
      duration: 270,
      arriveHour: 16.32,
      leaveHour: 18.6,
      search: 0.5,
      lucidity: true,
      lucidSeconds: 110,
      startPills: 2,
      startBottles: 3,
      bottles: true,
      sunResist: 0.55,
      winOn: "script",
      houseOrder: [[27, 9], [8, 10], [44, 22]],
      siding: 3,
      palOffset: 9,
      chaseMul: 0.92,
      sleepers: [{ name: "Hugo", bio: "padeiro" }, { name: "Ana", bio: "bibliotec\xE1ria" }],
      objective: "Afaste a Lenda da igreja at\xE9 a evacua\xE7\xE3o terminar.",
      evac: { x: 27.5, y: 11, r: 11 },
      hintsAt: [
        { hour: 16.33, text: "Ele vai direto para a igreja. Seja vista, n\xE3o seja pega: fa\xE7a barulho, deixe-se ver e fuja. Mantenha-o longe!", dur: 8 },
        { hour: 16.6, text: "A nova f\xF3rmula me deixa aguentar um pouco mais de sol. E o sol est\xE1 indo embora." }
      ],
      init(S) {
        S.evac = 0;
        S.flags.phase = "lure";
      },
      update(S, dt) {
        const N = S.neville, W = S.world, cfg = S.cfg;
        if (!N || N.state === "gone") return;
        const dChurch = Math.hypot(N.x - cfg.evac.x, N.y - cfg.evac.y);
        S.evacNear = dChurch < cfg.evac.r;
        if (S.flags.phase === "lure") {
          if (!S.evacNear) S.evac = Math.min(1, S.evac + dt / 70);
          const inChurch = W.isIndoor(N.x, N.y) && W.houseAt(N.x, N.y) === W.houseAt(27, 9);
          if (inChurch) {
            S.flags.inT = (S.flags.inT || 0) + dt;
            if (S.flags.inT > 0.5 && !S.flags.inWarn) {
              S.flags.inWarn = 1;
              S.toast("Ele entrou na igreja! Fa\xE7a barulho l\xE1 fora para tir\xE1-lo de l\xE1!", "#e8a030", 3.5);
              sound.stinger();
            }
            if (S.flags.inT > 15 && !S.over) {
              S.player.dead = "fail";
              S.onPlayerDeath("fail");
            }
          } else {
            S.flags.inT = 0;
            S.flags.inWarn = 0;
          }
          if (S.evac >= 1) {
            S.flags.phase = "surrender";
            sound.saved();
            S.objective = "Deixe que ele te pegue.";
            S.hint("Todos sa\xEDram pelos t\xFAneis. Agora v\xE1 at\xE9 ele. Deixe que ele te pegue.", 9);
          }
        }
      },
      onCaught(S) {
        if (S.flags.phase === "surrender") {
          S.win("script");
          return true;
        }
        return false;
      },
      onGone(S) {
        if (S.flags.phase === "surrender") S.win("script");
        else if (!S.over) {
          S.player.dead = "gone";
          S.onPlayerDeath("gone");
        }
      },
      winText: "Ele me pegou.",
      hud(S, ctx) {
        const F = S.font;
        const x = 480 / 2 - 70, y = 6;
        ctx.fillStyle = "rgba(8,9,14,0.75)";
        ctx.fillRect(x - 4, y - 2, 148, 22);
        F.draw(ctx, S.flags.phase === "surrender" ? "Evacua\xE7\xE3o completa" : `Evacua\xE7\xE3o da igreja ${Math.floor(S.evac * 100)}%`, 480 / 2, y - 1, S.evacNear ? "#e8a030" : "#9ad0b0", { align: "center" });
        ctx.fillStyle = "#20202a";
        ctx.fillRect(x, y + 12, 140, 4);
        ctx.fillStyle = S.evacNear ? "#a06020" : "#5aa07a";
        ctx.fillRect(x, y + 12, Math.round(140 * S.evac), 4);
        if (S.flags.inT > 0 && S.flags.phase === "lure") F.draw(ctx, `ELE EST\xC1 NA IGREJA: ${Math.max(0, Math.ceil(15 - S.flags.inT))}s`, 480 / 2, y + 20, Math.sin(S.time * 8) > 0 ? "#ff5040" : "#e8a030", { align: "center", outline: "#0b0d14" });
        else if (S.evacNear && S.flags.phase === "lure" && Math.sin(S.time * 6) > 0) F.draw(ctx, "ELE EST\xC1 PERTO DA IGREJA", 480 / 2, y + 20, "#e8a030", { align: "center", outline: "#0b0d14" });
      }
    },
    epilogo: {
      id: "epilogo",
      title: "EP\xCDLOGO",
      subtitle: "A Lenda",
      map: buildEpilogo(),
      night: true,
      startHour: 21,
      endHour: 23,
      duration: 9999,
      freezeTime: true,
      noHud: true,
      winOn: "script",
      noReport: true,
      noCurtains: true,
      music: "story",
      crowdFace: "up",
      winText: " ",
      objective: "V\xE1 at\xE9 a janela da cela.",
      lights: [[11, 10], [28, 10], [6, 17], [33, 17], [14, 22], [25, 22]].map(([x, y]) => ({ x: x + 0.5, y: y + 0.2, r: 4.2, a: 0.85, glow: "rgba(255,170,80,0.35)", flicker: 1 })).concat([{ x: 19.5, y: 8.4, r: 2.2, a: 0.6, glow: "rgba(200,200,255,0.15)" }]),
      hintsAt: [{ hour: 21, text: "A col\xF4nia inteira veio v\xEA-lo. V\xE1 at\xE9 a janela da cela." }],
      init(S) {
        const W = S.world, G = S.game;
        const j = W.specials.J[0];
        const n = new Wanderer(S, j.x, j.y, CHAR_PALS.neville, { still: true, face: "down" });
        n.spr = G.sprites.neville;
        n.dir = "down";
        S.npcs.push(n);
        S.jailed = n;
        const saved = (G.progress.saved || []).filter((s) => s !== "Tom\xE1s");
        const crowd = S.npcs.filter((c) => c !== n);
        const lines = ["Ruth... voc\xEA me tirou de l\xE1.", "Eu dormia. Voc\xEA me carregou.", "Obrigado, Ruth.", "Eu ouvi o martelo. Depois, voc\xEA.", "Ele n\xE3o parece um monstro.", "Estou viva por sua causa."];
        saved.slice(0, crowd.length).forEach((name, i) => {
          const c = crowd[(i * 7 + 3) % crowd.length];
          c.name = name;
          c.line = lines[i % lines.length];
        });
        S.extraPrompt = (P) => {
          if (Math.hypot(P.x - 19.5, P.y - 9.6) < 1.8) return { k: "interact", t: "Olhar para ele", act: () => {
            S.win("script");
          } };
          return null;
        };
      },
      update(S, dt) {
        const P = S.player;
        for (const c of S.npcs) {
          if (!c.name || c === S.jailed) continue;
          const d = Math.hypot(c.x - P.x, c.y - P.y);
          if (d < 1.8 && !c.greeted) {
            c.greeted = 1;
            c.bubble = c.line;
            c.bubbleT = 3.5;
            c.dir = P.x < c.x ? "left" : "right";
            sound.voice(105 + Math.random() * 40, 0.3, 0, 4);
          }
        }
        if (Math.random() < dt * 0.6) sound.voice(90 + Math.random() * 60, 0.05, Math.random() * 2 - 1, 2);
        const j = S.jailed;
        if (j && Math.random() < dt * 0.3) j.dir = ["down", "left", "right", "down"][Math.floor(Math.random() * 4)];
      }
    }
  };

  // src/story.js
  var STORIES = {
    abertura: [
      { art: "city", lines: ["Calif\xF3rnia, fim dos anos 1970.", "Uma praga varreu o mundo. Quem n\xE3o morreu, mudou."] },
      { art: "city", lines: ["Os mortos que voltaram vagam sem mente.", "N\xF3s, os vivos infectados, ainda pensamos. Ainda amamos. Ainda lembramos."] },
      { art: "sun", lines: ["Mas o sol nos queima. O alho nos adoece.", "E quando o dia nasce, ca\xEDmos num sono do qual ningu\xE9m nos acorda."] },
      { art: "house", lines: ["\xC9 de dia que ele vem.", "Os nossos o chamam de muitos nomes. Eu o chamo de Lenda."] },
      { art: "house", lines: ["Meu nome \xE9 Ruth.", "Esta \xE9 a hist\xF3ria dele, contada por quem ele ca\xE7ava."] }
    ],
    apos_prologo: [
      { art: "door", lines: ["Acordei com o anoitecer. A porta da frente estava aberta.", "Havia alho pendurado no batente."] },
      { art: "bed", lines: ["Debaixo da cama, Tom\xE1s.", "Uma estaca de madeira no peito."] },
      { art: "house", lines: ["Do outro lado da rua, numa casa de janelas pregadas,", "um homem ouvia discos e bebia at\xE9 a noite passar."] },
      { art: "house", lines: ["Ele tinha um nome: Robert Neville.", "Para n\xF3s, ele era o monstro que caminha de dia."] }
    ],
    antes_dia1: [
      { art: "pills", lines: ["Meses depois.", "A col\xF4nia criou um rem\xE9dio que segura a doen\xE7a. Em p\xEDlulas."] },
      { art: "pills", lines: ["Com elas, alguns de n\xF3s conseguem ficar acordados de dia.", "Por pouco tempo. Sob a sombra. Com muito medo."] },
      { art: "city", lines: ["Eu me ofereci para ser vigia.", "Seguir a rotina da Lenda e tirar os nossos do caminho da estaca."] },
      { art: "city", lines: ["Os adormecidos n\xE3o acordam antes do anoitecer.", "\xC9 preciso carreg\xE1-los at\xE9 os t\xFAneis da col\xF4nia."] }
    ],
    interludio1: [
      { art: "house", lines: ["\xC0 noite, os mortos cercam a casa dele.", "Um deles grita o nome dele at\xE9 a voz sumir."] },
      { art: "house", lines: ["Ben Cortman. Era vizinho dele, antes de tudo.", "A Lenda o procura todos os dias. Nunca o encontra."] },
      { art: "city", lines: ["Para a Lenda, n\xE3o h\xE1 diferen\xE7a entre eles e n\xF3s.", "Um corpo dormindo \xE9 um corpo para a estaca."] },
      { art: "pills", lines: ["Amanh\xE3 vou a uma rua com tr\xEAs casas.", "As p\xEDlulas agora s\xE3o minhas. Sem elas, o sono me derruba onde eu estiver."] }
    ],
    interludio2: [
      { art: "lab", lines: ["Ele leva corpos para casa. Dizem que usa um microsc\xF3pio.", "Que procura, entre l\xE2minas de vidro, a explica\xE7\xE3o para n\xF3s."] },
      { art: "lab", lines: ["Encontrou um germe no nosso sangue.", "Aprendeu por que o sol nos fere e por que a estaca nos mata."] },
      { art: "dog", lines: ["Contam que ele tentou fazer amizade com um cachorro de rua.", "O bicho tremia e fugia dele."] },
      { art: "city", lines: ["Amanh\xE3 ele vai a um quarteir\xE3o inteiro. Temos muita gente l\xE1.", "Levo garrafas vazias. Barulho \xE9 a \xFAnica arma que temos."] }
    ],
    interludio3: [
      { art: "church", lines: ["A col\xF4nia decidiu: algu\xE9m precisa chegar perto dele.", "Saber o que ele sabe. Saber se ele vai parar."] },
      { art: "church", lines: ["Eu me ofereci de novo.", "Ele matou meu marido. Eu queria ver o rosto dele."] },
      { art: "sun", lines: ["Amanh\xE3 os nossos deixam a igreja pelos t\xFAneis.", "Enquanto isso, eu me deixo ver. Ele sempre segue o que v\xEA."] },
      { art: "sun", lines: ["Seja vista. N\xE3o seja pega.", "Mantenha a Lenda longe da igreja at\xE9 todos sa\xEDrem."] }
    ],
    captura: [
      { art: "sun", lines: ["Ele me alcan\xE7ou no campo, como planejado.", "Fingi ser como ele: humana, sozinha, assustada."] },
      { art: "house", lines: ["Vivi dias dentro da casa dele.", "Ele desconfiava de mim. Eu tamb\xE9m desconfiava de mim."] },
      { art: "letter", lines: ["Quando ele descobriu, eu fugi.", "Deixei uma carta sobre a mesa."] },
      { art: "letter", lines: ['"Fui mandada para vigiar voc\xEA. Meu marido foi um dos que voc\xEA matou.', 'Eu queria te odiar e n\xE3o consegui. Fuja. Eles vir\xE3o. \u2014 Ruth"'] },
      { art: "house", lines: ["Ele leu a carta.", "E n\xE3o fugiu."] }
    ],
    antes_epilogo: [
      { art: "trucks", lines: ["Viemos \xE0 noite, em caminh\xF5es.", "Acabamos com os mortos que cercavam a casa. N\xE3o foi bonito."] },
      { art: "trucks", lines: ["Ele resistiu. Foi ferido. Foi levado.", "Agora est\xE1 numa cela, e a col\xF4nia inteira quer v\xEA-lo."] }
    ]
  };
  function finalStory(game) {
    const saved = game.progress.saved.length, lost = game.progress.lost.length;
    return [
      { art: "cell", lines: ["Ele foi at\xE9 a janela da cela e viu nossos rostos.", "Centenas. Em sil\xEAncio."] },
      { art: "cell", lines: ["N\xF3s o olh\xE1vamos com o mesmo medo com que ele,", "um dia, olhou para n\xF3s."] },
      { art: "cell", lines: ["Ele entendeu. Para o mundo novo, ele era o pesadelo.", "A hist\xF3ria contada \xE0s crian\xE7as. O monstro que caminha de dia."] },
      { art: "sun", lines: ["A estaca. O martelo. O alho.", "Um dia, tudo isso vai ser s\xF3 supersti\xE7\xE3o."] },
      { art: "title", lines: [saved ? `Voc\xEA salvou ${saved} dos nossos.` + (lost ? ` ${lost} n\xE3o voltaram.` : " Ningu\xE9m ficou para tr\xE1s.") : "Ningu\xE9m foi salvo. Mas algu\xE9m lembrou.", ""], big: "ELE \xC9 A LENDA." }
    ];
  }
  var CAMPAIGN = [
    { story: "abertura" },
    { level: "prologo" },
    { story: "apos_prologo" },
    { story: "antes_dia1" },
    { level: "dia1" },
    { story: "interludio1" },
    { level: "dia2" },
    { story: "interludio2" },
    { level: "dia3" },
    { story: "interludio3" },
    { level: "dia4" },
    { story: "captura" },
    { story: "antes_epilogo" },
    { level: "epilogo" },
    { story: finalStory },
    { credits: true }
  ];
  var ART = {};
  function artCanvas(name, t) {
    const c = makeCanvas(240, 100), x = c.getContext("2d");
    const r = rng(name.length * 977);
    const px2 = (a, b, w, h, col) => {
      x.fillStyle = col;
      x.fillRect(a, b, w, h);
    };
    const sky = (top, bot) => {
      const g = x.createLinearGradient(0, 0, 0, 100);
      g.addColorStop(0, top);
      g.addColorStop(1, bot);
      x.fillStyle = g;
      x.fillRect(0, 0, 240, 100);
    };
    const stars = () => {
      for (let i = 0; i < 40; i++) {
        const a = r();
        px2(Math.floor(r() * 240), Math.floor(r() * 50), 1, 1, a < 0.2 ? "#c8d0e8" : "#5a6488");
      }
    };
    const moon = (mx, my) => {
      x.fillStyle = "#d8dce8";
      x.beginPath();
      x.arc(mx, my, 9, 0, 7);
      x.fill();
      x.fillStyle = "#b8bccc";
      px2(mx - 3, my - 2, 2, 2, "#b8bccc");
      px2(mx + 2, my + 3, 3, 2, "#b8bccc");
    };
    const houses = (base, col, lit) => {
      let hx = -5;
      while (hx < 245) {
        const w = 22 + Math.floor(r() * 18), h = 16 + Math.floor(r() * 14);
        px2(hx, base - h, w, h, col);
        x.fillStyle = col;
        x.beginPath();
        x.moveTo(hx - 2, base - h);
        x.lineTo(hx + w / 2, base - h - 9);
        x.lineTo(hx + w + 2, base - h);
        x.fill();
        if (lit && r() < 0.35) px2(hx + 5, base - h + 5, 4, 4, "#e8b860");
        hx += w + 4 + Math.floor(r() * 8);
      }
    };
    const figure = (fx, fy, col, h = 12) => {
      px2(fx - 1, fy - h, 3, 3, col);
      px2(fx - 2, fy - h + 3, 5, h - 6, col);
      px2(fx - 2, fy - 3, 2, 3, col);
      px2(fx + 1, fy - 3, 2, 3, col);
    };
    switch (name) {
      case "city":
        sky("#0a0d1c", "#1e2440");
        stars();
        moon(190, 22);
        houses(80, "#0e1018", false);
        px2(0, 80, 240, 20, "#0a0b10");
        px2(0, 86, 240, 1, "#2a2e3a");
        for (let i = 0; i < 240; i += 16) px2(i, 92, 8, 1, "#3a3a30");
        break;
      case "sun":
        sky("#f0c070", "#c06040");
        x.fillStyle = "#fff2c0";
        x.beginPath();
        x.arc(120, 70, 18, 0, 7);
        x.fill();
        houses(84, "#3a2018", false);
        px2(0, 84, 240, 16, "#2a160f");
        for (let i = 0; i < 12; i++) {
          x.strokeStyle = "rgba(255,240,190,0.25)";
          x.beginPath();
          x.moveTo(120, 70);
          const a = Math.PI + i / 11 * Math.PI;
          x.lineTo(120 + Math.cos(a) * 200, 70 + Math.sin(a) * 200);
          x.stroke();
        }
        break;
      case "house": {
        sky("#080a16", "#1a1e34");
        stars();
        moon(40, 20);
        px2(70, 40, 100, 45, "#14121a");
        x.fillStyle = "#14121a";
        x.beginPath();
        x.moveTo(62, 40);
        x.lineTo(120, 14);
        x.lineTo(178, 40);
        x.fill();
        for (const wx of [82, 140]) {
          px2(wx, 52, 18, 14, "#0a0a0e");
          for (let j = 0; j < 3; j++) px2(wx - 2, 53 + j * 5, 22, 2, "#4a3a26");
          const fl = 0.5 + 0.5 * Math.sin(t * 6 + wx);
          px2(wx + 3, 55, 12, 1, `rgba(232,184,96,${0.5 + fl * 0.4})`);
          px2(wx + 4, 60, 10, 1, `rgba(232,184,96,${0.4 + fl * 0.3})`);
        }
        px2(112, 62, 16, 23, "#0a0a0e");
        px2(116, 66, 8, 6, "#9aa4b0");
        for (let i = 0; i < 6; i++) px2(74 + i * 16, 41, 2, 4, "#d8d0b0");
        px2(0, 85, 240, 15, "#08080c");
        const fig = [[30, 90], [52, 92], [190, 91], [210, 89], [98, 95], [150, 96], [228, 93]];
        fig.forEach(([fx, fy], i) => figure(fx + Math.sin(t * 0.7 + i) * 2, fy, "#1e2228", 11 + i % 3));
        figure(120 + Math.sin(t) * 1.5, 97, "#262a30", 14);
        break;
      }
      case "door":
        sky("#0a0c16", "#14182a");
        px2(90, 10, 60, 90, "#2a2026");
        px2(98, 18, 44, 82, "#0a080c");
        px2(98, 18, 6, 82, "#4a3622");
        for (let i = 0; i < 5; i++) {
          px2(102 + i * 8, 12, 1, 6, "#5a6a3a");
          px2(100 + i * 8, 18, 5, 5, "#e0d8bc");
        }
        px2(0, 96, 240, 4, "#1a1418");
        break;
      case "bed":
        sky("#08060a", "#140c10");
        px2(50, 50, 140, 30, "#2a2030");
        px2(55, 45, 30, 12, "#5a5460");
        px2(50, 80, 140, 6, "#0a080c");
        px2(60, 86, 120, 14, "#000");
        px2(118, 70, 4, 22, "#6a4a2a");
        px2(118, 70, 2, 22, "#8a6a44");
        px2(100, 92, 40, 3, "#5a1418");
        break;
      case "pills":
        sky("#0e0a16", "#1e1428");
        px2(100, 30, 40, 55, "#d8d0c0");
        px2(100, 24, 40, 10, "#a02a32");
        px2(104, 40, 32, 30, "#e8e0d0");
        for (let i = 0; i < 6; i++) {
          const a = t * 0.5 + i;
          px2(120 + Math.cos(a) * 45, 60 + Math.sin(a) * 18, 4, 3, "#c8a8e8");
        }
        x.fillStyle = "rgba(200,160,255,0.15)";
        x.beginPath();
        x.arc(120, 55, 40, 0, 7);
        x.fill();
        break;
      case "lab":
        sky("#0c0a0a", "#1a1412");
        px2(40, 70, 160, 6, "#3a2a1c");
        px2(40, 76, 160, 24, "#140e0a");
        px2(110, 30, 8, 40, "#4a4a52");
        px2(100, 64, 30, 6, "#3a3a42");
        px2(106, 26, 16, 8, "#5a5a62");
        px2(118, 40, 14, 4, "#4a4a52");
        x.fillStyle = "rgba(255,220,150,0.25)";
        x.beginPath();
        x.moveTo(170, 10);
        x.lineTo(140, 70);
        x.lineTo(200, 70);
        x.fill();
        px2(165, 6, 12, 6, "#2a2a2a");
        for (let i = 0; i < 4; i++) px2(60 + i * 10, 66, 6, 4, "#7ab0c8");
        break;
      case "dog":
        sky("#c8a070", "#6a4830");
        houses(82, "#3a2a20", false);
        px2(0, 82, 240, 18, "#2a1e16");
        px2(140, 72, 16, 7, "#1a1410");
        px2(154, 68, 6, 6, "#1a1410");
        px2(141, 79, 2, 4, "#1a1410");
        px2(152, 79, 2, 4, "#1a1410");
        px2(137, 70, 4, 2, "#1a1410");
        figure(60, 84, "#0e0a08", 16);
        break;
      case "church":
        sky("#1a1428", "#3a2a40");
        stars();
        px2(90, 30, 60, 60, "#120e16");
        px2(112, 8, 16, 26, "#120e16");
        px2(118, 0, 4, 10, "#120e16");
        px2(114, 4, 12, 3, "#120e16");
        px2(112, 60, 16, 30, "#0a080c");
        x.fillStyle = "rgba(160,140,220,0.4)";
        x.beginPath();
        x.arc(120, 46, 6, 0, 7);
        x.fill();
        px2(0, 90, 240, 10, "#0a080c");
        for (let i = 0; i < 8; i++) px2(20 + i * 26, 84, 6, 8, "#2a2830");
        break;
      case "letter":
        sky("#16120e", "#0e0a08");
        px2(70, 15, 100, 80, "#d8ccb0");
        px2(70, 15, 100, 3, "#b8ac90");
        for (let i = 0; i < 9; i++) {
          const w = 60 + Math.floor(r() * 20);
          for (let k = 0; k < w; k += 3 + Math.floor(r() * 3)) px2(80 + k, 26 + i * 7, 2, 1, "#4a3a2a");
        }
        px2(140, 86, 20, 1, "#6a2a2a");
        break;
      case "trucks":
        sky("#06070c", "#10121c");
        stars();
        houses(78, "#0a0b10", true);
        px2(0, 78, 240, 22, "#08080a");
        for (const [tx, d] of [[30, 1], [130, 0.8]]) {
          px2(tx, 60, 50, 20, "#1a1c20");
          px2(tx + 50, 66, 18, 14, "#22242a");
          px2(tx + 6, 78, 10, 6, "#000");
          px2(tx + 50, 78, 10, 6, "#000");
          x.fillStyle = `rgba(255,240,180,${0.25 * d})`;
          x.beginPath();
          x.moveTo(tx + 68, 72);
          x.lineTo(tx + 140, 60);
          x.lineTo(tx + 140, 92);
          x.fill();
          px2(tx + 66, 70, 3, 4, "#fff0c0");
        }
        break;
      case "cell":
        sky("#0a0a12", "#141420");
        px2(60, 0, 120, 70, "#1e1e26");
        px2(90, 15, 60, 40, "#0c0c12");
        x.fillStyle = "#2a2a30";
        x.beginPath();
        x.arc(120, 38, 11, 0, 7);
        x.fill();
        px2(108, 48, 24, 10, "#2a2a30");
        px2(115, 36, 2, 2, "#6a8aaa");
        px2(123, 36, 2, 2, "#6a8aaa");
        for (let i = 0; i < 6; i++) px2(92 + i * 11, 15, 2, 40, "#7a7a84");
        for (let i = 0; i < 60; i++) {
          const hx = i * 37 % 240, hy = 74 + i % 4 * 7;
          x.fillStyle = i % 5 === 0 ? "#2a2430" : "#18141c";
          x.beginPath();
          x.arc(hx, hy, 6, 0, 7);
          x.fill();
          px2(hx - 7, hy + 4, 14, 20, x.fillStyle);
        }
        for (let i = 0; i < 20; i++) {
          const hx = (i * 53 + 11) % 240, hy = 74 + i % 4 * 7;
          px2(hx - 2, hy - 1, 1, 1, "#c23a42");
          px2(hx + 2, hy - 1, 1, 1, "#c23a42");
        }
        break;
      case "title":
        sky("#08060c", "#1a0e14");
        stars();
        moon(120, 40);
        houses(92, "#0a080c", false);
        break;
      default:
        sky("#000", "#111");
    }
    return c;
  }
  function drawArt(ctx, name, t, y = 10) {
    const animated = ["house", "pills"].includes(name);
    const key = name + (animated ? Math.floor(t * 10) : "");
    if (!ART[key]) {
      if (animated) {
        for (const k of Object.keys(ART)) if (k.startsWith(name) && k !== name) delete ART[k];
      }
      ART[key] = artCanvas(name, t);
    }
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(ART[key], 0, 0, 240, 100, 0, y, VW, 200);
  }
  var StoryScene = class {
    constructor(game, pages, done2) {
      this.game = game;
      this.pages = pages || [{ lines: ["..."] }];
      this.done = done2;
      this.i = 0;
      this.chars = 0;
      this.t = 0;
      this.fade = 0;
      this.out = 0;
      sound.playMusic("story");
      sound.setDrone(0);
      sound.setHeart(0);
      sound.setChase(0);
      sound.setSizzle(0);
      sound.setEngine(0);
      sound.setAmbient("night");
    }
    get full() {
      return this.pages[this.i].lines.join("\n");
    }
    update(dt) {
      const I = this.game.input;
      this.t += dt;
      this.fade = Math.min(1, this.fade + dt * 2);
      if (this.out) {
        this.out += dt;
        if (this.out > 0.6) this.done();
        return;
      }
      const before = Math.floor(this.chars);
      this.chars += dt * 38;
      if (Math.floor(this.chars) > before && Math.floor(this.chars) < this.full.length && this.full[Math.floor(this.chars)] !== " ") sound.type();
      if (I.pressed("skip") || I.pressed("back")) {
        this.out = 1e-3;
        sound.ui("back");
        return;
      }
      if (I.pressed("confirm") || I.pressed("interact") || I.mouse.pressed) {
        if (this.chars < this.full.length) this.chars = this.full.length;
        else if (this.i < this.pages.length - 1) {
          this.i++;
          this.chars = 0;
          this.fade = 0;
          sound.ui("move");
        } else {
          this.out = 1e-3;
          sound.ui("select");
        }
      }
    }
    draw(ctx) {
      const F = this.game.font, p = this.pages[this.i];
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, VW, VH);
      ctx.globalAlpha = this.fade * (this.out ? 1 - this.out / 0.6 : 1);
      if (p.art) drawArt(ctx, p.art, this.t, 6);
      const g = ctx.createLinearGradient(0, 150, 0, 210);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 150, VW, 60);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 206, VW, VH - 206);
      let shown = Math.floor(this.chars), y = 212;
      for (const line of p.lines) {
        const s = line.slice(0, Math.max(0, shown));
        F.draw(ctx, s, VW / 2, y, "#e8e0d0", { align: "center" });
        shown -= line.length + 1;
        y += 14;
      }
      if (p.big && this.chars >= this.full.length) F.draw(ctx, p.big, VW / 2, 92, "#e8d8c0", { align: "center", scale: 3, outline: "#000" });
      ctx.globalAlpha = 1;
      F.draw(ctx, `${this.i + 1}/${this.pages.length}`, 8, VH - 12, "#4a4640");
      if (this.chars >= this.full.length && Math.sin(this.t * 5) > -0.3) F.draw(ctx, `[${this.game.input.label("confirm")}] continuar   [${this.game.input.label("skip")}] pular`, VW - 8, VH - 12, "#7d776e", { align: "right" });
    }
  };
  var TitleScene = class {
    constructor(game) {
      this.game = game;
      this.t = 0;
      this.sel = 0;
      this.flash = 0;
      this.buildItems();
    }
    buildItems() {
      const g = this.game;
      this.items = [];
      if (g.progress.step > 0) this.items.push({ t: "Continuar", f: () => g.continueGame() });
      this.items.push({ t: "Novo jogo", f: () => g.newGame() });
      this.items.push({ t: "Cap\xEDtulos", f: () => {
        g.scene = new ChaptersScene(g);
      } });
      this.items.push({ t: () => "Dificuldade: " + (g.settings.difficulty === "historia" ? "Hist\xF3ria" : "Normal"), f: () => {
        g.settings.difficulty = g.settings.difficulty === "historia" ? "normal" : "historia";
        g.save();
      } });
      this.items.push({ t: "Controles", f: () => {
        g.scene = new ControlsScene(g);
      } });
      this.items.push({ t: "Cr\xE9ditos", f: () => {
        g.scene = new CreditsScene(g);
      } });
      if (/Electron/i.test(navigator.userAgent)) this.items.push({ t: "Sair", f: () => window.close() });
    }
    update(dt) {
      const I = this.game.input;
      this.t += dt;
      const d = I.menuDelta();
      if (d) {
        this.sel = (this.sel + d + this.items.length) % this.items.length;
        sound.ui("move");
      }
      if (I.mouse.moved || I.mouse.pressed) {
        this.items.forEach((it, i) => {
          const y = 162 + i * 13;
          if (I.mouse.y >= y - 1 && I.mouse.y < y + 12 && Math.abs(I.mouse.x - VW / 2) < 90) {
            if (this.sel !== i && I.mouse.moved) {
              this.sel = i;
              sound.ui("move");
            }
            if (I.mouse.pressed) this._go(i);
          }
        });
      }
      if (I.pressed("confirm") || I.pressed("interact")) this._go(this.sel);
      if (I.pressed("mute")) sound.toggleMute();
    }
    _go(i) {
      sound.init();
      sound.ui("select");
      this.items[i].f();
      this.buildItems();
      if (this.sel >= this.items.length) this.sel = 0;
    }
    draw(ctx) {
      const F = this.game.font;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, VW, VH);
      drawArt(ctx, "house", this.t, -10);
      const g = ctx.createLinearGradient(0, 110, 0, 190);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,0.95)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 110, VW, 80);
      ctx.fillStyle = "rgba(0,0,0,0.95)";
      ctx.fillRect(0, 190, VW, 80);
      const wob = Math.sin(this.t * 0.8) * 1;
      F.draw(ctx, "ELE \xC9 A LENDA", VW / 2, 98 + wob, "#e8dcc8", { align: "center", scale: 4, outline: "#2a0808" });
      F.draw(ctx, 'uma releitura de "Eu Sou a Lenda", de Richard Matheson', VW / 2, 148, "#9a8a80", { align: "center" });
      this.items.forEach((it, i) => {
        const sel = i === this.sel;
        const t = typeof it.t === "function" ? it.t() : it.t;
        F.draw(ctx, (sel ? "> " : "") + t + (sel ? " <" : ""), VW / 2, 162 + i * 13, sel ? "#f0d890" : "#7d776e", { align: "center" });
      });
      F.draw(ctx, "Game design: Caio Queiroz", 6, VH - 12, "#4a4640");
      F.draw(ctx, "M: som", VW - 6, VH - 12, "#4a4640", { align: "right" });
      if (!this.game.started && Math.sin(this.t * 3) > 0) F.draw(ctx, "clique ou pressione uma tecla para ativar o som", VW / 2, VH - 24, "#5a5650", { align: "center" });
      if (this.game.input.keys.size || this.game.input.mouse.down) this.game.started = true;
    }
  };
  var ChaptersScene = class {
    constructor(game) {
      this.game = game;
      this.t = 0;
      this.sel = 0;
      this.items = [];
      CAMPAIGN.forEach((s, i) => {
        if (s.level && LEVELS[s.level]) this.items.push({ i, cfg: LEVELS[s.level] });
      });
    }
    update(dt) {
      const I = this.game.input;
      this.t += dt;
      const d = I.menuDelta();
      if (d) {
        this.sel = (this.sel + d + this.items.length + 1) % (this.items.length + 1);
        sound.ui("move");
      }
      if (I.pressed("back")) {
        sound.ui("back");
        this.game.toTitle();
        return;
      }
      if (I.pressed("confirm") || I.pressed("interact")) {
        if (this.sel === this.items.length) {
          sound.ui("back");
          this.game.toTitle();
          return;
        }
        const it = this.items[this.sel];
        sound.ui("select");
        this.game.runStep(it.i);
      }
    }
    draw(ctx) {
      const F = this.game.font;
      ctx.fillStyle = "#07070b";
      ctx.fillRect(0, 0, VW, VH);
      F.draw(ctx, "CAP\xCDTULOS", VW / 2, 24, "#e8d8a0", { align: "center", scale: 2 });
      this.items.forEach((it, k) => {
        const open = true;
        const sel2 = k === this.sel;
        const label = open ? `${it.cfg.title} \u2014 ${it.cfg.subtitle}` : `${it.cfg.title} \u2014 bloqueado`;
        F.draw(ctx, (sel2 ? "> " : "  ") + label, 120, 64 + k * 16, open ? sel2 ? "#f0d890" : "#b9b0a0" : "#4a4640");
      });
      const sel = this.sel === this.items.length;
      F.draw(ctx, (sel ? "> " : "  ") + "Voltar", 120, 64 + this.items.length * 16 + 8, sel ? "#f0d890" : "#7d776e");
    }
  };
  var ControlsScene = class {
    constructor(game) {
      this.game = game;
    }
    update() {
      const I = this.game.input;
      if (I.pressed("back") || I.pressed("confirm") || I.pressed("interact") || I.mouse.pressed) {
        sound.ui("back");
        this.game.toTitle();
      }
    }
    draw(ctx) {
      const F = this.game.font;
      ctx.fillStyle = "#07070b";
      ctx.fillRect(0, 0, VW, VH);
      F.draw(ctx, "CONTROLES", VW / 2, 20, "#e8d8a0", { align: "center", scale: 2 });
      F.draw(ctx, "TECLADO E MOUSE", 40, 52, "#8a8070");
      const kb = [["WASD / setas", "mover (andar \xE9 silencioso)"], ["Shift (segurar)", "correr \u2014 r\xE1pido, mas faz barulho"], ["E / Espa\xE7o", "interagir: esconder, carregar, cortina"], ["Q / clique esq.", "arremessar garrafa (mira no mouse)"], ["R", "tomar p\xEDlula (recupera a lucidez)"], ["Esc / P", "pausa"], ["M", "liga/desliga o som"], ["F", "tela cheia"]];
      kb.forEach(([k, v], i) => {
        F.draw(ctx, k, 40, 64 + i * 11, "#e8b84a");
        F.draw(ctx, v, 152, 64 + i * 11, "#b9b0a0");
      });
      F.draw(ctx, "CONTROLE (Xbox / PlayStation)", 40, 158, "#8a8070");
      const pad = [["Anal\xF3gico esquerdo", "mover"], ["RT/RB (R2/R1)", "correr"], ["A (X no PS)", "interagir"], ["X (Quadrado)", "arremessar \u2014 mira no anal\xF3gico direito"], ["Y (Tri\xE2ngulo)", "tomar p\xEDlula"], ["Start / Options", "pausa"]];
      pad.forEach(([k, v], i) => {
        F.draw(ctx, k, 40, 172 + i * 11, "#e8b84a");
        F.draw(ctx, v, 152, 172 + i * 11, "#b9b0a0");
      });
      F.draw(ctx, "[Enter] voltar", VW - 10, VH - 12, "#5a5650", { align: "right" });
    }
  };
  var ReportScene = class {
    constructor(game, play, next) {
      this.game = game;
      this.play = play;
      this.next = next;
      this.t = 0;
      sound.playMusic("story");
    }
    update(dt) {
      this.t += dt;
      const I = this.game.input;
      if (this.t > 0.8 && (I.pressed("confirm") || I.pressed("interact") || I.mouse.pressed)) {
        sound.ui("select");
        this.next();
      }
    }
    draw(ctx) {
      const F = this.game.font, s = this.play.stats, cfg = this.play.cfg;
      ctx.fillStyle = "#07060a";
      ctx.fillRect(0, 0, VW, VH);
      drawArt(ctx, cfg.night ? "city" : "sun", this.t, -60);
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillRect(0, 0, VW, VH);
      F.draw(ctx, `FIM DO ${cfg.title}`, VW / 2, 18, "#e8d8a0", { align: "center", scale: 2 });
      F.draw(ctx, cfg.subtitle, VW / 2, 42, "#8a8070", { align: "center" });
      let y = 66;
      if (this.play.sleepers.length) {
        F.draw(ctx, "SALVOS", 70, y, "#9ad0b0");
        F.draw(ctx, "PERDIDOS", 270, y, "#e07070");
        const saved = this.play.sleepers.filter((x) => x.state === "saved");
        const lost = this.play.sleepers.filter((x) => x.state === "staked");
        const alive = this.play.sleepers.filter((x) => x.state !== "saved" && x.state !== "staked");
        saved.forEach((x, i) => F.draw(ctx, `${x.name} \u2014 ${x.bio}`, 70, y + 14 + i * 11, "#c8e0d0"));
        lost.forEach((x, i) => F.draw(ctx, `${x.name} \u2014 ${x.bio}`, 270, y + 14 + i * 11, "#d8a0a0"));
        if (!saved.length) F.draw(ctx, "ningu\xE9m", 70, y + 14, "#5a5650");
        if (!lost.length) F.draw(ctx, "ningu\xE9m", 270, y + 14, "#5a5650");
        if (alive.length) F.draw(ctx, `Sobreviveram escondidos: ${alive.map((a) => a.name).join(", ")}`, VW / 2, y + 70, "#b9b0a0", { align: "center" });
        y += 92;
      }
      const lines = [
        `Tempo sob o olhar da Lenda: ${s.seenTime.toFixed(1)}s`,
        `Persegui\xE7\xF5es: ${s.chases}   \u2022   Vezes que ele ouviu voc\xEA: ${s.heard}`,
        `Esconderijos usados: ${s.hides}   \u2022   P\xEDlulas: ${s.pills}   \u2022   Garrafas: ${s.throws}`
      ];
      lines.forEach((l, i) => F.draw(ctx, l, VW / 2, y + i * 12, "#a8a090", { align: "center" }));
      let rank = "SOMBRA";
      if (s.seenTime > 6 || s.chases > 1) rank = "VULTO";
      if (s.chases > 3) rank = "PRESA";
      if (s.seenTime < 1 && !s.chases) rank = "FANTASMA";
      if (this.play.sleepers.length || s.seenTime) F.draw(ctx, `Avalia\xE7\xE3o de furtividade: ${rank}`, VW / 2, y + 44, "#e8b84a", { align: "center" });
      if (this.t > 0.8 && Math.sin(this.t * 4) > -0.4) F.draw(ctx, `[${this.game.input.label("confirm")}] continuar`, VW / 2, VH - 16, "#7d776e", { align: "center" });
    }
  };
  var CreditsScene = class {
    constructor(game) {
      this.game = game;
      this.t = 0;
      sound.playMusic("credits");
      sound.setDrone(0);
    }
    update(dt) {
      this.t += dt;
      const I = this.game.input;
      if (this.t > 1.5 && (I.pressed("confirm") || I.pressed("back") || I.pressed("interact") || I.mouse.pressed)) {
        sound.ui("back");
        this.game.toTitle();
      }
    }
    draw(ctx) {
      const F = this.game.font;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, VW, VH);
      drawArt(ctx, "title", this.t, -40);
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, VW, VH);
      const lines = [
        ["ELE \xC9 A LENDA", "#e8dcc8", 2],
        ["", "", 1],
        ["Game design", "#8a8070", 1],
        ["Caio Jorge da Cunha Queiroz", "#e8e0d0", 1],
        ["", "", 1],
        ["Baseado no romance", "#8a8070", 1],
        ['"Eu Sou a Lenda" (I Am Legend, 1954), de Richard Matheson', "#e8e0d0", 1],
        ["", "", 1],
        ["Programa\xE7\xE3o, pixel art, fonte e sons", "#8a8070", 1],
        ["criados em c\xF3digo para este projeto (HTML5 Canvas + WebAudio)", "#e8e0d0", 1],
        ["prot\xF3tipo desenvolvido com aux\xEDlio de IA (Claude, da Anthropic)", "#b9b0a0", 1],
        ["", "", 1],
        ["Nenhum asset de terceiros foi usado.", "#b9b0a0", 1],
        ["", "", 1],
        ["Disciplina de Game Design \u2014 8\xBA per\xEDodo \u2014 EST/UEA", "#8a8070", 1],
        ["", "", 1],
        ["Obrigado por jogar.", "#e8b84a", 1]
      ];
      let y = VH - this.t * 18;
      if (y < 20) y = 20;
      for (const [t, c, s] of lines) {
        if (t) F.draw(ctx, t, VW / 2, y, c, { align: "center", scale: s });
        y += s === 2 ? 26 : 12;
      }
    }
  };

  // src/main.js
  var store = {
    get(k, d) {
      try {
        const v = localStorage.getItem("lenda_" + k);
        return v ? JSON.parse(v) : d;
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem("lenda_" + k, JSON.stringify(v));
      } catch (e) {
      }
    }
  };
  var Game = class {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
      this.font = new PixelFont();
      this.input = new Input(canvas);
      this.renderer = new Renderer(this.ctx, this.font);
      this.sprites = {
        ruth: makeCharacter(CHAR_PALS.ruth, "long coat"),
        neville: makeCharacter(CHAR_PALS.neville, "beard"),
        tomas: makeCharacter(CHAR_PALS.tomas, "")
      };
      this.spriteCache = {};
      this.settings = store.get("settings", { difficulty: "normal" });
      this.progress = store.get("progress", { step: 0, unlocked: 0, saved: [], lost: [] });
      this.scene = null;
      this.params = new URLSearchParams(location.search);
      this.last = performance.now();
      this.acc = 0;
      this.started = false;
    }
    save() {
      store.set("progress", this.progress);
      store.set("settings", this.settings);
    }
    // ---------------------------------------------------------- fluxo
    start() {
      const lv = this.params.get("level");
      if (lv && LEVELS[lv]) {
        const opts = {};
        if (this.params.get("pos")) opts.debugPos = this.params.get("pos").split(",").map(Number);
        this.campaignIndex = CAMPAIGN.findIndex((s) => s.level === lv);
        this.playLevel(lv, opts);
        const h = this.params.get("hour");
        if (h && this.scene.secPerHour) {
          this.scene.elapsed = (Number(h) - this.scene.cfg.startHour) * this.scene.secPerHour;
          this.scene.introT = 0;
        }
      } else if (this.params.get("story")) {
        this.scene = new StoryScene(this, STORIES[this.params.get("story")], () => this.toTitle());
      } else this.toTitle();
    }
    toTitle() {
      this.scene = new TitleScene(this);
      sound.setDrone(0);
      sound.setHeart(0);
      sound.setChase(0);
      sound.setSizzle(0);
      sound.setEngine(0);
      sound.setRecord(0);
      sound.setAmbient("night");
      sound.playMusic("title");
    }
    newGame() {
      this.progress = { step: 0, unlocked: Math.max(this.progress.unlocked || 0, 0), saved: [], lost: [] };
      this.save();
      this.runStep(0);
    }
    continueGame() {
      this.runStep(this.progress.step || 0);
    }
    runStep(i) {
      this.campaignIndex = i;
      this.progress.step = i;
      this.progress.unlocked = Math.max(this.progress.unlocked || 0, i);
      this.save();
      const st = CAMPAIGN[i];
      if (!st) {
        this.scene = new CreditsScene(this);
        return;
      }
      if (st.level && !LEVELS[st.level]) {
        this.runStep(i + 1);
        return;
      }
      if (st.story) this.scene = new StoryScene(this, typeof st.story === "function" ? st.story(this) : STORIES[st.story], () => this.runStep(i + 1));
      else if (st.level) this.playLevel(st.level);
      else if (st.credits) this.scene = new CreditsScene(this);
    }
    playLevel(id, opts = {}) {
      const base = LEVELS[id];
      const cfg = { ...base, hintsAt: (base.hintsAt || []).map((h) => ({ ...h })) };
      this.currentLevel = id;
      this.currentOpts = opts;
      sound.setRecord(0);
      sound.setEngine(0);
      this.scene = new PlayScene(this, cfg, opts);
    }
    restartLevel() {
      this.playLevel(this.currentLevel, this.currentOpts);
    }
    levelComplete(play) {
      const st = play.stats;
      for (const n of st.saved) if (!this.progress.saved.includes(n)) this.progress.saved.push(n);
      for (const n of st.lost) if (!this.progress.lost.includes(n)) this.progress.lost.push(n);
      this.save();
      const next = () => {
        if (this.campaignIndex >= 0 && this.campaignIndex != null) this.runStep(this.campaignIndex + 1);
        else this.toTitle();
      };
      if (play.cfg.noReport) next();
      else this.scene = new ReportScene(this, play, next);
    }
    // ---------------------------------------------------------- utilidades de UI
    drawControls(ctx, y) {
      const F = this.font;
      const pad = this.input.device === "pad";
      const rows = pad ? [
        ["Anal\xF3gico esq.", "mover"],
        ["RT / RB", "correr (barulho)"],
        ["A", "interagir / esconder"],
        ["X", "arremessar garrafa"],
        ["Y", "tomar p\xEDlula"],
        ["Start", "pausa"]
      ] : [
        ["WASD / setas", "mover"],
        ["Shift", "correr (barulho)"],
        ["E / Espa\xE7o", "interagir / esconder"],
        ["Q / clique", "arremessar (mira no mouse)"],
        ["R", "tomar p\xEDlula"],
        ["Esc", "pausa  \u2022  M: som"]
      ];
      rows.forEach(([k, v], i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = col ? VW / 2 + 20 : 40;
        F.draw(ctx, k, x, y + row * 12, "#e8b84a");
        F.draw(ctx, v, x + 78, y + row * 12, "#b9b0a0");
      });
    }
    // ---------------------------------------------------------- laço
    frame(now) {
      const dtReal = Math.min(0.1, (now - this.last) / 1e3);
      this.last = now;
      this.input.poll();
      if (this.input.mouse.pressed && this.input.mouse.down && this.scene && this.scene.mouseThrow !== false) {
      }
      if (this.scene instanceof PlayScene && this.input.mouse.pressed && !this.scene.paused && !this.scene.over) this.input.pressedKeys.add("KeyQ");
      this.acc += dtReal;
      const step = 1 / 60;
      let n = 0;
      if (this.freeze) this.acc = 0;
      while (this.acc >= step && n < 4) {
        this.scene.update(step);
        this.input.endFrame();
        this.acc -= step;
        n++;
      }
      if (n === 4) this.acc = 0;
      sound.update();
      this.scene.draw(this.ctx);
      requestAnimationFrame((t) => this.frame(t));
    }
  };
  function boot() {
    const canvas = document.getElementById("game");
    canvas.width = VW;
    canvas.height = VH;
    const fit = () => {
      const wrap = canvas.parentElement;
      const ww = wrap.clientWidth || window.innerWidth, wh = wrap.clientHeight || window.innerHeight;
      let s = Math.min(ww / VW, wh / VH);
      canvas.style.width = Math.floor(VW * s) + "px";
      canvas.style.height = Math.floor(VH * s) + "px";
    };
    window.addEventListener("resize", fit);
    fit();
    const game = new Game(canvas);
    window.__game = game;
    window.__sound = sound;
    const unlock = () => {
      sound.init();
    };
    window.addEventListener("keydown", unlock);
    window.addEventListener("mousedown", unlock);
    window.addEventListener("touchstart", unlock);
    window.addEventListener("gamepadconnected", unlock);
    window.addEventListener("blur", () => {
      const sc = game.scene;
      if (sc instanceof PlayScene && !sc.over && !sc.won) sc.paused = true;
    });
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyF") {
        const el = document.documentElement;
        try {
          if (!document.fullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
          else document.exitFullscreen();
        } catch (err) {
        }
      }
    });
    if (/Electron/i.test(navigator.userAgent)) {
      sound.init();
      game.started = true;
    }
    game.start();
    requestAnimationFrame((t) => {
      game.last = t;
      game.frame(t);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
