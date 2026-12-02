// Cena de jogo: junta mundo, entidades, regras do dia, HUD e telas de vitória/derrota.
import { World } from './world.js';
import { Player, Neville, Sleeper, Car, Wanderer, Particles, clamp } from './entities.js';
import { VW, VH } from './render.js';
import { T, CHAR_PALS, crowdPal, makeCharacter } from './sprites.js';
import { sound } from './audio.js';

const DIFF = {
  normal: { sun: 1, detect: 1, search: 1, speed: 1, lucid: 1 },
  historia: { sun: 0.55, detect: 0.6, search: 0.7, speed: 0.88, lucid: 0.7 },
};

const fmtHour = (h) => {
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 5) * 5;
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
};

export class PlayScene {
  constructor(game, cfg, opts = {}) {
    this.game = game; this.cfg = cfg; this.input = game.input; this.font = game.font; this.R = game.renderer;
    this.diff = DIFF[game.settings.difficulty] || DIFF.normal;
    this.opts = opts;
    this.world = new World(cfg.map, cfg);
    this.R.buildStatic(this.world, cfg);
    this.sprites = game.sprites;
    this.time = 0; this.elapsed = 0; this.timeRunning = 1;
    this.hour = cfg.startHour;
    this.secPerHour = cfg.duration / Math.max(0.01, (cfg.endHour - cfg.startHour));
    this.particles = new Particles();
    this.rings = []; this.floatTexts = []; this.bottles = []; this.lights = (cfg.lights || []).map(l => ({ ...l }));
    this.flags = {}; this.stats = { saved: [], lost: [], pills: 0, hides: 0, curtains: 0, throws: 0, seenTime: 0, heard: 0, chases: 0 };
    this.hints = []; this.hintCur = null; this.toasts = [];
    this.cam = { x: 0, y: 0, shake: 0 };
    this.flashT = 0; this.flashC = '#fff';
    this.paused = false; this.pauseSel = 0; this.over = null; this.won = null;
    this.npcs = [];
    const W = this.world;
    // jogadora
    const ps = W.specials.P[0] || { x: 2, y: 2 };
    this.player = new Player(this, ps.x + 0.5, ps.y + 0.5);
    this.player.pills = cfg.startPills || 0; this.player.bottles = cfg.startBottles || 0;
    if (opts.debugPos) { this.player.x = opts.debugPos[0]; this.player.y = opts.debugPos[1]; }
    // adormecidos
    this.sleepers = W.specials.z.map((p, i) => new Sleeper(p.x, p.y, (cfg.sleepers || [])[i] || { name: 'Desconhecido' }, crowdPal(i * 2 + (cfg.palOffset || 0))));
    // itens
    this.items = [...W.specials.p.map(p => ({ kind: 'p', x: p.x + 0.5, y: p.y + 0.5 })), ...W.specials.g.map(p => ({ kind: 'g', x: p.x + 0.5, y: p.y + 0.5 }))];
    // carro e Lenda
    this.neville = null; this.car = null;
    if (W.specials.N.length) this.car = new Car(this, W.specials.N[0].x, W.specials.N[0].y);
    // NPCs
    W.specials.Z.forEach((p, i) => this.npcs.push(this.makeNpc(p, i % 2 ? 'dead2' : 'dead1', { radius: 3.5, speed: 0.6 })));
    W.specials.C.forEach(p => { const n = this.makeNpc(p, 'cortman', { radius: 1.5, speed: 0.7, shout: cfg.cortmanLines, name: 'Cortman' }); n.bubbleColor = '#ffb0a0'; this.npcs.push(n); });
    W.specials.Q.forEach((p, i) => this.npcs.push(this.makeNpc(p, null, { still: true, face: cfg.crowdFace || 'up', pal: crowdPal(i + 3) })));
    if (cfg.init) cfg.init(this);
    this.updateCamera(1);
    W.updateSun(this.hour, cfg.night);
    sound.setAmbient(cfg.night ? 'night' : 'day');
    sound.playMusic(cfg.music || (cfg.night ? null : 'day'));
    if (!cfg.music && cfg.night) sound.stopMusic();
    sound.setDrone(cfg.night ? 0.3 : 0.6);
    this.introT = 3.2;
    if (cfg.objective) this.objective = cfg.objective;
  }
  makeNpc(p, palKey, opts) {
    const pal = opts.pal || CHAR_PALS[palKey];
    const style = palKey && palKey.startsWith('dead') ? 'dead' : palKey === 'cortman' ? 'bald' : '';
    const key = JSON.stringify(pal) + style;
    if (!this.game.spriteCache[key]) this.game.spriteCache[key] = makeCharacter(pal, style);
    const n = new Wanderer(this, p.x, p.y, pal, opts);
    n.spr = this.game.spriteCache[key];
    return n;
  }
  // ------------------------------------------------------------ eventos
  hint(text, dur = 5.5) { if (this.hints.some(h => h.text === text) || (this.hintCur && this.hintCur.text === text)) return; this.hints.push({ text, dur, t: 0 }); }
  toast(text, color = '#e8e0d0', dur = 2.4) { this.toasts.push({ text, color, t: 0, dur }); if (this.toasts.length > 4) this.toasts.shift(); }
  floatText(x, y, text, color) { this.floatTexts.push({ x, y, text, color, life: 1.6 }); }
  flash(c, t = 0.3) { this.flashC = c; this.flashT = t; }
  shake(v) { this.cam.shake = Math.max(this.cam.shake, v); }
  ring(x, y, r, c, dur = 0.9, a = 0.6) { this.rings.push({ x, y, r, c, t: 0, dur, a }); }
  footRing(x, y) { if (!this.nevilleVisible) this.ring(x, y, 1.6, '#e8d8a0', 0.7, 0.55); }
  dust(x, y) { for (let i = 0; i < 3; i++) this.particles.add({ x: x * T + (Math.random() - 0.5) * 6, y: y * T, vx: (Math.random() - 0.5) * 10, vy: -Math.random() * 8, life: 0.4, max: 0.4, c: '#8a8070', a: 0.6 }); }
  smoke(x, y) {
    this.particles.add({ x: x * T + (Math.random() - 0.5) * 10, y: y * T - 4 - Math.random() * 12, vx: (Math.random() - 0.5) * 6, vy: -14 - Math.random() * 10, life: 0.8, max: 0.8, c: Math.random() < 0.3 ? '#ffb060' : '#c8c0b8', a: 0.8, drag: 1 });
  }
  shards(x, y) { for (let i = 0; i < 14; i++) { const a = Math.random() * Math.PI * 2, s = 20 + Math.random() * 50; this.particles.add({ x: x * T, y: y * T, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.6, life: 0.5, max: 0.5, c: Math.random() < 0.5 ? '#9ad0a0' : '#e8f0e8', drag: 5 }); } this.ring(x, y, 8.5, '#9ad0a0', 1.2, 0.7); }
  onNevilleArrive() {
    const W = this.world, car = this.car;
    this.neville = new Neville(this, car.doorX, car.doorY);
    this.neville.look = Math.PI / 2 * (car.doorY < car.y ? -1 : 1);
    const order = this.houseOrder();
    this.neville.planHouses(order);
    this.neville.say('arrive', true);
    if (this.cfg.onArrive) this.cfg.onArrive(this);
    if (!this.flags.arriveHint) { this.flags.arriveHint = 1; this.hint('Ele chegou. Fuja da lanterna. Esconda-se se ele chegar perto.', 6); }
  }
  onNevilleGone() {
    if (this.cfg.onGone) return this.cfg.onGone(this);
    if (this.cfg.winOn === 'neville_gone' || this.cfg.winOn === 'time') this.win('gone');
  }
  houseOrder() {
    const W = this.world;
    if (this.cfg.houseOrder) return this.cfg.houseOrder.map(([x, y]) => W.houseAt(x, y)).filter(h => h >= 0);
    const hs = W.houses.filter(h => h.exits.length && h.rooms.reduce((s, r) => s + r.area, 0) > 12).map(h => h.id);
    const out = []; let cx = this.car.doorX, cy = this.car.doorY;
    while (hs.length) {
      hs.sort((a, b) => {
        const da = Math.min(...W.houses[a].exits.map(e => Math.hypot(e.x - cx, e.y - cy)));
        const db = Math.min(...W.houses[b].exits.map(e => Math.hypot(e.x - cx, e.y - cy)));
        return da - db;
      });
      const h = hs.shift(); out.push(h);
      const e = W.houses[h].exits[0]; cx = e.x; cy = e.y;
    }
    return out;
  }
  onSaved(s) {
    this.stats.saved.push(s.name);
    this.toast(`${s.name} está a salvo nos túneis.`, '#9ad0b0', 3);
    this.ring(s.x, s.y, 2.5, '#9ad0b0', 1, 0.8);
    if (this.cfg.onSaved) this.cfg.onSaved(this, s);
  }
  onStaked(s) {
    this.stats.lost.push(s.name);
    this.toast(`A Lenda cravou a estaca em ${s.name}.`, '#e07070', 3.5);
    this.flash('#600', 0.35);
    if (this.cfg.onStaked) this.cfg.onStaked(this, s);
  }
  onPlayerDeath(cause) {
    if (cause === 'caught' && this.cfg.onCaught && this.cfg.onCaught(this)) { this.player.dead = null; this.player.surrendered = true; return; }
    this.over = { cause, t: 0, sel: 0 };
    sound.setChase(0); sound.setHeart(0); sound.setSizzle(0);
    if (cause === 'caught') { sound.caught(); this.shake(4); this.flash('#800', 0.8); }
    else if (cause === 'sun') { sound.burnHit(); this.flash('#fff2c0', 1); }
    else { sound.groan(0.6); }
  }
  win(how) {
    if (this.won || this.over) return;
    this.won = { how, t: 0 };
    sound.setChase(0); sound.setHeart(0); sound.setSizzle(0); sound.setEngine(0);
    if (!this.cfg.night) sound.dawn();
  }
  // ------------------------------------------------------------ loop
  update(dt) {
    const input = this.input;
    if (input.pressed('mute')) { const m = sound.toggleMute(); this.toast(m ? 'Som desligado (M)' : 'Som ligado', '#b9b0a0'); }
    if (this.over) return this.updateOver(dt);
    if (this.won) {
      this.won.t += dt;
      this.time += dt;
      this.particles.update(dt);
      if (this.won.t > 2.2) this.game.levelComplete(this);
      return;
    }
    if (input.pressed('pause')) { this.paused = !this.paused; this.pauseSel = 0; sound.ui(this.paused ? 'select' : 'back'); }
    if (this.paused) return this.updatePause();
    this.time += dt;
    this.introT -= dt;
    // relógio
    if (!this.cfg.freezeTime) {
      this.elapsed += dt * this.timeRunning;
      this.hour = Math.min(this.cfg.endHour, this.cfg.startHour + this.elapsed / this.secPerHour);
    }
    const W = this.world;
    W.updateSun(this.hour, this.cfg.night);
    // horários
    if (this.car && this.car.state === 'wait' && this.hour >= this.cfg.arriveHour) {
      this.car.arrive();
      this.toast('Um motor ao longe...', '#e8d8a0', 3);
    }
    if (this.cfg.hintsAt) for (const h of this.cfg.hintsAt) if (!h.done && this.hour >= h.hour) { h.done = true; this.hint(h.text, h.dur || 6); }
    // mouse no mundo
    this.mouseWorld = { x: (this.input.mouse.x + this.cam.x) / T, y: (this.input.mouse.y + this.cam.y) / T };
    this.player.update(dt, input);
    if (this.car) this.car.update(dt);
    if (this.neville) this.neville.update(dt);
    for (const n of this.npcs) n.update(dt);
    for (const b of this.bottles) b.update(dt);
    this.bottles = this.bottles.filter(b => !b.done || b.t < 1.05);
    // ruídos: anéis visuais para os da jogadora
    for (const n of W.noises) {
      if (n.t === 0 && n.show && n.src !== 'bottle' && n.r > 0) {
        const col = { run: '#e8e0d0', carry: '#c8b8a0', creak: '#b0a0c8', curtain: '#a8c8d8', groan: '#c090e0' }[n.src] || '#e8e0d0';
        this.ring(n.x, n.y, n.r, col, 0.8, 0.45);
      }
      n.t += dt;
    }
    W.noises = W.noises.filter(n => n.t < 0.6);
    this.particles.update(dt);
    for (const r of this.rings) r.t += dt;
    this.rings = this.rings.filter(r => r.t < r.dur);
    for (const f of this.floatTexts) f.life -= dt;
    this.floatTexts = this.floatTexts.filter(f => f.life > 0);
    for (const t of this.toasts) t.t += dt;
    this.toasts = this.toasts.filter(t => t.t < t.dur);
    if (!this.hintCur && this.hints.length) this.hintCur = this.hints.shift();
    if (this.hintCur) { this.hintCur.t += dt; if (this.hintCur.t > this.hintCur.dur) this.hintCur = null; }
    this.flashT -= dt;
    // poeira nos feixes de sol
    if (!this.cfg.night && Math.random() < 0.5) {
      const x = this.cam.x / T + Math.random() * VW / T, y = this.cam.y / T + Math.random() * VH / T;
      if (W.isIndoor(x, y) && W.sunCell(x, y) > 0) this.particles.add({ x: x * T, y: y * T, vx: (Math.random() - 0.5) * 3, vy: -1 - Math.random() * 2, life: 2.5, max: 2.5, c: '#fff0c8', a: 0.6 });
    }
    // visibilidade da Lenda para a jogadora
    const N = this.neville;
    if (N && N.state !== 'gone') {
      const P = this.player;
      const ex = P.hidden ? P.hidden.x : P.x, ey = (P.hidden ? P.hidden.y : P.y) - 0.3;
      const d = Math.hypot(N.x - ex, N.y - ey);
      const vis = d < 2.2 || (d < 18 && W.los(ex, ey, N.x, N.y - 0.4));
      this.nevilleVisible = vis;
      this.nevilleAlpha = 1;
      // coração e música
      const prox = clamp(1 - d / 10, 0, 1);
      sound.setHeart(P.dead ? 0 : Math.max(prox * 0.8, N.detect * 0.9, N.state === 'chase' ? 1 : 0));
      sound.setChase(N.state === 'chase' ? 1 : 0);
      if (N.state === 'chase' && sound.music !== 'chase') { }
    } else { this.nevilleVisible = false; sound.setHeart(0); sound.setChase(0); }
    // fim por tempo
    if (this.hour >= this.cfg.endHour && (this.cfg.winOn === 'time' || this.cfg.winOn === 'neville_gone')) {
      if (!this.neville || this.neville.state === 'gone' || this.cfg.winOn === 'time') this.win('time');
    }
    if (this.cfg.update) this.cfg.update(this, dt);
    this.updateCamera(dt);
  }
  updateCamera(dt) {
    const P = this.player, W = this.world;
    let tx = (P.hidden ? P.hidden.x : P.x) * T - VW / 2, ty = (P.hidden ? P.hidden.y : P.y) * T - VH / 2 - 8;
    if (this.cfg.camFocus) { const f = this.cfg.camFocus(this); if (f) { tx = f.x * T - VW / 2; ty = f.y * T - VH / 2; } }
    const mw = W.W * T, mh = W.H * T;
    tx = mw <= VW ? (mw - VW) / 2 : clamp(tx, 0, mw - VW);
    ty = mh <= VH ? (mh - VH) / 2 : clamp(ty, 0, mh - VH);
    const k = dt >= 1 ? 1 : 1 - Math.pow(0.0015, dt);
    this.cam.x += (tx - this.cam.x) * k; this.cam.y += (ty - this.cam.y) * k;
    this.cam.shake = Math.max(0, this.cam.shake - dt * 6);
    this.cam.x += (Math.random() - 0.5) * this.cam.shake; this.cam.y += (Math.random() - 0.5) * this.cam.shake;
  }
  updatePause() {
    const d = this.input.menuDelta();
    const items = ['Continuar', 'Reiniciar o dia', 'Menu principal'];
    if (d) { this.pauseSel = (this.pauseSel + d + items.length) % items.length; sound.ui('move'); }
    if (this.input.pressed('confirm') || this.input.pressed('interact')) {
      sound.ui('select');
      if (this.pauseSel === 0) this.paused = false;
      else if (this.pauseSel === 1) this.game.restartLevel();
      else this.game.toTitle();
    }
  }
  updateOver(dt) {
    this.over.t += dt; this.time += dt;
    this.particles.update(dt);
    if (this.neville) { this.neville.bubbleT -= dt; }
    if (this.over.t < 1.2) return;
    const d = this.input.menuDelta();
    if (d) { this.over.sel = (this.over.sel + d + 2) % 2; sound.ui('move'); }
    if (this.input.pressed('confirm') || this.input.pressed('interact')) {
      sound.ui('select');
      if (this.over.sel === 0) this.game.restartLevel(); else this.game.toTitle();
    }
  }
  // ------------------------------------------------------------ desenho
  draw(ctx) {
    this.R.draw(this);
    this.drawHUD(ctx);
    if (this.paused) this.drawPause(ctx);
    if (this.over) this.drawOver(ctx);
    if (this.won) {
      const k = clamp(this.won.t / 2, 0, 1);
      ctx.fillStyle = `rgba(0,0,0,${k})`; ctx.fillRect(0, 0, VW, VH);
      if (this.won.t > 0.4) this.font.draw(ctx, this.cfg.winText || (this.cfg.night ? '' : 'O sol se pôs.'), VW / 2, VH / 2 - 6, '#e8d8a0', { align: 'center', scale: 2 });
    }
  }
  drawBar(ctx, x, y, w, v, col, back = '#20202a') {
    ctx.fillStyle = '#0b0d14'; ctx.fillRect(x - 1, y - 1, w + 2, 6);
    ctx.fillStyle = back; ctx.fillRect(x, y, w, 4);
    ctx.fillStyle = col; ctx.fillRect(x, y, Math.round(w * clamp(v, 0, 1)), 4);
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x, y, Math.round(w * clamp(v, 0, 1)), 1);
  }
  drawHUD(ctx) {
    const F = this.font, P = this.player, I = this.R.icons, cfg = this.cfg;
    if (cfg.noHud) { this.drawPromptAndHints(ctx); return; }
    // painel esquerdo
    ctx.fillStyle = 'rgba(8,9,14,0.72)'; ctx.fillRect(4, 4, 104, cfg.lucidity ? 44 : 32);
    ctx.drawImage(cfg.night ? I.moon : I.sun, 8, 7);
    F.draw(ctx, cfg.night && !cfg.showClock ? 'NOITE' : fmtHour(this.hour), 21, 6, '#e8e0d0');
    F.draw(ctx, cfg.title, 104, 6, '#8a8070', { align: 'right' });
    // arco do dia
    if (!cfg.night) {
      const k = (this.hour - cfg.startHour) / (cfg.endHour - cfg.startHour);
      ctx.fillStyle = '#30303a'; ctx.fillRect(21, 17, 83, 1);
      ctx.fillStyle = '#e8b84a'; ctx.fillRect(21, 17, Math.round(83 * k), 1);
      if (cfg.leaveHour < cfg.endHour) { const lk = (cfg.leaveHour - cfg.startHour) / (cfg.endHour - cfg.startHour); ctx.fillStyle = '#c05050'; ctx.fillRect(21 + Math.round(83 * lk), 15, 1, 4); }
    }
    ctx.drawImage(I.skin, 8, 22);
    this.drawBar(ctx, 18, 24, 60, P.skin / 100, P.exposure > 0.04 ? '#ff7040' : '#b83a3a');
    if (P.bottles || cfg.bottles) { ctx.drawImage(I.bottle, 84, 20); F.draw(ctx, 'x' + P.bottles, 92, 21, '#9ad0a0'); }
    if (cfg.lucidity) {
      ctx.drawImage(I.pill, 8, 34);
      const low = P.lucid < 25;
      this.drawBar(ctx, 18, 36, 60, P.lucid / 100, low ? (Math.sin(this.time * 8) > 0 ? '#c060ff' : '#6a3a8a') : '#9a70c8');
      F.draw(ctx, 'x' + P.pills, 84, 33, '#d8c0ff');
      if (low) F.draw(ctx, P.lucid <= 0 ? 'ADORMECENDO!' : 'sonolenta', 18, 40, '#c090e0');
    }
    // adormecidos
    if (this.sleepers.length && !cfg.noSleepersHud) {
      const saved = this.sleepers.filter(s => s.state === 'saved').length, lost = this.sleepers.filter(s => s.state === 'staked').length;
      const w = 92;
      ctx.fillStyle = 'rgba(8,9,14,0.72)'; ctx.fillRect(VW - w - 4, 4, w, 22);
      ctx.drawImage(I.person, VW - w + 1, 7);
      F.draw(ctx, `Salvos ${saved}/${this.sleepers.length}`, VW - w + 11, 5, '#9ad0b0');
      F.draw(ctx, `Perdidos ${lost}`, VW - w + 11, 14, lost ? '#e07070' : '#7d776e');
    }
    if (cfg.hud) cfg.hud(this, ctx);
    // indicador de borda quando a Lenda está alerta e fora da tela
    const N = this.neville;
    if (N && N.state !== 'gone' && (N.detect > 0.3 || N.state === 'chase')) {
      const sx = N.x * T - this.cam.x, sy = N.y * T - this.cam.y;
      if (sx < 0 || sy < 0 || sx > VW || sy > VH) {
        const ax = clamp(sx, 8, VW - 8), ay = clamp(sy, 30, VH - 8);
        ctx.fillStyle = N.state === 'chase' ? '#ff3030' : '#e8a030';
        ctx.fillRect(ax - 2, ay - 2, 5, 5);
      }
    }
    // escondida
    if (P.hidden) F.draw(ctx, 'ESCONDIDA', VW / 2, 34, '#9a90a8', { align: 'center' });
    // seta para o alçapão mais próximo quando carregando alguém
    if (P.carrying && this.world.tocas.length) {
      let best = null, bd = 1e9;
      for (const t of this.world.tocas) { const d = Math.hypot(t.x + 0.5 - P.x, t.y + 0.5 - P.y); if (d < bd) { bd = d; best = t; } }
      const sx = (best.x + 0.5) * T - this.cam.x, sy = (best.y + 0.5) * T - this.cam.y;
      if (sx < 10 || sy < 10 || sx > VW - 10 || sy > VH - 10) {
        const a = Math.atan2(sy - VH / 2, sx - VW / 2);
        const ax = clamp(VW / 2 + Math.cos(a) * 220, 12, VW - 12), ay = clamp(VH / 2 + Math.sin(a) * 120, 40, VH - 30);
        ctx.save(); ctx.translate(Math.round(ax), Math.round(ay)); ctx.rotate(a);
        ctx.fillStyle = `rgba(140,220,170,${0.6 + 0.3 * Math.sin(this.time * 5)})`;
        ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -4); ctx.lineTo(-2, 0); ctx.lineTo(-4, 4); ctx.closePath(); ctx.fill();
        ctx.restore();
        F.draw(ctx, Math.round(bd) + 'm', Math.round(ax), Math.round(ay) + 6, '#9ad0b0', { align: 'center', outline: '#0b0d14' });
      }
    }
    // mira da garrafa
    if (P.bottles > 0 && !P.carrying && this.input.device === 'kb' && this.input.mouse.active && this.mouseWorld) {
      const ox = P.hidden ? P.hidden.x : P.x, oy = P.hidden ? P.hidden.y : P.y;
      const dist = clamp(Math.hypot(this.mouseWorld.x - ox, this.mouseWorld.y - oy), 1.5, 7);
      const ang = Math.atan2(this.mouseWorld.y - oy, this.mouseWorld.x - ox);
      const d = Math.max(0.6, Math.min(dist, this.world.ray(ox, oy - 0.2, ang, dist) - 0.35));
      const rx = (ox + Math.cos(ang) * d) * T - this.cam.x, ry = (oy - 0.2 + Math.sin(ang) * d) * T - this.cam.y;
      ctx.strokeStyle = 'rgba(154,208,160,0.7)'; ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(rx) - 3.5, Math.round(ry) - 3.5, 7, 7);
      ctx.fillStyle = 'rgba(154,208,160,0.9)'; ctx.fillRect(Math.round(rx), Math.round(ry), 1, 1);
    }
    this.drawPromptAndHints(ctx);
    // título do dia
    if (this.introT > 0) {
      const a = clamp(this.introT, 0, 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, VH / 2 - 34, VW, 62);
      F.draw(ctx, cfg.title, VW / 2, VH / 2 - 28, '#e8d8a0', { align: 'center', scale: 2 });
      F.draw(ctx, cfg.subtitle || '', VW / 2, VH / 2 - 2, '#b9b0a0', { align: 'center' });
      if (this.objective) F.draw(ctx, this.objective, VW / 2, VH / 2 + 12, '#8a8070', { align: 'center' });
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
      ctx.fillStyle = 'rgba(8,9,14,0.8)'; ctx.fillRect(VW / 2 - w / 2, VH - 22, w, 14);
      F.draw(ctx, txt, VW / 2, VH - 21, '#e8e0d0', { align: 'center' });
    }
    if (this.over || this.paused) return;
    if (this.hintCur) {
      const h = this.hintCur;
      const a = clamp(Math.min(h.t * 3, (h.dur - h.t) * 2), 0, 1);
      ctx.globalAlpha = a;
      const lines = F.wrap(h.text, 300);
      const w = Math.max(...lines.map(l => F.measure(l))) + 14;
      const y = VH - 40 - (lines.length - 1) * 11;
      ctx.fillStyle = 'rgba(30,24,12,0.85)'; ctx.fillRect(VW / 2 - w / 2, y - 2, w, lines.length * 11 + 4);
      ctx.fillStyle = '#e8b84a'; ctx.fillRect(VW / 2 - w / 2, y - 2, 2, lines.length * 11 + 4);
      lines.forEach((l, i) => F.draw(ctx, l, VW / 2, y + i * 11, '#f0e0b0', { align: 'center' }));
      ctx.globalAlpha = 1;
    }
    this.toasts.forEach((t, i) => {
      const a = clamp(Math.min(t.t * 4, (t.dur - t.t) * 2), 0, 1);
      ctx.globalAlpha = a;
      F.draw(ctx, t.text, VW / 2, 52 + i * 11, t.color, { align: 'center', outline: '#0b0d14' });
    });
    ctx.globalAlpha = 1;
  }
  drawPause(ctx) {
    const F = this.font;
    ctx.fillStyle = 'rgba(5,6,10,0.8)'; ctx.fillRect(0, 0, VW, VH);
    F.draw(ctx, 'PAUSA', VW / 2, 40, '#e8d8a0', { align: 'center', scale: 2 });
    if (this.objective) F.draw(ctx, this.objective, VW / 2, 70, '#b9b0a0', { align: 'center' });
    ['Continuar', 'Reiniciar o dia', 'Menu principal'].forEach((t, i) => {
      const sel = i === this.pauseSel;
      F.draw(ctx, (sel ? '> ' : '  ') + t, VW / 2, 100 + i * 16, sel ? '#f0e0b0' : '#8a8070', { align: 'center' });
    });
    this.game.drawControls(ctx, 160);
  }
  drawOver(ctx) {
    const F = this.font, o = this.over;
    const k = clamp(o.t / 1.2, 0, 1);
    ctx.fillStyle = o.cause === 'sun' ? `rgba(255,240,200,${k * 0.85})` : `rgba(20,0,0,${k * 0.85})`; ctx.fillRect(0, 0, VW, VH);
    if (o.t < 0.6) return;
    const msgs = {
      caught: ['A LENDA TE ENCONTROU', 'Uma estaca. Um martelo. Um a menos.'],
      sun: ['O SOL TE CONSUMIU', 'A luz do dia não perdoa os nossos.'],
      sleep: ['VOCÊ ADORMECEU', 'Sem as pílulas, o sono do dia te levou.'],
      fail: ['ELE CHEGOU AO ABRIGO', 'Os nossos não tiveram tempo de fugir.'],
      gone: ['ELE FOI EMBORA', 'A evacuação não terminou. Ele voltará amanhã, e saberá onde procurar.'],
    };
    const [a, b] = msgs[o.cause] || msgs.caught;
    const col = o.cause === 'sun' ? '#5a2a1a' : '#e07070';
    F.draw(ctx, a, VW / 2, 80, col, { align: 'center', scale: 2 });
    F.draw(ctx, b, VW / 2, 108, o.cause === 'sun' ? '#3a2010' : '#c8b8b0', { align: 'center' });
    if (o.t < 1.2) return;
    ['Tentar de novo', 'Menu principal'].forEach((t, i) => {
      const sel = i === o.sel;
      F.draw(ctx, (sel ? '> ' : '  ') + t, VW / 2, 150 + i * 16, sel ? (o.cause === 'sun' ? '#2a1008' : '#f0e0b0') : (o.cause === 'sun' ? '#7a5a40' : '#8a7070'), { align: 'center' });
    });
  }
}
