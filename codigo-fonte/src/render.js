// Renderização: camada estática, entidades, iluminação e HUD.
import { T, PAL, makeCanvas, drawFloor, drawWall, drawWindow, drawDoorway, drawFurniture, drawToca, makeCanopy, drawGarlic, drawPill, drawBottleItem, HOUSE_SIDINGS, makeIcons, makeGrain, makeVignette, makeWagon, makeLying } from './sprites.js';
import { TILE } from './world.js';

export const VW = 480, VH = 270;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Renderer {
  constructor(ctx, font) {
    this.ctx = ctx; this.font = font;
    this.icons = makeIcons();
    this.grain = makeGrain(VW, VH);
    this.vignette = makeVignette(VW, VH, 0.7);
    this.vignetteHard = makeVignette(VW, VH, 0.95);
    this.wagon = makeWagon();
    this.dark = makeCanvas(VW, VH); this.dctx = this.dark.getContext('2d');
    this.lightC = makeCanvas(VW, VH); this.lctx = this.lightC.getContext('2d');
    this.cellC = makeCanvas(64, 40); this.cctx = this.cellC.getContext('2d');
    this.sunC = makeCanvas(64, 40); this.sctx = this.sunC.getContext('2d');
    this.lyingCache = new Map();
  }
  lying(pal, staked) {
    const k = JSON.stringify(pal) + staked;
    let c = this.lyingCache.get(k);
    if (!c) { c = makeLying(pal, staked); this.lyingCache.set(k, c); }
    return c;
  }
  // -------------------------------------------------------------- estático
  buildStatic(world, cfg) {
    const W = world.W, H = world.H;
    const c = makeCanvas(W * T, H * T);
    const ctx = c.getContext('2d');
    const sidingOf = (x, y) => {
      for (let k = 1; k <= 3; k++) {
        const h = world.houseAt(x, y - k);
        if (h >= 0) return HOUSE_SIDINGS[(h + (cfg.siding || 0)) % HOUSE_SIDINGS.length];
        if (!world.isWallish(x, y - k)) break;
      }
      for (const dx of [-1, 1, -2, 2]) { const h = world.houseAt(x + dx, y - 1); if (h >= 0) return HOUSE_SIDINGS[(h + (cfg.siding || 0)) % HOUSE_SIDINGS.length]; }
      return HOUSE_SIDINGS[(cfg.siding || 0) % HOUSE_SIDINGS.length];
    };
    this.faceKind = new Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = world.idx(x, y), ch = world.ch[i], p = world.prop(x, y);
      const px = x * T, py = y * T, seed = i * 7 + 13;
      if (p.wall) {
        const below = !world.isWallish(x, y + 1);
        const kind = below ? (world.indoor[world.idx(x, Math.min(H - 1, y + 1))] ? 'paper' : sidingOf(x, y)) : null;
        this.faceKind[i] = kind;
        if (p.win) continue; // dinâmica
        if (ch === 'w') { drawFurniture(ctx, 'w', px, py, {}, seed); if (below) { const f = kind === 'paper' ? null : kind; if (f) { ctx.fillStyle = f.base; ctx.fillRect(px, py + 14, T, 2); } } continue; }
        if (ch === 'X') { drawFurniture(ctx, 'X', px, py, {}, seed); continue; }
        drawWall(ctx, px, py, below, kind, !world.isWallish(x, y - 1), seed);
        continue;
      }
      drawFloor(ctx, world.base[i] === 'door' ? 'wood' : world.base[i], px, py, seed);
      if (p.door) {
        const d = world.doors.find(d => d.x === x && d.y === y);
        drawDoorway(ctx, px, py, d ? d.orient : 'h');
      }
      if (p.furn || p.tree || ch === 'Y') {
        const nb = { l: world.c(x - 1, y) === ch, r: world.c(x + 1, y) === ch, u: world.c(x, y - 1) === ch, d: world.c(x, y + 1) === ch };
        drawFurniture(ctx, ch, px, py, nb, seed);
      }
      if (ch === 'r') { // pérgola: ripas de madeira
        ctx.fillStyle = 'rgba(60,40,24,0.85)';
        for (let k = 1; k < 16; k += 4) ctx.fillRect(px, py + k, T, 2);
        ctx.fillStyle = 'rgba(110,80,50,0.6)';
        for (let k = 1; k < 16; k += 4) ctx.fillRect(px, py + k, T, 1);
        if (world.c(x - 1, y) !== 'r' && world.c(x, y - 1) !== 'r') { ctx.fillStyle = '#3a2818'; ctx.fillRect(px, py, 3, 3); }
        if (world.c(x + 1, y) !== 'r' && world.c(x, y + 1) !== 'r') { ctx.fillStyle = '#3a2818'; ctx.fillRect(px + 13, py + 13, 3, 3); }
      }
      if (ch === 'l') { // poste/tocha
        ctx.fillStyle = '#2a2a2e'; ctx.fillRect(px + 6, py + 4, 4, 11);
        ctx.fillStyle = '#4a4a4e'; ctx.fillRect(px + 5, py + 2, 6, 3);
      }
    }
    // sombra de contato sob paredes com face (profundidade)
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W; x++) {
      if (world.isWallish(x, y) && !world.isWallish(x, y + 1)) ctx.fillRect(x * T, (y + 1) * T, T, 2);
    }
    this.static = c;
    this.canopies = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (world.c(x, y) === 'Y') this.canopies.push({ x, y, c: makeCanopy(x * 31 + y * 17) });
  }

  // -------------------------------------------------------------- personagem
  drawChar(ctx, spr, e, cam, opts = {}) {
    let frame = 0;
    const view = e.dir === 'left' ? 'left' : e.dir === 'right' ? 'right' : e.dir === 'up' ? 'up' : 'down';
    const frames = spr[view];
    if (e.moving) {
      const k = Math.floor(e.anim) % 4;
      frame = (view === 'left' || view === 'right') ? (k % 2 === 0 ? 1 : 0) : [1, 0, 2, 0][k];
    }
    const bob = e.moving && frame === 0 ? -1 : 0;
    const sx = Math.round(e.x * T - 8 - cam.x), sy = Math.round(e.y * T - 19 - cam.y) + bob + (opts.kneel ? 3 : 0);
    // sombra
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(sx + 4, Math.round(e.y * T - cam.y) - 1, 8, 2); ctx.fillRect(sx + 3, Math.round(e.y * T - cam.y), 10, 1);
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
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH);
    ctx.drawImage(this.static, cx, cy, VW, VH, 0, 0, VW, VH);
    const c = { x: cx, y: cy };
    const tx0 = Math.max(0, Math.floor(cx / T) - 1), ty0 = Math.max(0, Math.floor(cy / T) - 1);
    const tx1 = Math.min(W.W - 1, Math.ceil((cx + VW) / T) + 1), ty1 = Math.min(W.H - 1, Math.ceil((cy + VH) / T) + 2);
    // janelas
    for (const w of W.windows) {
      if (w.x < tx0 || w.x > tx1 || w.y < ty0 || w.y > ty1) continue;
      const sunlit = !S.cfg.night && W.sunInfo && W.sunInfo.strength > 0.2;
      drawWindow(ctx, w.x * T - cx, w.y * T - cy, w.hasFace, this.faceKind[W.idx(w.x, w.y)] || 'paper', w.open, sunlit, w.orient);
      if (w.swing > 0) { w.swing -= 0.03; ctx.fillStyle = `rgba(255,255,255,${(w.swing * 0.2).toFixed(2)})`; ctx.fillRect(w.x * T - cx, w.y * T - cy, T, T); }
    }
    // tocas
    for (const t of W.tocas) drawToca(ctx, t.x * T - cx, t.y * T - cy, t.indoor, S.time);
    // ponto de evacuação
    if (S.cfg.evac) {
      const e = S.cfg.evac;
      const a = 0.18 + 0.08 * Math.sin(S.time * 2);
      ctx.strokeStyle = `rgba(140,220,170,${a})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(e.x * T - cx, e.y * T - cy, e.r * T, 0, Math.PI * 2); ctx.stroke();
    }
    // alho
    for (let y = ty0; y <= ty1; y++) for (let x = tx0; x <= tx1; x++) if (W.garlic[W.idx(x, y)]) drawGarlic(ctx, x * T - cx, y * T - cy, S.time);
    // esconderijos sendo abertos
    for (const sp of W.spots) if (sp.opening) {
      const [tx, ty] = sp.tiles[0];
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      if (sp.type === 'closet') ctx.fillRect(tx * T - cx + 6, ty * T - cy + 6, 4, 10);
      else ctx.fillRect(tx * T - cx + 1, ty * T - cy + 12, 14, 3);
    }
    // itens
    for (const it of S.items) if (!it.taken) (it.kind === 'p' ? drawPill : drawBottleItem)(ctx, it.x * T - 8 - cx, it.y * T - 8 - cy, S.time);
    // adormecidos no chão
    for (const s of S.sleepers) {
      if (s.state === 'sleep' || s.state === 'staked') {
        const img = this.lying(s.pal, s.state === 'staked');
        const br = s.state === 'sleep' && Math.sin(S.time * 1.4 + s.breath) > 0.7 ? -1 : 0;
        ctx.drawImage(img, Math.round(s.x * T - 8 - cx), Math.round(s.y * T - 7 - cy) + br);
      }
    }
    // entidades (ordenadas por y)
    const ents = [];
    const P = S.player;
    if (P && !P.hidden) ents.push({ y: P.y, f: () => this.drawPlayer(ctx, S, c) });
    if (S.neville && S.neville.state !== 'gone') {
      const N = S.neville;
      ents.push({ y: N.y, f: () => this.drawNeville(ctx, S, c) });
    }
    if (S.car && S.car.state !== 'gone' && S.car.state !== 'wait') ents.push({ y: S.car.y + 0.5, f: () => this.drawCar(ctx, S, c) });
    for (const n of S.npcs) ents.push({ y: n.y, f: () => this.drawChar(ctx, n.spr, n, c) });
    ents.sort((a, b) => a.y - b.y);
    for (const e of ents) e.f();
    // olhos no esconderijo
    if (P && P.hidden) {
      const sp = P.hidden; const [tx, ty] = sp.tiles[0];
      const blink = Math.sin(S.time * 0.9) > 0.95;
      if (!blink) {
        ctx.fillStyle = '#e04848';
        const ex = Math.round(sp.x * T - cx), ey = Math.round((sp.type === 'closet' ? ty * T + 9 : sp.y * T + 4) - cy);
        ctx.fillRect(ex - 3, ey, 1, 1); ctx.fillRect(ex + 1, ey, 1, 1);
      }
    }
    // garrafas
    for (const b of S.bottles) if (!b.done) {
      const bx = b.x * T - cx, by = b.y * T - cy;
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(Math.round(bx) - 2, Math.round(by), 4, 2);
      ctx.fillStyle = '#4a8a54'; ctx.fillRect(Math.round(bx) - 1, Math.round(by - b.h * T) - 3, 3, 5);
      ctx.fillStyle = '#9ad0a0'; ctx.fillRect(Math.round(bx) - 1, Math.round(by - b.h * T) - 3, 1, 2);
    }
    // partículas
    for (const p of S.particles.list) {
      ctx.globalAlpha = clamp(p.life / (p.max || 1), 0, 1) * (p.a || 1);
      ctx.fillStyle = p.c;
      ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), p.s || 1, p.s || 1);
    }
    ctx.globalAlpha = 1;
    // copas das árvores
    for (const cp of this.canopies) {
      const px = cp.x * T + 8 - 20 - cx, py = cp.y * T + 2 - 20 - cy;
      if (px < -40 || py < -40 || px > VW || py > VH) continue;
      let a = 1;
      if (P && Math.hypot(P.x - (cp.x + 0.5), P.y - (cp.y + 0.2)) < 1.4) a = 0.55;
      ctx.globalAlpha = a; ctx.drawImage(cp.c, Math.round(px), Math.round(py)); ctx.globalAlpha = 1;
    }
    // ------------------------------------------------------------ luz
    this.drawLighting(S, c, tx0, ty0, tx1, ty1);
    // ------------------------------------------------------------ sobreposições
    this.drawRings(ctx, S, c);
    this.drawSleeperLabels(ctx, S, c);
    this.drawBubbles(ctx, S, c);
    for (const ft of S.floatTexts) {
      ctx.globalAlpha = clamp(ft.life, 0, 1);
      this.font.draw(ctx, ft.text, ft.x * T - cx, ft.y * T - cy - (1.6 - ft.life) * 8, ft.color, { align: 'center', outline: '#0b0d14' });
    }
    ctx.globalAlpha = 1;
    // pós
    if (S.flashT > 0) { ctx.globalAlpha = clamp(S.flashT, 0, 1) * 0.6; ctx.fillStyle = S.flashC; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    ctx.drawImage(P && P.hidden ? this.vignetteHard : this.vignette, 0, 0);
    if (P && S.cfg.lucidity && P.lucid < 25) {
      const k = 1 - P.lucid / 25;
      ctx.fillStyle = `rgba(40,10,60,${(0.15 + 0.3 * k * (0.7 + 0.3 * Math.sin(S.time * 2))).toFixed(3)})`; ctx.fillRect(0, 0, VW, VH);
    }
    if (P && P.exposure > 0.04) {
      const k = clamp(P.exposure, 0, 1);
      ctx.fillStyle = `rgba(255,${200 - k * 80},140,${(0.08 + 0.18 * k * (0.6 + 0.4 * Math.random())).toFixed(3)})`; ctx.fillRect(0, 0, VW, VH);
      const g = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.3, VW / 2, VH / 2, VH * 0.8);
      g.addColorStop(0, 'rgba(255,80,40,0)'); g.addColorStop(1, `rgba(255,80,40,${(0.35 * k).toFixed(3)})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
    }
    if (P && P.skin < 50) {
      const g = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.4, VW / 2, VH / 2, VH * 0.9);
      g.addColorStop(0, 'rgba(120,0,0,0)'); g.addColorStop(1, `rgba(120,0,0,${((50 - P.skin) / 50 * 0.6).toFixed(3)})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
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
    // lanterna na mão
    const hx = sx + 8 + Math.round(Math.cos(N.look) * 6), hy = sy + 13 + Math.round(Math.sin(N.look) * 3);
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(hx - 1, hy - 1, 3, 3);
    ctx.fillStyle = '#fff0b8'; ctx.fillRect(hx + Math.round(Math.cos(N.look)), hy + Math.round(Math.sin(N.look)), 1, 1);
    // marreta quando crava
    if (N.task && N.task.type === 'stake' && N.task.phase === 1) {
      const up = (N.task.t % 0.7) < 0.35;
      ctx.fillStyle = '#5a4028'; ctx.fillRect(sx + 11, sy + (up ? 2 : 8), 1, 6);
      ctx.fillStyle = '#6a6a6a'; ctx.fillRect(sx + 9, sy + (up ? 0 : 6), 5, 3);
    }
    // olho de detecção
    if (N.detect > 0.02 || N.state === 'chase') {
      const eye = this.icons.eye;
      const ex = sx + 8 - 5, ey = sy - 10;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(eye, ex, ey);
      const f = N.state === 'chase' ? 1 : N.detect;
      ctx.fillStyle = N.state === 'chase' ? '#ff3030' : f > 0.33 ? '#e8a030' : '#e8e0d0';
      ctx.fillRect(ex, ey + 8, Math.round(11 * f), 2);
      ctx.globalAlpha = 1;
    }
  }
  drawCar(ctx, S, c) {
    const car = S.car;
    const x = Math.round(car.x * T - 24 - c.x), y = Math.round(car.y * T - 11 - c.y);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 2, y + 18, 46, 5);
    ctx.drawImage(this.wagon, x, y);
  }

  drawLighting(S, c, tx0, ty0, tx1, ty1) {
    const W = S.world, cfg = S.cfg;
    const night = !!cfg.night;
    const hour = S.hour;
    const sunS = W.sunInfo ? W.sunInfo.strength : 0;
    // grade de células visíveis (8px)
    const cx0 = Math.floor(c.x / 8) - 1, cy0 = Math.floor(c.y / 8) - 1;
    const cw = Math.ceil(VW / 8) + 3, ch = Math.ceil(VH / 8) + 3;
    if (this.cellC.width !== cw || this.cellC.height !== ch) { this.cellC.width = this.sunC.width = cw; this.cellC.height = this.sunC.height = ch; }
    const img = this.cctx.createImageData(cw, ch);
    const simg = this.sctx.createImageData(cw, ch);
    const W2 = W.W * 2, H2 = W.H * 2;
    // tom do céu por hora
    let skyR = 255, skyG = 226, skyB = 160;
    if (hour < 8) { const k = (8 - hour) / 2; skyR = 255; skyG = 190 - 40 * k; skyB = 120 - 30 * k; }
    else if (hour > 16) { const k = clamp((hour - 16) / 2, 0, 1); skyR = 255; skyG = 200 - 90 * k; skyB = 140 - 70 * k; }
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      let gx = cx0 + x, gy = cy0 + y;
      const o = (y * cw + x) * 4;
      if (gx < 0 || gy < 0 || gx >= W2 || gy >= H2) { img.data[o + 3] = 255; continue; }
      let tx = gx >> 1, ty = gy >> 1;
      let sampleY = gy, faceless = false;
      // paredes com face copiam a luz do tile logo abaixo (a face está virada para o sul)
      if (W.prop(tx, ty).wall) {
        if (!W.isWallish(tx, ty + 1) && ty + 1 < W.H) { ty = ty + 1; sampleY = ty * 2; }
        else faceless = true;
      }
      const indoor = W.indoor[W.idx(tx, ty)];
      const lit = W.sun && !faceless ? W.sun[sampleY * W2 + gx] : 0;
      let a, r = 6, g = 10, b = 28;
      if (faceless) { a = night ? 0.8 : 0.5; }
      else if (night) { a = indoor ? 0.78 : 0.6; r = 4; g = 8; b = 26; }
      else if (indoor) { a = lit ? 0.04 : 0.64 - 0.1 * (1 - sunS); }
      else { a = lit ? 0.0 : 0.36; r = 14; g = 22; b = 48; a += (1 - sunS) * 0.35; }
      img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = Math.round(a * 255);
      if (!night && lit && sunS > 0) {
        simg.data[o] = skyR; simg.data[o + 1] = skyG; simg.data[o + 2] = skyB;
        simg.data[o + 3] = Math.round((indoor ? 0.62 : 0.3) * sunS * 255);
      }
    }
    this.cctx.putImageData(img, 0, 0);
    this.sctx.putImageData(simg, 0, 0);
    const offX = cx0 * 8 - c.x, offY = cy0 * 8 - c.y;
    const d = this.dctx;
    d.globalCompositeOperation = 'source-over';
    d.clearRect(0, 0, VW, VH);
    d.imageSmoothingEnabled = true;
    d.drawImage(this.cellC, 0, 0, cw, ch, offX - 4, offY - 4, cw * 8, ch * 8);
    // cortes de luz (destination-out)
    d.globalCompositeOperation = 'destination-out';
    const P = S.player;
    if (P) {
      const r = night ? 3.5 : 3.0;
      const g = d.createRadialGradient(P.x * T - c.x, P.y * T - 6 - c.y, 0, P.x * T - c.x, P.y * T - 6 - c.y, r * T);
      g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      d.fillStyle = g; d.fillRect(0, 0, VW, VH);
    }
    for (const L of S.lights) {
      const lx = L.x * T - c.x, ly = L.y * T - c.y;
      const fl = L.flicker ? (0.85 + Math.random() * 0.15) : 1;
      const g = d.createRadialGradient(lx, ly, 0, lx, ly, L.r * T * fl);
      g.addColorStop(0, `rgba(0,0,0,${L.a || 0.9})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      d.fillStyle = g; d.fillRect(lx - L.r * T, ly - L.r * T, L.r * T * 2, L.r * T * 2);
    }
    // lanterna da Lenda
    const N = S.neville;
    let poly = null;
    if (N && N.state !== 'gone') {
      poly = this.flashPoly(S, N);
      const ex = N.x * T - c.x, ey = (N.y - 0.35) * T - c.y;
      const indoorN = W.isIndoor(N.x, N.y);
      const strength = (S.nevilleVisible ? 1 : 0.45) * (indoorN || night ? 1 : 0.35);
      const g = d.createRadialGradient(ex, ey, 0, ex, ey, N.range * T);
      g.addColorStop(0, `rgba(0,0,0,${0.95 * strength})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      d.fillStyle = g;
      d.beginPath(); d.moveTo(ex, ey); for (const [x, y] of poly) d.lineTo(x * T - c.x, y * T - c.y); d.closePath(); d.fill();
    }
    d.globalCompositeOperation = 'source-over';
    // aplica escuridão
    const ctx = this.ctx;
    ctx.drawImage(this.dark, 0, 0);
    // luz do sol (aditiva)
    if (!night && sunS > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.sunC, 0, 0, cw, ch, offX - 4, offY - 4, cw * 8, ch * 8);
      ctx.restore();
      ctx.imageSmoothingEnabled = false;
    }
    // brilho quente das luzes
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const L of S.lights) {
      if (!L.glow) continue;
      const lx = L.x * T - c.x, ly = L.y * T - c.y;
      const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, L.r * T * 0.8);
      g.addColorStop(0, L.glow); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(lx - L.r * T, ly - L.r * T, L.r * T * 2, L.r * T * 2);
    }
    if (poly) {
      const ex = N.x * T - c.x, ey = (N.y - 0.35) * T - c.y;
      const indoorN = W.isIndoor(N.x, N.y);
      const k = (S.nevilleVisible ? 1 : 0.5) * (indoorN || night ? 0.26 : 0.07);
      const g = ctx.createRadialGradient(ex, ey, 0, ex, ey, N.range * T);
      g.addColorStop(0, `rgba(255,236,170,${k})`); g.addColorStop(0.7, `rgba(255,220,140,${k * 0.5})`); g.addColorStop(1, 'rgba(255,220,140,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(ex, ey); for (const [x, y] of poly) ctx.lineTo(x * T - c.x, y * T - c.y); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
    // gradação de cor por hora
    if (!night) {
      let tint = null;
      if (hour < 8) tint = `rgba(255,150,80,${(0.1 * (8 - hour) / 2).toFixed(3)})`;
      else if (hour > 15.5) tint = `rgba(255,90,40,${(0.16 * clamp((hour - 15.5) / 2.5, 0, 1)).toFixed(3)})`;
      if (tint) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = tint; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
    } else {
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(60,90,200,0.18)'; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    }
  }
  flashPoly(S, N) {
    const W = S.world, out = [];
    const ex = N.x, ey = N.y - 0.35;
    const n = 26;
    for (let i = 0; i <= n; i++) {
      const a = N.look - N.half + (2 * N.half) * i / n;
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
      ctx.strokeStyle = r.c; ctx.lineWidth = 1;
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
    const P = S.player; if (!P) return;
    for (const n of S.npcs) {
      if (!n.name || n === S.jailed || n.shout || (n.bubble && n.bubbleT > 0)) continue;
      const d = Math.hypot(n.x - P.x, n.y - P.y);
      if (d > 3) continue;
      ctx.globalAlpha = clamp((3 - d) / 1, 0, 1);
      this.font.draw(ctx, n.name, n.x * T - c.x, n.y * T - c.y - 32, '#9ad0b0', { align: 'center', outline: '#0b0d14' });
      ctx.globalAlpha = 1;
    }
    for (const s of S.sleepers) {
      if (s.state !== 'sleep' && s.state !== 'staked') continue;
      const d = Math.hypot(s.x - P.x, s.y - P.y);
      if (d > 2.6) continue;
      ctx.globalAlpha = clamp((2.6 - d) / 1, 0, 1);
      this.font.draw(ctx, s.state === 'staked' ? s.name + ' †' : s.name, s.x * T - c.x, s.y * T - c.y - 20, s.state === 'staked' ? '#c05050' : '#b9b0a0', { align: 'center', outline: '#0b0d14' });
      ctx.globalAlpha = 1;
    }
  }
  drawBubbles(ctx, S, c) {
    const list = [];
    if (S.neville && S.neville.bubble && S.neville.bubbleT > 0 && S.neville.state !== 'gone') {
      const N = S.neville, d = Math.hypot(N.x - S.player.x, N.y - S.player.y);
      if (S.nevilleVisible || d < 15) list.push({ e: N, muffled: !S.nevilleVisible, color: '#f0e6c8' });
    }
    for (const n of S.npcs) if (n.bubble && n.bubbleT > 0) list.push({ e: n, muffled: false, color: n.bubbleColor || '#d8d0d8' });
    for (const b of list) {
      const e = b.e;
      const text = b.muffled ? '(' + e.bubble + ')' : e.bubble;
      const w = this.font.measure(text) + 6;
      let x = Math.round(e.x * T - c.x - w / 2), y = Math.round(e.y * T - c.y - 40);
      x = clamp(x, 2, VW - w - 2); y = clamp(y, 2, VH - 16);
      ctx.globalAlpha = clamp(e.bubbleT, 0, 1) * (b.muffled ? 0.75 : 1);
      ctx.fillStyle = b.muffled ? 'rgba(20,22,34,0.75)' : 'rgba(12,13,20,0.88)';
      ctx.fillRect(x, y, w, 13);
      ctx.fillStyle = b.muffled ? '#555a70' : '#8a8070'; ctx.fillRect(x, y + 13, w, 1);
      this.font.draw(ctx, text, x + 3, y + 1, b.muffled ? '#a0a4b8' : b.color);
      ctx.globalAlpha = 1;
    }
  }
}
