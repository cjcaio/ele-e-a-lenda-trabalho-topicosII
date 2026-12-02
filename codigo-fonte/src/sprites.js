// Todos os gráficos do jogo são desenhados aqui, pixel a pixel, em código.
// Nenhum asset externo: personagens, tiles, móveis, ícones e cenas.

export const T = 16; // tamanho do tile

export const PAL = {
  ink: '#0b0d14', ink2: '#151824',
  bone: '#e8e0d0', bone2: '#b9b0a0', dim: '#7d776e', red: '#c0392b', red2: '#7a1f24',
  blood: '#6e1a1f', blood2: '#9a2a2f',
  sun: '#ffe2a0', sunHot: '#fff4d0', flash: '#fff0b8',
  night: '#141a2b', night2: '#1f2840', night3: '#2e3b5c',
  gold: '#d9b25a', green: '#7fa06a', blue: '#6f9fb5',
};

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

// RNG determinístico por semente (para variação dos tiles)
export function rng(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
    return (s % 100000) / 100000;
  };
}

function px(ctx, x, y, c, w = 1, h = 1) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }

// ---------------------------------------------------------------------------
// PERSONAGENS (vista 3/4, 16x20, âncora nos pés)
// o=contorno h/H=cabelo s/S=pele e=olho t/T=roupa p/P=calça b=sapato a=detalhe
const TPL = {
  down: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohssssssho...',
    '...ohsessesho...',
    '...ohssssssho...',
    '....oSssssSo....',
    '.....oSSSSo.....',
    '...otttttttto...',
    '..otttttttttto..',
    '..otTttttttTto..',
    '..otTttttttTto..',
    '..osTTaaaaTTso..',
    '...ooppppppoo...',
    '....opppPppo....',
    '....opPoopPo....',
    '....obboobbo....',
    '.....oo..oo.....',
  ],
  up: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohHhhhhHho...',
    '....oHHHHHHo....',
    '.....oSSSSo.....',
    '...otttttttto...',
    '..otttttttttto..',
    '..otTttttttTto..',
    '..otTTttttTTto..',
    '..osTTTTTTTTso..',
    '...ooppppppoo...',
    '....opppPppo....',
    '....opPoopPo....',
    '....obboobbo....',
    '.....oo..oo.....',
  ],
  right: [
    '................',
    '................',
    '.....oooooo.....',
    '....ohhhhhhho...',
    '...ohhhhhhhho...',
    '...ohhhhhssso...',
    '...ohhhhsseso...',
    '...ohhhssssso...',
    '....ohHSssso....',
    '.....oSSSSo.....',
    '....otttttto....',
    '....ottTttto....',
    '....ottTttto....',
    '....ottTttto....',
    '....otasatto....',
    '.....oppppo.....',
    '.....oppPpo.....',
    '.....opPpPo.....',
    '.....obbbbbo....',
    '......oooooo....',
  ],
  rightWalk: [ // pernas abertas (linhas 15-19)
    '.....oppppo.....',
    '....oppPPppo....',
    '...opPo..opPo...',
    '...obbo..obbbo..',
    '....oo....ooo...',
  ],
};

const LYING = [
  '................',
  '.oooo.ooooooo...',
  'ohhhhooTtttttooo',
  'ohssshottttttppo',
  'ohsSsSostttttppb',
  'ohssshottttttppo',
  'ohhhhooTtttttooo',
  '.oooo.ooooooo...',
];

function gridToCanvas(grid, pal) {
  const h = grid.length, w = grid[0].length;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const ch = grid[y][x];
    if (ch === '.' || !pal[ch]) continue;
    px(ctx, x, y, pal[ch]);
  }
  return c;
}

function cloneGrid(g) { return g.map(r => r.split('')); }
function setG(g, x, y, ch) { if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch; }

function applyStyle(g, view, style) {
  if (style.includes('long')) {
    if (view === 'down') {
      for (let y = 8; y <= 12; y++) { setG(g, 3, y, 'h'); setG(g, 12, y, 'h'); setG(g, 2, y, 'o'); setG(g, 13, y, 'o'); }
      setG(g, 4, 8, 'h'); setG(g, 11, 8, 'h'); setG(g, 3, 13, 'o'); setG(g, 12, 13, 'o');
    } else if (view === 'up') {
      for (let y = 8; y <= 13; y++) {
        setG(g, 3, y, 'o'); setG(g, 12, y, 'o');
        for (let x = 4; x <= 11; x++) setG(g, x, y, (x === 4 || x === 11) ? 'H' : 'h');
      }
      for (let x = 4; x <= 11; x++) setG(g, x, 14, 'o');
    } else if (view === 'right') {
      for (let y = 8; y <= 13; y++) { setG(g, 3, y, 'o'); setG(g, 4, y, 'h'); setG(g, 5, y, 'H'); }
      setG(g, 4, 14, 'o'); setG(g, 5, 14, 'o');
    }
  }
  if (style.includes('beard')) {
    if (view === 'down') {
      for (let x = 5; x <= 10; x++) setG(g, x, 8, 'h');
      for (let x = 6; x <= 9; x++) setG(g, x, 9, 'H');
      setG(g, 7, 7, 'H'); setG(g, 8, 7, 'H');
    } else if (view === 'right') {
      for (let x = 8; x <= 11; x++) setG(g, x, 7, 'h');
      for (let x = 7; x <= 10; x++) setG(g, x, 8, 'H');
      setG(g, 7, 9, 'H'); setG(g, 8, 9, 'H');
    }
  }
  if (style.includes('bald')) {
    if (view !== 'up') { for (let x = 5; x <= 10; x++) setG(g, x, 3, 's'); for (let x = 6; x <= 9; x++) setG(g, x, 4, 's'); }
    else { for (let x = 5; x <= 10; x++) setG(g, x, 3, 'S'); for (let x = 5; x <= 10; x++) setG(g, x, 4, 'S'); }
  }
  if (style.includes('coat')) {
    // casaco longo cobre o quadril
    if (view === 'down' || view === 'up') {
      for (let x = 4; x <= 11; x++) setG(g, x, 15, x === 4 || x === 11 ? 'o' : 'T');
      setG(g, 3, 15, '.'); setG(g, 12, 15, '.');
    } else {
      for (let x = 6; x <= 9; x++) setG(g, x, 15, 'T');
    }
  }
  if (style.includes('dead')) {
    // roupas rasgadas
    if (view !== 'right') { setG(g, 5, 12, 'S'); setG(g, 10, 13, 'S'); setG(g, 7, 11, 'T'); }
    else { setG(g, 6, 12, 'S'); }
  }
}

function legLift(g, x0, x1) {
  for (let x = x0; x <= x1; x++) {
    for (let y = 16; y <= 18; y++) g[y][x] = g[y + 1][x];
    g[19][x] = '.';
  }
}

export function makeCharacter(pal, style = '') {
  const out = {};
  const views = ['down', 'up', 'right'];
  for (const v of views) {
    const base = cloneGrid(TPL[v]);
    applyStyle(base, v, style);
    const frames = [gridToCanvas(base.map(r => r.join('')), pal)];
    if (v === 'right') {
      const w = cloneGrid(TPL[v]);
      for (let i = 0; i < 5; i++) w[15 + i] = TPL.rightWalk[i].split('');
      applyStyle(w, v, style);
      frames.push(gridToCanvas(w.map(r => r.join('')), pal));
      frames.push(frames[0]);
    } else {
      const a = cloneGrid(base.map(r => r.join(''))); legLift(a, 4, 7);
      const b = cloneGrid(base.map(r => r.join(''))); legLift(b, 8, 11);
      frames.push(gridToCanvas(a.map(r => r.join('')), pal));
      frames.push(gridToCanvas(b.map(r => r.join('')), pal));
    }
    out[v] = frames;
  }
  out.left = out.right.map(fr => mirror(fr));
  return out;
}

function mirror(cv) {
  const c = makeCanvas(cv.width, cv.height);
  const ctx = c.getContext('2d');
  ctx.translate(cv.width, 0); ctx.scale(-1, 1); ctx.drawImage(cv, 0, 0);
  return c;
}

export function makeLying(pal, staked = false) {
  const c = makeCanvas(16, 12);
  const ctx = c.getContext('2d');
  if (staked) {
    ctx.fillStyle = PAL.blood; ctx.beginPath(); ctx.ellipse(9, 7, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
    px(ctx, 5, 9, PAL.blood2, 3, 1); px(ctx, 11, 4, PAL.blood2, 2, 1);
  }
  const g = gridToCanvas(LYING, pal);
  ctx.drawImage(g, 0, 2);
  if (staked) {
    px(ctx, 9, 1, '#3b2a1c', 2, 6); px(ctx, 9, 1, '#8a6a44', 1, 5); px(ctx, 9, 0, '#a5845a', 2, 1);
  }
  return c;
}

export const CHAR_PALS = {
  ruth: { o: '#0b0d14', h: '#2b1d24', H: '#170f14', s: '#cdc4cf', S: '#988ea4', e: '#c23a42', t: '#3d5a4b', T: '#283f34', p: '#2a2a38', P: '#1b1b26', b: '#181212', a: '#7a6040' },
  neville: { o: '#0b0d14', h: '#d2b05a', H: '#a2853c', s: '#e0b18a', S: '#b08062', e: '#2a4f7a', t: '#857648', T: '#5f5432', p: '#384868', P: '#26324c', b: '#3b2a1e', a: '#4a3220' },
  tomas: { o: '#0b0d14', h: '#4a3426', H: '#2e2018', s: '#c9c1c6', S: '#958c9c', e: '#c23a42', t: '#6a4a3a', T: '#4c3428', p: '#3a3a44', P: '#26262e', b: '#1d1612', a: '#8a7a5a' },
  dead1: { o: '#0b0d14', h: '#3a3a36', H: '#24241f', s: '#8e9886', S: '#646d5f', e: '#e04848', t: '#4a4540', T: '#34302c', p: '#3a3430', P: '#26221f', b: '#1a1714', a: '#5a524a' },
  dead2: { o: '#0b0d14', h: '#5a4a3a', H: '#3a2e24', s: '#9a9488', S: '#6e695f', e: '#e04848', t: '#5a3a3a', T: '#3e2828', p: '#2e3440', P: '#1e222c', b: '#1a1714', a: '#6a5a4a' },
  cortman: { o: '#0b0d14', h: '#2a2622', H: '#18140f', s: '#a09a8c', S: '#736e62', e: '#ff5050', t: '#3e4a5a', T: '#2a3442', p: '#2e2e30', P: '#1e1e20', b: '#141210', a: '#c8b070' },
};

export function crowdPal(i) {
  const shirts = [['#5a4a6a', '#3e3250'], ['#6a5a3a', '#4a3e28'], ['#3a5a6a', '#283e4a'], ['#6a3a3a', '#4a2828'], ['#4a6a4a', '#324a32'], ['#5a5a5a', '#3e3e3e'], ['#7a6a5a', '#56483c']];
  const hairs = [['#2a1e18', '#18110c'], ['#5a4030', '#3a2a1e'], ['#8a7a6a', '#5a4e44'], ['#1a1a1e', '#0e0e12'], ['#6a3a22', '#4a2616']];
  const sh = shirts[i % shirts.length], hr = hairs[(i * 3 + 1) % hairs.length];
  return { o: '#0b0d14', h: hr[0], H: hr[1], s: '#c8c0ca', S: '#958ca0', e: '#c23a42', t: sh[0], T: sh[1], p: '#2c2c36', P: '#1c1c24', b: '#161210', a: '#7a6a50' };
}

// ---------------------------------------------------------------------------
// TILES (desenho do mapa estático)
const COL = {
  wood: ['#5a4030', '#634634', '#4f3828', '#6e5038', '#45301f'],
  tile: ['#8b877d', '#9a968b', '#77746b'],
  carpet: ['#5b3242', '#683b4c', '#4a2836', '#7a4a5a'],
  grass: ['#5c5f36', '#666a3c', '#525530', '#73763f', '#7a6a45'],
  dirt: ['#6c553c', '#5e4a34', '#7a6246'],
  asphalt: ['#37383d', '#3e3f44', '#313237', '#2a2b2f'],
  side: ['#85827a', '#7c7972', '#6c6963', '#8f8c84'],
  wallTop: '#211d26', wallTop2: '#2c2733', wallEdge: '#3d3746',
  paper: ['#5c4b4e', '#665457', '#4a3c3f'],
};

export function drawFloor(ctx, kind, x, y, seed) {
  const r = rng(seed);
  if (kind === 'wood') {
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
  } else if (kind === 'tile') {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      px(ctx, x + i * 8, y + j * 8, (i + j) % 2 ? COL.tile[0] : COL.tile[1], 8, 8);
    }
    px(ctx, x, y + 7, COL.tile[2], T, 1); px(ctx, x + 7, y, COL.tile[2], 1, T);
    if (r() < 0.3) px(ctx, x + 2 + Math.floor(r() * 10), y + 2 + Math.floor(r() * 10), '#6a675f', 2, 1);
  } else if (kind === 'carpet') {
    px(ctx, x, y, COL.carpet[0], T, T);
    for (let i = 0; i < 16; i += 4) for (let j = 0; j < 16; j += 4) {
      if (((i + j) / 4) % 2 === 0) px(ctx, x + i + 1, y + j + 1, COL.carpet[1], 2, 2);
    }
    if (r() < 0.5) px(ctx, x + Math.floor(r() * 15), y + Math.floor(r() * 15), COL.carpet[2], 1, 1);
  } else if (kind === 'grass') {
    px(ctx, x, y, COL.grass[0], T, T);
    for (let i = 0; i < 18; i++) {
      const c = r() < 0.5 ? COL.grass[1] : COL.grass[2];
      px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), c, 1, 1);
    }
    for (let i = 0; i < 3; i++) { const gx = x + Math.floor(r() * 15), gy = y + Math.floor(r() * 14); px(ctx, gx, gy, COL.grass[3], 1, 2); }
    if (r() < 0.2) px(ctx, x + Math.floor(r() * 10), y + Math.floor(r() * 12), COL.grass[4], 5, 3);
  } else if (kind === 'dirt') {
    px(ctx, x, y, COL.dirt[0], T, T);
    for (let i = 0; i < 14; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), r() < 0.5 ? COL.dirt[1] : COL.dirt[2], 1, 1);
  } else if (kind === 'asphalt' || kind === 'lane') {
    px(ctx, x, y, COL.asphalt[0], T, T);
    for (let i = 0; i < 20; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), r() < 0.5 ? COL.asphalt[1] : COL.asphalt[2], 1, 1);
    if (r() < 0.15) { let cx = x + Math.floor(r() * 12), cy = y + Math.floor(r() * 12); for (let k = 0; k < 6; k++) { px(ctx, cx, cy, COL.asphalt[3]); cx += r() < 0.5 ? 1 : 0; cy += 1; } }
    if (kind === 'lane') px(ctx, x + 3, y + 7, '#a08c4e', 10, 2);
  } else if (kind === 'side') {
    px(ctx, x, y, COL.side[0], T, T);
    for (let i = 0; i < 12; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), r() < 0.5 ? COL.side[1] : COL.side[3], 1, 1);
    px(ctx, x, y + 15, COL.side[2], T, 1); px(ctx, x + 15, y, COL.side[2], 1, T);
  }
}

export function wallFaceColors(kind) {
  // kind: 'paper' (interior) ou cor da casa (exterior)
  if (kind === 'paper') return { face: COL.paper[0], stripe: COL.paper[1], base: '#3a2e2c', trim: '#7a6858' };
  return kind;
}

export const HOUSE_SIDINGS = [
  { face: '#4c5a6a', stripe: '#435060', base: '#2c343e', trim: '#8a96a2' }, // azul
  { face: '#6a5a48', stripe: '#5e4f3f', base: '#3a3026', trim: '#a8977e' }, // bege
  { face: '#5a4a5a', stripe: '#4f404f', base: '#332833', trim: '#968696' }, // lilás
  { face: '#4f5e4a', stripe: '#455240', base: '#2c3628', trim: '#8a9a82' }, // verde
  { face: '#6e4a40', stripe: '#613f36', base: '#3c2a24', trim: '#a8857a' }, // tijolo
  { face: '#5e5e5a', stripe: '#525250', base: '#34342f', trim: '#9a9a92' }, // cinza
];

// parede: top escuro; se o vizinho de baixo não é parede, desenha a face frontal (3/4)
export function drawWall(ctx, x, y, hasFace, faceKind, topEdge, seed) {
  const r = rng(seed);
  px(ctx, x, y, COL.wallTop, T, T);
  for (let i = 0; i < 6; i++) px(ctx, x + Math.floor(r() * 16), y + Math.floor(r() * 16), COL.wallTop2, 1, 1);
  if (topEdge) px(ctx, x, y, COL.wallEdge, T, 1);
  if (hasFace) {
    const f = wallFaceColors(faceKind);
    px(ctx, x, y + 6, f.trim, T, 1);
    px(ctx, x, y + 7, f.face, T, 9);
    if (faceKind === 'paper') {
      for (let i = 1; i < 16; i += 4) px(ctx, x + i, y + 7, f.stripe, 1, 7);
      if (r() < 0.2) px(ctx, x + 3 + Math.floor(r() * 8), y + 9, '#4a3a3c', 2, 2); // mancha
    } else {
      for (let j = 9; j < 15; j += 3) px(ctx, x, y + j, f.stripe, T, 1);
    }
    px(ctx, x, y + 14, f.base, T, 2);
  }
}

// janela: desenhada dinamicamente (cortina muda)
export function drawWindow(ctx, x, y, hasFace, faceKind, open, sunlit, orient) {
  if (hasFace) {
    const f = wallFaceColors(faceKind);
    px(ctx, x, y, COL.wallTop, T, 6);
    px(ctx, x, y + 6, f.trim, T, 1);
    px(ctx, x, y + 7, f.face, T, 9);
    px(ctx, x + 1, y + 7, '#6a5a48', 14, 8); // moldura
    px(ctx, x + 2, y + 8, sunlit ? '#c9e4ee' : '#58889c', 12, 6); // vidro
    px(ctx, x + 3, y + 9, sunlit ? '#ffffff' : '#7fb0c4', 3, 1);
    px(ctx, x + 7, y + 8, '#6a5a48', 1, 6);
    px(ctx, x, y + 14, f.base, T, 2);
    // cortina
    if (open) { px(ctx, x + 2, y + 8, '#8a3a3a', 2, 6); px(ctx, x + 12, y + 8, '#8a3a3a', 2, 6); }
    else { px(ctx, x + 2, y + 8, '#8a3a3a', 12, 6); for (let i = 3; i < 14; i += 3) px(ctx, x + i, y + 8, '#a24848', 1, 6); }
  } else {
    // janela em parede vertical (vista de cima)
    px(ctx, x, y, COL.wallTop, T, T);
    const vx = orient === 'v';
    if (vx) {
      px(ctx, x + 5, y + 1, '#6a5a48', 6, 14);
      px(ctx, x + 6, y + 2, sunlit ? '#c9e4ee' : '#58889c', 4, 12);
      if (!open) px(ctx, x + 6, y + 2, '#8a3a3a', 4, 12);
      else { px(ctx, x + 6, y + 2, '#8a3a3a', 4, 2); px(ctx, x + 6, y + 12, '#8a3a3a', 4, 2); }
    } else {
      px(ctx, x + 1, y + 5, '#6a5a48', 14, 6);
      px(ctx, x + 2, y + 6, sunlit ? '#c9e4ee' : '#58889c', 12, 4);
      if (!open) px(ctx, x + 2, y + 6, '#8a3a3a', 12, 4);
    }
  }
}

export function drawDoorway(ctx, x, y, orient) {
  // orient 'h' = porta em parede horizontal (passagem vertical)
  if (orient === 'h') {
    px(ctx, x, y + 6, '#3e2c1e', T, 4);
    px(ctx, x, y + 7, '#7a5a3e', T, 2);
    px(ctx, x, y, '#1c1820', 2, T); px(ctx, x + 14, y, '#1c1820', 2, T);
    px(ctx, x + 2, y + 1, '#6b4a30', 2, 12); px(ctx, x + 2, y + 1, '#80593a', 1, 12); // folha aberta
  } else {
    px(ctx, x + 6, y, '#3e2c1e', 4, T);
    px(ctx, x + 7, y, '#7a5a3e', 2, T);
    px(ctx, x, y, '#1c1820', T, 2); px(ctx, x, y + 14, '#1c1820', T, 2);
    px(ctx, x + 1, y + 2, '#6b4a30', 12, 2); px(ctx, x + 1, y + 2, '#80593a', 12, 1);
  }
}

// ---------------------------------------------------------------------------
// MÓVEIS
export function drawFurniture(ctx, ch, x, y, nb, seed) {
  // nb: {l,r,u,d} = mesmo tipo nos vizinhos
  const r = rng(seed);
  switch (ch) {
    case 'B': { // cama
      const vertical = nb.u || nb.d;
      if (vertical) {
        px(ctx, x + 1, y + (nb.u ? 0 : 1), '#4a3222', 14, nb.u ? (nb.d ? 16 : 15) : 15);
        px(ctx, x + 2, y + (nb.u ? 0 : 2), '#7d7fa0', 12, nb.u ? 14 : 13);
        if (!nb.u) { px(ctx, x + 3, y + 3, '#d6d0c2', 10, 4); px(ctx, x + 3, y + 6, '#b0aa9c', 10, 1); }
        else { px(ctx, x + 2, y, '#5c5f86', 12, 14); px(ctx, x + 2, y + 2, '#6a6d94', 12, 1); }
        px(ctx, x + 1, y + 15, '#2a1c12', 14, 1);
      } else {
        px(ctx, x + 1, y + 2, '#4a3222', 14, 13);
        px(ctx, x + 2, y + 3, '#7d7fa0', 12, 11);
        px(ctx, x + 3, y + 4, '#d6d0c2', 10, 3);
        px(ctx, x + 2, y + 8, '#5c5f86', 12, 6);
      }
      break;
    }
    case 'A': { // guarda-roupa (alto)
      const L = !nb.l, R = !nb.r;
      px(ctx, x, y, '#3e2a1c', T, 5);
      px(ctx, x, y + 5, '#6b4a33', T, 11);
      px(ctx, x, y + 5, '#7d5a40', T, 1);
      if (L) px(ctx, x, y, '#2a1c12', 1, T);
      if (R) px(ctx, x + 15, y, '#2a1c12', 1, T);
      px(ctx, x + 7, y + 6, '#4a3222', 1, 10);
      px(ctx, x + 5, y + 10, '#c9a86a', 1, 2); px(ctx, x + 9, y + 10, '#c9a86a', 1, 2);
      px(ctx, x, y + 15, '#2a1c12', T, 1);
      break;
    }
    case 'L': { // banheira
      px(ctx, x + (nb.l ? 0 : 1), y + 2, '#d8d3c8', nb.l && nb.r ? 16 : 15, 13);
      px(ctx, x + (nb.l ? 0 : 3), y + 4, '#9fb0b8', nb.l ? (nb.r ? 16 : 13) : (nb.r ? 13 : 10), 9);
      if (!nb.l) px(ctx, x + 4, y + 6, '#8a8a8a', 2, 2);
      break;
    }
    case 'S': { // sofá
      px(ctx, x, y + 2, '#5a2e2e', T, 5);
      px(ctx, x, y + 7, '#7a4242', T, 7);
      px(ctx, x, y + 7, '#8a5050', T, 1);
      if (!nb.l) px(ctx, x, y + 2, '#4a2424', 3, 12);
      if (!nb.r) px(ctx, x + 13, y + 2, '#4a2424', 3, 12);
      px(ctx, x, y + 14, '#2a1616', T, 1);
      if (nb.r) px(ctx, x + 15, y + 8, '#6a3636', 1, 6);
      break;
    }
    case 'T': { // mesa
      const x0 = nb.l ? 0 : 1, x1 = nb.r ? 16 : 15, y0 = nb.u ? 0 : 2, y1 = nb.d ? 16 : 13;
      px(ctx, x + x0, y + y0, '#6e4b33', x1 - x0, y1 - y0);
      px(ctx, x + x0, y + y0, '#7e5a3e', x1 - x0, 1);
      if (!nb.d) px(ctx, x + x0, y + y1, '#3a2618', x1 - x0, 2);
      if (r() < 0.4) px(ctx, x + 5 + Math.floor(r() * 5), y + 5 + Math.floor(r() * 4), '#c8c0b0', 3, 3); // prato
      break;
    }
    case 'K': { // bancada
      px(ctx, x, y, '#9a958a', T, 6);
      px(ctx, x, y, '#b0ab9e', T, 1);
      px(ctx, x, y + 6, '#6b5a48', T, 10);
      px(ctx, x + 7, y + 7, '#4a3e32', 1, 8);
      px(ctx, x + 5, y + 9, '#c9a86a', 1, 1); px(ctx, x + 9, y + 9, '#c9a86a', 1, 1);
      const v = seed % 4;
      if (v === 0) { px(ctx, x + 4, y + 1, '#7c8a90', 8, 4); px(ctx, x + 5, y + 2, '#5c6a70', 6, 2); }
      else if (v === 1) { for (const [a, b] of [[3, 1], [9, 1], [3, 3], [9, 3]]) px(ctx, x + a, y + b, '#2a2a2a', 3, 2); }
      px(ctx, x, y + 15, '#2a2018', T, 1);
      break;
    }
    case 'F': { // geladeira
      px(ctx, x + 1, y, '#a9a59c', 14, 5);
      px(ctx, x + 1, y + 5, '#d4d0c6', 14, 11);
      px(ctx, x + 1, y + 9, '#a9a59c', 14, 1);
      px(ctx, x + 12, y + 6, '#7a776f', 1, 2); px(ctx, x + 12, y + 11, '#7a776f', 1, 3);
      px(ctx, x + 1, y + 15, '#5a574f', 14, 1);
      break;
    }
    case 'E': { // estante
      px(ctx, x, y, '#3e2a1e', T, 4);
      px(ctx, x, y + 4, '#5a3d2a', T, 12);
      const books = ['#8a3a3a', '#3a5a7a', '#7a6a3a', '#4a6a4a', '#6a4a6a', '#9a8a6a'];
      for (let shelf = 0; shelf < 2; shelf++) {
        let bx = x + 1;
        while (bx < x + 15) {
          const w = 1 + Math.floor(r() * 2);
          const hh = 3 + Math.floor(r() * 2);
          px(ctx, bx, y + 5 + shelf * 5 + (5 - hh), books[Math.floor(r() * books.length)], w, hh);
          bx += w + (r() < 0.2 ? 1 : 0);
        }
        px(ctx, x, y + 10 + shelf * 5, '#3e2a1e', T, 1);
      }
      break;
    }
    case 'v': { // móvel baixo com TV
      px(ctx, x + 1, y + 6, '#4a3a2e', 14, 9);
      px(ctx, x + 1, y + 6, '#5a4a3c', 14, 1);
      px(ctx, x + 3, y + 1, '#24242a', 10, 7);
      px(ctx, x + 4, y + 2, '#3a4a54', 8, 5);
      px(ctx, x + 5, y + 3, '#4a5e6a', 2, 1);
      break;
    }
    case 'x': { // caixas
      px(ctx, x + 1, y + 3, '#8a6d45', 14, 12);
      px(ctx, x + 1, y + 3, '#9e8054', 14, 2);
      px(ctx, x + 7, y + 3, '#a68a5a', 2, 12);
      px(ctx, x + 1, y + 14, '#5a4428', 14, 1);
      if (r() < 0.5) { px(ctx, x + 3, y, '#7a5f3c', 8, 5); px(ctx, x + 3, y, '#8f7048', 8, 1); }
      break;
    }
    case 'c': { // carro abandonado (2 tiles horizontais)
      const body = seed % 2 ? '#6a4636' : '#4a5560';
      const roof = seed % 2 ? '#5a3a2c' : '#3e4852';
      const L = !nb.l, R = !nb.r;
      px(ctx, x + (L ? 1 : 0), y + 2, body, (L && R) ? 14 : 15, 12);
      px(ctx, x + (L ? 1 : 0), y + 2, '#2a2a2a', (L && R) ? 14 : 15, 1);
      if (L) { px(ctx, x + 2, y + 1, '#141414', 4, 2); px(ctx, x + 2, y + 13, '#141414', 4, 2); px(ctx, x + 4, y + 4, '#2c3a44', 3, 8); }
      if (R) { px(ctx, x + 10, y + 1, '#141414', 4, 2); px(ctx, x + 10, y + 13, '#141414', 4, 2); px(ctx, x + 9, y + 4, '#2c3a44', 3, 8); }
      if (!L) px(ctx, x, y + 4, roof, R ? 9 : 16, 8);
      else if (!R) px(ctx, x + 7, y + 4, roof, 9, 8);
      for (let i = 0; i < 4; i++) px(ctx, x + 2 + Math.floor(r() * 12), y + 3 + Math.floor(r() * 10), '#8a5a30', 1, 1);
      break;
    }
    case 'f': { // cerca
      if (nb.u || nb.d) {
        px(ctx, x + 7, y, '#5a4a36', 2, T);
        for (let j = 1; j < 16; j += 5) px(ctx, x + 6, y + j, '#7a6448', 4, 3);
      } else {
        px(ctx, x, y + 6, '#5a4a36', T, 2); px(ctx, x, y + 10, '#5a4a36', T, 2);
        for (let i = 1; i < 16; i += 4) { px(ctx, x + i, y + 3, '#7a6448', 2, 11); px(ctx, x + i, y + 3, '#8f7a5a', 2, 1); }
      }
      break;
    }
    case 'Y': { // tronco (a copa é desenhada por cima)
      px(ctx, x + 5, y + 9, '#2a1c12', 6, 6);
      px(ctx, x + 6, y + 8, '#4a3222', 4, 7);
      break;
    }
    case 'w': { // tábuas pregadas (casa da Lenda)
      px(ctx, x, y, COL.wallTop, T, T);
      for (let j = 2; j < 16; j += 5) { px(ctx, x, y + j, '#6a5236', T, 3); px(ctx, x + 2, y + j + 1, '#3a2a1a', 1, 1); px(ctx, x + 13, y + j + 1, '#3a2a1a', 1, 1); }
      break;
    }
    case 'G': { // túmulo / lápide
      px(ctx, x + 3, y + 3, '#6a6a6e', 10, 11);
      px(ctx, x + 4, y + 2, '#7a7a7e', 8, 2);
      px(ctx, x + 3, y + 3, '#8a8a8e', 10, 1);
      px(ctx, x + 6, y + 6, '#4a4a4e', 4, 1); px(ctx, x + 7, y + 5, '#4a4a4e', 2, 4);
      px(ctx, x + 2, y + 14, '#3a3a3e', 12, 2);
      break;
    }
    case 'R': { // banco de igreja
      px(ctx, x, y + 4, '#5a3d2a', T, 3);
      px(ctx, x, y + 8, '#6e4b33', T, 5);
      px(ctx, x, y + 8, '#7e5a3e', T, 1);
      if (!nb.l) px(ctx, x, y + 3, '#3e2a1c', 2, 11);
      if (!nb.r) px(ctx, x + 14, y + 3, '#3e2a1c', 2, 11);
      break;
    }
    case 'X': { // grades (prisão)
      px(ctx, x, y, COL.wallTop, T, T);
      px(ctx, x, y + 6, '#3a3a40', T, 10);
      for (let i = 1; i < 16; i += 3) px(ctx, x + i, y + 6, '#9a9aa2', 1, 10);
      px(ctx, x, y + 6, '#b0b0b8', T, 1);
      break;
    }
  }
}

// alçapão / bueiro
export function drawToca(ctx, x, y, indoor, t) {
  if (indoor) {
    px(ctx, x + 1, y + 1, '#3a2818', 14, 14);
    px(ctx, x + 2, y + 2, '#5e4230', 12, 12);
    for (let j = 4; j < 14; j += 3) px(ctx, x + 2, y + j, '#4a3424', 12, 1);
    px(ctx, x + 6, y + 7, '#8a8a8a', 4, 1); px(ctx, x + 6, y + 9, '#8a8a8a', 4, 1);
    px(ctx, x + 6, y + 7, '#8a8a8a', 1, 3); px(ctx, x + 9, y + 7, '#8a8a8a', 1, 3);
  } else {
    px(ctx, x + 1, y + 1, '#1a1a1c', 14, 14);
    px(ctx, x + 2, y + 2, '#3a3a3e', 12, 12);
    for (let i = 3; i < 14; i += 2) px(ctx, x + i, y + 3, '#0e0e10', 1, 10);
  }
  // brilho sutil para o jogador achar
  const a = 0.25 + 0.2 * Math.sin(t * 3);
  ctx.fillStyle = `rgba(120,200,160,${a.toFixed(3)})`;
  ctx.fillRect(x + 1, y + 1, 14, 1); ctx.fillRect(x + 1, y + 14, 14, 1);
  ctx.fillRect(x + 1, y + 1, 1, 14); ctx.fillRect(x + 14, y + 1, 1, 14);
}

// copa de árvore (camada superior)
export function makeCanopy(seed) {
  const c = makeCanvas(40, 40);
  const ctx = c.getContext('2d');
  const r = rng(seed);
  const blobs = [];
  for (let i = 0; i < 7; i++) blobs.push([20 + (r() - 0.5) * 14, 20 + (r() - 0.5) * 12, 7 + r() * 5]);
  const dead = r() < 0.35;
  const cols = dead ? ['#2e2a1e', '#4a3f2a', '#5e5034', '#6e6040'] : ['#1e2616', '#354326', '#46552f', '#5a6a3a'];
  for (let layer = 0; layer < 4; layer++) {
    ctx.fillStyle = cols[layer];
    for (const [bx, by, br] of blobs) {
      const rr = br - layer * 1.6;
      if (rr <= 0) continue;
      ctx.beginPath(); ctx.arc(Math.round(bx - layer * 0.8), Math.round(by - layer * 1.2), rr, 0, Math.PI * 2); ctx.fill();
    }
  }
  // granulado pixel
  const img = ctx.getImageData(0, 0, 40, 40);
  for (let i = 0; i < img.data.length; i += 4) {
    if (img.data[i + 3] > 0) { img.data[i + 3] = 255; if (r() < 0.08) { img.data[i] *= 0.8; img.data[i + 1] *= 0.8; img.data[i + 2] *= 0.8; } }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// alho (dinâmico)
export function drawGarlic(ctx, x, y, t) {
  px(ctx, x + 7, y, '#5a6a3a', 1, 4);
  const bulbs = [[3, 6], [8, 4], [11, 8], [5, 10], [9, 11]];
  for (const [bx, by] of bulbs) {
    px(ctx, x + bx, y + by, '#c9bfa0', 4, 4);
    px(ctx, x + bx, y + by, '#eee6cf', 3, 3);
    px(ctx, x + bx + 1, y + by - 1, '#7a8a4a', 1, 1);
  }
  // odor
  const k = Math.floor(t * 4) % 3;
  ctx.fillStyle = 'rgba(170,200,120,0.35)';
  ctx.fillRect(x + 2 + k * 4, y + 1 - k, 1, 1);
  ctx.fillRect(x + 12 - k * 3, y + 3 - k, 1, 1);
}

export function drawPill(ctx, x, y, t) {
  const b = Math.round(Math.sin(t * 4) * 1);
  px(ctx, x + 5, y + 5 + b, '#1a1a1a', 6, 8);
  px(ctx, x + 6, y + 6 + b, '#d8d0c0', 4, 6);
  px(ctx, x + 6, y + 4 + b, '#b8323a', 4, 2);
  px(ctx, x + 7, y + 8 + b, '#8a4a8a', 2, 2);
  ctx.fillStyle = 'rgba(255,230,255,0.25)'; ctx.fillRect(x + 4, y + 3 + b, 8, 11);
}

export function drawBottleItem(ctx, x, y, t) {
  const b = Math.round(Math.sin(t * 4 + 1) * 1);
  px(ctx, x + 7, y + 3 + b, '#2a4a30', 2, 3);
  px(ctx, x + 6, y + 6 + b, '#3a6a44', 4, 7);
  px(ctx, x + 6, y + 6 + b, '#6aa070', 1, 5);
  px(ctx, x + 6, y + 13 + b, '#1e3622', 4, 1);
}

// carro da Lenda (perua) — 48x22, virado para a esquerda
export function makeWagon() {
  const c = makeCanvas(48, 22);
  const ctx = c.getContext('2d');
  px(ctx, 3, 1, '#121212', 8, 3); px(ctx, 34, 1, '#121212', 8, 3);
  px(ctx, 3, 18, '#121212', 8, 3); px(ctx, 34, 18, '#121212', 8, 3);
  px(ctx, 1, 3, '#4e5a40', 46, 16);
  px(ctx, 1, 3, '#2a3022', 46, 1); px(ctx, 1, 18, '#2a3022', 46, 1);
  px(ctx, 14, 3, '#7a5a3a', 32, 2); px(ctx, 14, 17, '#7a5a3a', 32, 2); // madeira lateral
  px(ctx, 10, 5, '#2c3a44', 5, 12); // para-brisa
  px(ctx, 15, 5, '#5a6648', 28, 12); // teto
  for (let i = 18; i < 42; i += 6) px(ctx, i, 5, '#3e4832', 1, 12); // bagageiro
  px(ctx, 43, 5, '#2c3a44', 3, 12);
  px(ctx, 1, 4, '#e8dc9a', 2, 3); px(ctx, 1, 15, '#e8dc9a', 2, 3); // faróis
  // caixas de alho no bagageiro
  px(ctx, 24, 8, '#d8cfb0', 4, 3); px(ctx, 30, 10, '#d8cfb0', 3, 3); px(ctx, 36, 7, '#8a6d45', 4, 4);
  return c;
}

// ---------------------------------------------------------------------------
// ÍCONES DA HUD
const ICONS = {
  pill: { g: ['....oo..', '...owwo.', '..owwwo.', '.orrwo..', 'orrro...', 'orro....', '.oo.....'], p: { o: '#0b0d14', w: '#e8e0d0', r: '#b8323a' } },
  bottle: { g: ['..oo..', '..gg..', '..oo..', '.oggo.', 'oggggo', 'ogGggo', 'ogGggo', 'oggggo', '.oooo.'], p: { o: '#0b0d14', g: '#3a6a44', G: '#7ab080' } },
  sun: { g: ['....y....', '.y.....y.', '...yyy...', '..yYYYy..', 'y.yYYYy.y', '..yYYYy..', '...yyy...', '.y.....y.', '....y....'], p: { y: '#e8b84a', Y: '#fff0b0' } },
  moon: { g: ['...mmm...', '..mMmm...', '.mMm.....', '.mM......', '.mM......', '.mMm.....', '..mMmm...', '...mmm...'], p: { m: '#b8c4d8', M: '#e8eef8' } },
  skin: { g: ['.oo.oo.', 'orroRro', 'orrrrro', 'orrrrro', '.orrro.', '..oro..', '...o...'], p: { o: '#0b0d14', r: '#a83a3a', R: '#e07070' } },
  eye: { g: ['...ooooo...', '.oowwwwwoo.', 'owwwoooowwo', 'owwooeoowwo', 'owwwoooowwo', '.oowwwwwoo.', '...ooooo...'], p: { o: '#0b0d14', w: '#e8e0d0', e: '#c0392b' } },
  person: { g: ['..ooo..', '.ossso.', '.ossso.', '..ooo..', '.ooooo.', 'ottttto', 'ottttto', '.otTto.', '.oo.oo.'], p: { o: '#0b0d14', s: '#cdc4cf', t: '#6a7a8a', T: '#4a5a6a' } },
  stake: { g: ['.y.', '.w.', '.w.', '.w.', '.w.', '.w.', '.W.', '..W'], p: { y: '#c8a060', w: '#8a6a44', W: '#5a4028' } },
  hand: { g: ['..o.o...', '.owowo..', '.owowowo', 'owwwwwwo', 'owwwwwwo', '.owwwwo.', '..oooo..'], p: { o: '#0b0d14', w: '#e8e0d0' } },
};

export function makeIcons() {
  const out = {};
  for (const [k, v] of Object.entries(ICONS)) out[k] = gridToCanvas(v.g.map(r => r.padEnd(v.g[0].length, '.')), v.p);
  return out;
}

// granulação de filme (pré-gerada)
export function makeGrain(w, h) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = Math.random() < 0.5 ? 10 : 0;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function makeVignette(w, h, strength = 0.75) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  return c;
}
