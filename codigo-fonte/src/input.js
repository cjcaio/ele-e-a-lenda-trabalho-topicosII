// Entrada unificada: teclado, mouse e controle (Gamepad API).

const BIND = {
  up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
  run: ['ShiftLeft', 'ShiftRight'],
  interact: ['KeyE', 'Space'],
  throw: ['KeyQ'],
  pill: ['KeyR'],
  pause: ['Escape', 'KeyP'],
  confirm: ['Enter', 'Space', 'KeyE'],
  back: ['Escape', 'Backspace'],
  mute: ['KeyM'],
  skip: ['Tab'],
};
const PAD = {
  interact: [0], confirm: [0], back: [1], throw: [2], pill: [3], run: [4, 5, 6, 7], pause: [9], skip: [8],
  up: [12], down: [13], left: [14], right: [15],
};

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressedKeys = new Set();
    this.padDown = new Set(); this.padPrev = new Set();
    this.mouse = { x: 0, y: 0, down: false, pressed: false, moved: false, active: false };
    this.device = 'kb';
    this.stick = { x: 0, y: 0 }; this.rstick = { x: 0, y: 0 };
    this.scale = 1; this.offX = 0; this.offY = 0;
    window.addEventListener('keydown', e => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressedKeys.add(e.code);
      this.keys.add(e.code); this.device = 'kb';
    });
    window.addEventListener('keyup', e => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); });
    canvas.addEventListener('mousemove', e => { this._mouse(e); this.mouse.moved = true; this.mouse.active = true; });
    canvas.addEventListener('mousedown', e => { this._mouse(e); if (e.button === 0) { this.mouse.down = true; this.mouse.pressed = true; } this.device = 'kb'; this.mouse.active = true; });
    window.addEventListener('mouseup', e => { if (e.button === 0) this.mouse.down = false; });
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    // toque: só para avançar telas
    canvas.addEventListener('touchstart', e => { this.mouse.pressed = true; this.touch = true; }, { passive: true });
  }
  _mouse(e) {
    const r = this.canvas.getBoundingClientRect();
    this.mouse.x = (e.clientX - r.left) / (r.width / this.canvas.width);
    this.mouse.y = (e.clientY - r.top) / (r.height / this.canvas.height);
  }
  poll() {
    this.padPrev = this.padDown; this.padDown = new Set();
    this.stick.x = 0; this.stick.y = 0; this.rstick.x = 0; this.rstick.y = 0;
    let pads = [];
    if (!this.noPads) { try { pads = navigator.getGamepads ? (navigator.getGamepads() || []) : []; } catch (e) { this.noPads = true; pads = []; } }
    for (const p of pads) {
      if (!p) continue;
      p.buttons.forEach((b, i) => { if (b && (b.pressed || b.value > 0.5)) this.padDown.add(i); });
      const dz = (v) => Math.abs(v) < 0.22 ? 0 : v;
      const lx = dz(p.axes[0] || 0), ly = dz(p.axes[1] || 0);
      const rx = dz(p.axes[2] || 0), ry = dz(p.axes[3] || 0);
      if (lx || ly) { this.stick.x = lx; this.stick.y = ly; }
      if (rx || ry) { this.rstick.x = rx; this.rstick.y = ry; }
      if (this.padDown.size || lx || ly || rx || ry) this.device = 'pad';
      break;
    }
  }
  endFrame() { this.pressedKeys.clear(); this.mouse.pressed = false; this.mouse.moved = false; }
  down(a) {
    if (BIND[a] && BIND[a].some(k => this.keys.has(k))) return true;
    if (PAD[a] && PAD[a].some(b => this.padDown.has(b))) return true;
    return false;
  }
  pressed(a) {
    if (BIND[a] && BIND[a].some(k => this.pressedKeys.has(k))) return true;
    if (PAD[a] && PAD[a].some(b => this.padDown.has(b) && !this.padPrev.has(b))) return true;
    return false;
  }
  // movimento analógico normalizado
  move() {
    let x = 0, y = 0;
    if (this.down('left')) x -= 1; if (this.down('right')) x += 1;
    if (this.down('up')) y -= 1; if (this.down('down')) y += 1;
    if (this.stick.x || this.stick.y) { x = this.stick.x; y = this.stick.y; }
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return { x, y };
  }
  // navegação de menu com repetição simples
  menuDelta() {
    let d = 0;
    if (this.pressed('up')) d = -1;
    if (this.pressed('down')) d = 1;
    const sy = this.stick.y;
    if (Math.abs(sy) > 0.6) {
      if (!this._stickLatch) { d = sy > 0 ? 1 : -1; this._stickLatch = true; }
    } else this._stickLatch = false;
    return d;
  }
  label(action) {
    const pad = this.device === 'pad';
    const L = {
      interact: pad ? 'A' : 'E', throw: pad ? 'X' : 'Q', pill: pad ? 'Y' : 'R', run: pad ? 'RT' : 'Shift',
      pause: pad ? 'Start' : 'Esc', confirm: pad ? 'A' : 'Enter', back: pad ? 'B' : 'Esc', move: pad ? 'Analógico' : 'WASD', skip: pad ? 'Select' : 'Tab',
    };
    return L[action] || action;
  }
}
