// Mundo: leitura do mapa ASCII, propriedades dos tiles, cômodos/casas,
// simulação do sol (sombras dinâmicas), linha de visão, A* e ruído.

export const TILE = {
  '#': { wall: 1, solid: 1, opaque: 1, tall: 1, h: 1.6 },
  'O': { wall: 1, win: 1, solid: 1, tall: 1, h: 1.6 },
  'o': { wall: 1, win: 1, solid: 1, tall: 1, h: 1.6, closed: 1 },
  'w': { wall: 1, solid: 1, opaque: 1, tall: 1, h: 1.6 },
  'X': { wall: 1, solid: 1, tall: 1, h: 1.6 },
  'D': { floor: 'door', door: 1, walk: 1 },
  '.': { floor: 'wood', walk: 1 }, '_': { floor: 'tile', walk: 1 }, '~': { floor: 'carpet', walk: 1 },
  ',': { floor: 'grass', walk: 1 }, ';': { floor: 'dirt', walk: 1 }, '=': { floor: 'asphalt', walk: 1 },
  '-': { floor: 'lane', walk: 1 }, ':': { floor: 'side', walk: 1 },
  'Y': { solid: 1, opaque: 1, tree: 1, h: 2.2 },
  'c': { solid: 1, opaque: 1, furn: 1, h: 0.7 },
  'f': { solid: 1, furn: 1, h: 0.5 },
  'A': { solid: 1, opaque: 1, furn: 1, tall: 1, hide: 'closet', h: 1.4 },
  'B': { solid: 1, furn: 1, hide: 'bed', h: 0.4 },
  'L': { solid: 1, furn: 1, hide: 'tub', h: 0.4 },
  'S': { solid: 1, furn: 1, h: 0.5 }, 'T': { solid: 1, furn: 1, h: 0.5 }, 'K': { solid: 1, furn: 1, h: 0.6 },
  'v': { solid: 1, furn: 1, h: 0.6 }, 'x': { solid: 1, furn: 1, h: 0.7 }, 'R': { solid: 1, furn: 1, h: 0.5 },
  'F': { solid: 1, opaque: 1, furn: 1, tall: 1, h: 1.3 }, 'E': { solid: 1, opaque: 1, furn: 1, tall: 1, h: 1.3 },
  'G': { solid: 1, furn: 1, h: 0.6 },
  'H': { walk: 1, toca: 1 },
  'r': { floor: 'side', walk: 1, roof: 1, h: 1.2 },
};
const SPECIAL = 'PNzpgaZCMQJVUl';

export const HIDE_NAMES = { closet: 'no guarda-roupa', bed: 'debaixo da cama', tub: 'na banheira' };

export function sunAt(hour) {
  const t = Math.max(0, Math.min(1, (hour - 6) / 12));
  let dx = Math.cos(Math.PI * t), dy = 0.55 * Math.sin(Math.PI * t) + 0.18;
  const l = Math.hypot(dx, dy); dx /= l; dy /= l;
  const elev = (4 + 66 * Math.sin(Math.PI * t)) * Math.PI / 180;
  const tanE = Math.tan(elev);
  const strength = Math.max(0, Math.min(1, (hour - 6.3) / 1.2)) * Math.max(0, Math.min(1, (17.7 - hour) / 1.2));
  return { dx, dy, tanE, strength, t };
}

class Heap {
  constructor() { this.a = []; }
  push(n, p) { this.a.push([p, n]); this._up(this.a.length - 1); }
  pop() { const a = this.a; const top = a[0]; const last = a.pop(); if (a.length) { a[0] = last; this._down(0); } return top[1]; }
  get size() { return this.a.length; }
  _up(i) { const a = this.a; while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break;[a[p], a[i]] = [a[i], a[p]]; i = p; } }
  _down(i) { const a = this.a, n = a.length; for (; ;) { let m = i; const l = 2 * i + 1, r = l + 1; if (l < n && a[l][0] < a[m][0]) m = l; if (r < n && a[r][0] < a[m][0]) m = r; if (m === i) break;[a[m], a[i]] = [a[i], a[m]]; i = m; } }
}

export class World {
  constructor(rows, cfg = {}) {
    this.cfg = cfg;
    const W = Math.max(...rows.map(r => r.length));
    this.W = W; this.H = rows.length;
    this.ch = []; // caractere original
    for (let y = 0; y < this.H; y++) for (let x = 0; x < W; x++) this.ch.push(rows[y][x] || ',');
    this.N = W * this.H;
    this.indoor = new Uint8Array(this.N);
    this.base = new Array(this.N); // tipo de piso por baixo
    this.garlic = new Uint8Array(this.N);
    this.carBlock = new Uint8Array(this.N);
    this.room = new Int16Array(this.N).fill(-1);
    this.windows = []; this.winAt = new Map();
    this.spots = []; this.spotAt = new Map();
    this.rooms = []; this.houses = [];
    this.specials = { P: [], N: [], z: [], p: [], g: [], a: [], Z: [], C: [], M: [], Q: [], J: [], V: [], U: [], l: [] };
    this.tocas = [];
    this.noises = [];
    this.sun = null; this.sunHour = -99; this.sunDirty = true;
    this._parse();
  }
  idx(x, y) { return y * this.W + x; }
  inb(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H; }
  c(x, y) { return this.inb(x, y) ? this.ch[this.idx(x, y)] : '#'; }
  prop(x, y) { const ch = this.c(x, y); return TILE[ch] || (SPECIAL.includes(ch) ? { walk: ch !== 'l', special: ch, solid: ch === 'l' ? 1 : 0 } : TILE[',']); }
  isWallish(x, y) { const p = this.prop(x, y); return !!p.wall; }

  _parse() {
    const { W, H } = this;
    // 1) exterior = flood a partir da borda, sem atravessar paredes/portas
    const out = new Uint8Array(this.N);
    const q = [];
    for (let x = 0; x < W; x++) { q.push([x, 0], [x, H - 1]); }
    for (let y = 0; y < H; y++) { q.push([0, y], [W - 1, y]); }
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
      const x = i % W, y = (i / W) | 0;
      const p = this.prop(x, y);
      this.indoor[i] = (!out[i] && !p.wall) ? 1 : 0;
    }
    // 2) piso de base
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = this.idx(x, y), p = this.prop(x, y);
      if (p.floor && p.floor !== 'door') { this.base[i] = p.floor; continue; }
      const counts = {};
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const pp = this.prop(x + dx, y + dy);
        if (pp.floor && pp.floor !== 'door' && (!!this.indoor[this.idx(Math.min(W - 1, Math.max(0, x + dx)), Math.min(H - 1, Math.max(0, y + dy)))] === !!this.indoor[i])) counts[pp.floor] = (counts[pp.floor] || 0) + 1;
      }
      let best = this.indoor[i] ? 'wood' : 'grass', bc = 0;
      for (const [k, v] of Object.entries(counts)) if (v > bc) { best = k; bc = v; }
      if (p.door) best = 'wood';
      this.base[i] = best;
      if (p.special) this.specials[p.special].push({ x, y });
      if (p.toca) this.tocas.push({ x, y, indoor: !!this.indoor[i] });
    }
    for (const g of this.specials.a) this.garlic[this.idx(g.x, g.y)] = 1;
    // 3) cômodos (indoor sem portas)
    let rid = 0;
    for (let i = 0; i < this.N; i++) {
      const x = i % W, y = (i / W) | 0;
      if (!this.indoor[i] || this.room[i] >= 0 || this.prop(x, y).door) continue;
      const tiles = []; const st = [[x, y]];
      this.room[i] = rid;
      while (st.length) {
        const [cx, cy] = st.pop(); tiles.push([cx, cy]);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cx + dx, ny = cy + dy;
          if (!this.inb(nx, ny)) continue;
          const ni = this.idx(nx, ny);
          if (!this.indoor[ni] || this.room[ni] >= 0 || this.prop(nx, ny).door) continue;
          this.room[ni] = rid; st.push([nx, ny]);
        }
      }
      this.rooms.push({ id: rid, tiles, house: -1, doors: [] });
      rid++;
    }
    // portas: ligam cômodos
    this.doors = [];
    for (let i = 0; i < this.N; i++) {
      const x = i % W, y = (i / W) | 0;
      if (!this.prop(x, y).door) continue;
      const adjRooms = new Set(); let outside = false;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (!this.inb(nx, ny)) continue;
        const ni = this.idx(nx, ny);
        if (this.room[ni] >= 0) adjRooms.add(this.room[ni]);
        else if (!this.indoor[ni] && !this.prop(nx, ny).wall) outside = true;
      }
      const orient = (this.isWallish(x - 1, y) || this.isWallish(x + 1, y)) ? 'h' : 'v';
      const d = { x, y, rooms: [...adjRooms], outside, orient };
      this.doors.push(d);
      for (const r of adjRooms) this.rooms[r].doors.push(d);
      // a porta pertence ao primeiro cômodo (para fins de casa)
      if (adjRooms.size) this.room[i] = [...adjRooms][0];
    }
    // casas = união de cômodos via portas internas
    const parent = this.rooms.map((_, i) => i);
    const find = (a) => parent[a] === a ? a : (parent[a] = find(parent[a]));
    for (const d of this.doors) for (let k = 1; k < d.rooms.length; k++) parent[find(d.rooms[k])] = find(d.rooms[0]);
    const hmap = new Map();
    for (const r of this.rooms) {
      const root = find(r.id);
      if (!hmap.has(root)) { hmap.set(root, this.houses.length); this.houses.push({ id: this.houses.length, rooms: [], exits: [], cleared: false }); }
      r.house = hmap.get(root);
      this.houses[r.house].rooms.push(r);
    }
    for (const d of this.doors) if (d.outside && d.rooms.length) this.houses[this.rooms[d.rooms[0]].house].exits.push(d);
    // pontos de passagem de cada cômodo
    for (const r of this.rooms) {
      const walk = r.tiles.filter(([x, y]) => this.walkable(x, y, 'neville'));
      r.walk = walk;
      if (!walk.length) { r.wps = []; continue; }
      const cx = walk.reduce((s, t) => s + t[0], 0) / walk.length, cy = walk.reduce((s, t) => s + t[1], 0) / walk.length;
      const nearest = (px, py) => walk.reduce((b, t) => (Math.hypot(t[0] - px, t[1] - py) < Math.hypot(b[0] - px, b[1] - py) ? t : b), walk[0]);
      r.center = nearest(cx, cy);
      r.wps = [r.center];
      if (walk.length > 70) {
        const xs = walk.map(t => t[0]), ys = walk.map(t => t[1]);
        const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
        if (w >= h) r.wps = [nearest(cx - w / 4, cy), nearest(cx + w / 4, cy)];
        else r.wps = [nearest(cx, cy - h / 4), nearest(cx, cy + h / 4)];
      }
      r.area = r.tiles.length;
    }
    // janelas
    for (let i = 0; i < this.N; i++) {
      const x = i % W, y = (i / W) | 0;
      const p = this.prop(x, y);
      if (!p.win) continue;
      const hasFace = !this.isWallish(x, y + 1);
      const orient = (this.isWallish(x - 1, y) || this.isWallish(x + 1, y)) ? 'h' : 'v';
      let room = -1;
      for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const ni = this.idx(Math.max(0, Math.min(W - 1, x + dx)), Math.max(0, Math.min(H - 1, y + dy))); if (this.room[ni] >= 0 && this.indoor[ni]) { room = this.room[ni]; break; } }
      const w = { x, y, open: !p.closed, hasFace, orient, room, swing: 0 };
      this.windows.push(w); this.winAt.set(i, w);
    }
    // esconderijos (agrupa tiles adjacentes iguais)
    const seen = new Uint8Array(this.N);
    for (let i = 0; i < this.N; i++) {
      const x = i % W, y = (i / W) | 0;
      const p = this.prop(x, y);
      if (!p.hide || seen[i]) continue;
      const ch = this.c(x, y); const tiles = []; const st = [[x, y]]; seen[i] = 1;
      while (st.length) {
        const [cx, cy] = st.pop(); tiles.push([cx, cy]);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cx + dx, ny = cy + dy;
          if (!this.inb(nx, ny) || seen[this.idx(nx, ny)] || this.c(nx, ny) !== ch) continue;
          seen[this.idx(nx, ny)] = 1; st.push([nx, ny]);
        }
      }
      const access = [];
      for (const [tx, ty] of tiles) for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
        const nx = tx + dx, ny = ty + dy;
        if (this.walkable(nx, ny, 'neville') && !access.some(a => a[0] === nx && a[1] === ny)) access.push([nx, ny]);
      }
      const cx = tiles.reduce((s, t) => s + t[0], 0) / tiles.length + 0.5, cy = tiles.reduce((s, t) => s + t[1], 0) / tiles.length + 0.5;
      const spot = { id: this.spots.length, type: p.hide, tiles, access, x: cx, y: cy, room: this.room[this.idx(tiles[0][0], tiles[0][1])], occupant: null, checkedBy: -1 };
      this.spots.push(spot);
      for (const [tx, ty] of tiles) this.spotAt.set(this.idx(tx, ty), spot);
    }
    for (const r of this.rooms) r.spots = this.spots.filter(s => s.room === r.id);
  }

  walkable(x, y, who = 'player') {
    if (!this.inb(x, y)) return false;
    const i = this.idx(x, y);
    const p = this.prop(x, y);
    if (!p.walk || p.solid) return false;
    if (this.carBlock[i]) return false;
    if (who === 'player' && this.garlic[i]) return false;
    return true;
  }
  solidAt(px, py, who = 'player') { // px,py em tiles (float)
    return !this.walkable(Math.floor(px), Math.floor(py), who);
  }
  opaque(x, y) {
    if (!this.inb(x, y)) return true;
    const p = this.prop(x, y);
    if (p.opaque) return true;
    if (p.win) { const w = this.winAt.get(this.idx(x, y)); return w ? !w.open : false; }
    if (this.carBlock[this.idx(x, y)]) return true;
    return false;
  }
  roomAt(x, y) { return this.inb(Math.floor(x), Math.floor(y)) ? this.room[this.idx(Math.floor(x), Math.floor(y))] : -1; }
  houseAt(x, y) { const r = this.roomAt(x, y); return r >= 0 ? this.rooms[r].house : -1; }
  isIndoor(x, y) { return this.inb(Math.floor(x), Math.floor(y)) ? !!this.indoor[this.idx(Math.floor(x), Math.floor(y))] : false; }

  // ----------------------------------------------------------------- SOL
  updateSun(hour, night = false) {
    if (!this.sunDirty && Math.abs(hour - this.sunHour) < 0.04) return false;
    this.sunHour = hour; this.sunDirty = false;
    const W2 = this.W * 2, H2 = this.H * 2;
    if (!this.sun) this.sun = new Float32Array(W2 * H2);
    const S = sunAt(hour);
    this.sunInfo = S;
    if (night || S.strength <= 0) { this.sun.fill(0); return true; }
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
      const roofed = sp.roof || (sp.toca && ['r'].includes(this.c(tx - 1, ty)) && this.c(tx + 1, ty) === 'r');
      if (startWall || (!startIndoor && roofed)) { lit = 0; }
      else if (!startIndoor) {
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
          if (h > 0 && d <= h * inv) { lit = 0; break; }
        }
      } else {
        lit = 0;
        for (let d = step; d <= doorDepth; d += step) {
          const sx = Math.floor(x0 + S.dx * d), sy = Math.floor(y0 + S.dy * d);
          if (!this.inb(sx, sy)) break;
          const i = this.idx(sx, sy);
          const p = this.prop(sx, sy);
          if (p.win) { const w = this.winAt.get(i); if (w && w.open && d <= winDepth) lit = 1; break; }
          if (p.wall) break;
          if (p.tall && this.indoor[i]) break;
          if (!this.indoor[i]) { if (d <= doorDepth) lit = 1; break; }
        }
      }
      this.sun[cy * W2 + cx] = lit;
    }
    return true;
  }
  sunCell(px, py) { // px,py em tiles
    if (!this.sun) return 0;
    const cx = Math.floor(px * 2), cy = Math.floor(py * 2);
    if (cx < 0 || cy < 0 || cx >= this.W * 2 || cy >= this.H * 2) return 0;
    return this.sun[cy * this.W * 2 + cx];
  }
  // fração do corpo exposto (amostra 3 pontos ao redor dos pés)
  sunExposure(px, py) {
    return (this.sunCell(px, py) * 2 + this.sunCell(px - 0.25, py - 0.2) + this.sunCell(px + 0.25, py - 0.2)) / 4;
  }

  // ------------------------------------------------------------ VISÃO
  // DDA: distância até o primeiro tile opaco (em tiles)
  ray(x0, y0, ang, maxD) {
    const dx = Math.cos(ang), dy = Math.sin(ang);
    let mx = Math.floor(x0), my = Math.floor(y0);
    const ddx = Math.abs(1 / (dx || 1e-9)), ddy = Math.abs(1 / (dy || 1e-9));
    const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
    let sdx = (dx < 0 ? (x0 - mx) : (mx + 1 - x0)) * ddx;
    let sdy = (dy < 0 ? (y0 - my) : (my + 1 - y0)) * ddy;
    let d = 0;
    for (let k = 0; k < 64; k++) {
      if (sdx < sdy) { d = sdx; sdx += ddx; mx += sx; } else { d = sdy; sdy += ddy; my += sy; }
      if (d > maxD) return maxD;
      if (this.opaque(mx, my)) return d;
    }
    return maxD;
  }
  los(x0, y0, x1, y1) {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    if (dist < 0.01) return true;
    const ang = Math.atan2(y1 - y0, x1 - x0);
    // ignora o tile de destino
    const tx = Math.floor(x1), ty = Math.floor(y1);
    const dx = Math.cos(ang), dy = Math.sin(ang);
    let mx = Math.floor(x0), my = Math.floor(y0);
    const ddx = Math.abs(1 / (dx || 1e-9)), ddy = Math.abs(1 / (dy || 1e-9));
    const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
    let sdx = (dx < 0 ? (x0 - mx) : (mx + 1 - x0)) * ddx;
    let sdy = (dy < 0 ? (y0 - my) : (my + 1 - y0)) * ddy;
    for (let k = 0; k < 80; k++) {
      let d;
      if (sdx < sdy) { d = sdx; sdx += ddx; mx += sx; } else { d = sdy; sdy += ddy; my += sy; }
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
  path(sx, sy, gx, gy, who = 'neville') {
    sx = Math.floor(sx); sy = Math.floor(sy); gx = Math.floor(gx); gy = Math.floor(gy);
    if (!this.walkable(gx, gy, who)) {
      // procura o vizinho caminhável mais próximo
      let best = null, bd = 1e9;
      for (let r = 1; r <= 3 && !best; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (this.walkable(gx + dx, gy + dy, who)) { const d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = [gx + dx, gy + dy]; } }
      }
      if (!best) return null;
      [gx, gy] = best;
    }
    const W = this.W;
    const start = sy * W + sx, goal = gy * W + gx;
    const g = new Float32Array(this.N).fill(1e9);
    const from = new Int32Array(this.N).fill(-1);
    const closed = new Uint8Array(this.N);
    const h = (i) => { const x = i % W, y = (i / W) | 0; const dx = Math.abs(x - gx), dy = Math.abs(y - gy); return Math.max(dx, dy) + 0.41 * Math.min(dx, dy); };
    const heap = new Heap();
    g[start] = 0; heap.push(start, h(start));
    let iter = 0;
    while (heap.size && iter++ < 20000) {
      const cur = heap.pop();
      if (cur === goal) break;
      if (closed[cur]) continue;
      closed[cur] = 1;
      const cx = cur % W, cy = (cur / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = cx + dx, ny = cy + dy;
        if (!this.walkable(nx, ny, who)) continue;
        if (dx && dy && (!this.walkable(cx + dx, cy, who) || !this.walkable(cx, cy + dy, who))) continue;
        const ni = ny * W + nx;
        // evita caminhar colado no sol quando possível (só para a Ruth-IA, não usado)
        const cost = (dx && dy) ? 1.414 : 1;
        const ng = g[cur] + cost;
        if (ng < g[ni]) { g[ni] = ng; from[ni] = cur; heap.push(ni, ng + h(ni)); }
      }
    }
    if (from[goal] < 0 && goal !== start) return null;
    const out = [];
    for (let c = goal; c !== start && c >= 0; c = from[c]) out.push([(c % W) + 0.5, ((c / W) | 0) + 0.5]);
    out.reverse();
    return out;
  }

  // ------------------------------------------------------------ RUÍDO
  addNoise(x, y, r, pri, src = 'player', show = true) {
    const n = { x, y, r, pri, src, t: 0, show, id: Math.random() };
    this.noises.push(n);
    return n;
  }
}
