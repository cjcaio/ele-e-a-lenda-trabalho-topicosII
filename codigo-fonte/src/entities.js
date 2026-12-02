// Entidades: jogadora (Ruth), a Lenda (Neville), adormecidos, NPCs, carro, garrafas.
import { sound } from './audio.js';
import { HIDE_NAMES } from './world.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export { clamp, angDiff, pick };

function dirFromVec(x, y, cur) {
  if (Math.abs(x) < 0.01 && Math.abs(y) < 0.01) return cur;
  if (Math.abs(x) > Math.abs(y) * 1.1) return x > 0 ? 'right' : 'left';
  return y > 0 ? 'down' : 'up';
}
function dirFromAngle(a) {
  const x = Math.cos(a), y = Math.sin(a);
  return dirFromVec(x, y, 'down');
}

// movimento com colisão em AABB (pés)
function moveBody(world, e, dx, dy, who, hw = 0.28, hh = 0.18) {
  const tryAxis = (nx, ny) => {
    const pts = [[nx - hw, ny - hh], [nx + hw, ny - hh], [nx - hw, ny + hh], [nx + hw, ny + hh]];
    return !pts.some(([px, py]) => world.solidAt(px, py, who));
  };
  if (dx && tryAxis(e.x + dx, e.y)) e.x += dx;
  else if (dx) {
    // desliza nas quinas
    for (const s of [0.12, -0.12]) if (tryAxis(e.x + dx, e.y + s) && tryAxis(e.x, e.y + s)) { e.y += s * 0.5; break; }
  }
  if (dy && tryAxis(e.x, e.y + dy)) e.y += dy;
  else if (dy) {
    for (const s of [0.12, -0.12]) if (tryAxis(e.x + s, e.y + dy) && tryAxis(e.x + s, e.y)) { e.x += s * 0.5; break; }
  }
}

// ===========================================================================
export class Player {
  constructor(scene, x, y) {
    this.scene = scene; this.x = x; this.y = y;
    this.dir = 'down'; this.aim = Math.PI / 2; this.anim = 0; this.moving = false;
    this.carrying = null; this.hidden = null;
    this.skin = 100; this.lucid = 100; this.pills = 0; this.bottles = 0;
    this.noStepT = 0; this.regenDelay = 0; this.sleepT = 0; this.groanT = 4; this.burnFx = 0;
    this.running = false; this.exposure = 0; this.nausea = 0;
    this.dead = null; this.visibleT = 0; this.justHid = 0; this.lastHideSpot = null;
    this.prompt = null;
  }
  get wx() { return this.x; } get wy() { return this.y; }
  update(dt, input) {
    const S = this.scene, W = S.world, cfg = S.cfg;
    if (this.dead) return;
    this.justHid = Math.max(0, this.justHid - dt);
    // --------- lucidez
    if (cfg.lucidity) {
      let rate = 100 / (cfg.lucidSeconds || 95) * S.diff.lucid;
      if (this.nausea > 0) rate *= 1.5;
      this.lucid = Math.max(0, this.lucid - rate * dt * S.timeRunning);
      if (this.lucid <= 0) {
        this.sleepT += dt;
        if (this.sleepT > 5) return this.die('sleep');
      } else this.sleepT = 0;
      if (this.lucid < 25 && this.lucid > 0) {
        this.groanT -= dt;
        if (this.groanT <= 0) {
          this.groanT = 5 + Math.random() * 4;
          W.addNoise(this.x, this.y, 4.5, 1, 'groan');
          sound.groan(0.5);
          S.floatText(this.x, this.y - 1.4, 'hnnn...', '#9a90a8');
        }
      }
    }
    // --------- pílula
    if (input.pressed('pill')) {
      if (!cfg.lucidity) { }
      else if (this.pills <= 0) S.toast('Sem pílulas.', '#b9b0a0');
      else if (this.lucid > 92) S.toast('Você ainda está lúcida.', '#b9b0a0');
      else { this.pills--; this.lucid = 100; this.sleepT = 0; sound.pill(); S.stats.pills++; S.flash('#e0c8ff', 0.25); S.floatText(this.x, this.y - 1.4, '+ lucidez', '#d8c0ff'); }
    }
    // --------- escondida
    if (this.hidden) {
      this.exposure = 0;
      this.skin = Math.min(100, this.skin + 12 * dt);
      if (input.pressed('interact')) this.exitHide();
      else if (input.pressed('throw')) this.throwBottle(input);
      this.prompt = { k: 'interact', t: 'Sair' + (this.bottles ? '   ' : ''), k2: this.bottles ? 'throw' : null, t2: this.bottles ? 'Arremessar' : null };
      sound.setSizzle(0);
      return;
    }
    // --------- movimento
    const m = input.move();
    let speed = 2.9;
    this.running = input.down('run') && !this.carrying && (m.x || m.y);
    if (this.running) speed = 4.8;
    if (this.carrying) speed = 1.75;
    if (cfg.lucidity && this.lucid < 25) speed *= 0.72;
    if (cfg.lucidity && this.lucid <= 0) speed *= 0.4;
    // náusea do alho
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
    if (cfg.lucidity && this.lucid < 25) { mx += Math.sin(S.time * 2.3) * 0.18; my += Math.cos(S.time * 1.7) * 0.18; }
    this.moving = Math.hypot(mx, my) > 0.05;
    if (this.moving) {
      moveBody(W, this, mx * speed * dt, my * speed * dt, 'player');
      this.dir = dirFromVec(m.x, m.y, this.dir);
      this.anim += dt * speed * 2.2;
      this.aim = Math.atan2(m.y, m.x);
      // passos e ruído
      this.noStepT -= dt;
      if (this.noStepT <= 0) {
        if (this.running) { this.noStepT = 0.28; W.addNoise(this.x, this.y, 4.2, 1, 'run'); sound.step('run', 0.35); S.dust(this.x, this.y); }
        else if (this.carrying) { this.noStepT = 0.45; W.addNoise(this.x, this.y, 2.4, 1, 'carry'); sound.step('heavy', 0.18); }
        else { this.noStepT = 0.38; sound.step('soft', 0.18); }
      }
    } else this.anim = 0;
    // mira com mouse
    if (input.mouse.active && S.mouseWorld) {
      const a = Math.atan2(S.mouseWorld.y - this.y, S.mouseWorld.x - this.x);
      if (input.device === 'kb') this.aim = a;
    }
    if (input.rstick.x || input.rstick.y) this.aim = Math.atan2(input.rstick.y, input.rstick.x);
    // --------- sol
    const sunS = W.sunInfo ? W.sunInfo.strength : 0;
    this.exposure = cfg.night ? 0 : W.sunExposure(this.x, this.y) * sunS;
    if (this.exposure > 0.04) {
      const outdoor = !W.isIndoor(this.x, this.y);
      const dmg = this.exposure * (outdoor ? 44 : 34) * S.diff.sun * (cfg.sunResist || 1);
      this.skin -= dmg * dt;
      this.regenDelay = 1.3;
      this.burnFx += dt;
      if (this.burnFx > 0.06) { this.burnFx = 0; S.smoke(this.x, this.y); }
      sound.setSizzle(Math.min(1, this.exposure * 1.4));
      if (!S.flags.burnHint) { S.flags.burnHint = 1; S.hint('A luz do sol queima. Fuja para a sombra!'); }
      if (this.skin <= 0) return this.die('sun');
    } else {
      sound.setSizzle(0);
      this.regenDelay -= dt;
      if (this.regenDelay <= 0) this.skin = Math.min(100, this.skin + 11 * dt);
    }
    // --------- carregando: o adormecido acompanha
    if (this.carrying) { this.carrying.x = this.x; this.carrying.y = this.y; }
    // --------- interação
    this.prompt = this.findPrompt();
    if (input.pressed('interact') && this.prompt && this.prompt.act) this.prompt.act();
    if (input.pressed('throw')) this.throwBottle(input);
    // coleta automática
    for (const it of S.items) {
      if (it.taken) continue;
      if (Math.hypot(it.x - this.x, it.y - this.y) < 0.7) {
        it.taken = true; sound.pickup();
        if (it.kind === 'p') { this.pills++; S.floatText(it.x, it.y - 1, '+1 pílula', '#d8c0ff'); if (!S.flags.pillHint) { S.flags.pillHint = 1; S.hint(`Pílulas mantêm você acordada de dia. [${S.input.label('pill')}] tomar.`); } }
        else { this.bottles++; S.floatText(it.x, it.y - 1, '+1 garrafa', '#9ad0a0'); if (!S.flags.bottleHint) { S.flags.bottleHint = 1; S.hint(`[${S.input.label('throw')}] Arremessar garrafa: o barulho atrai a Lenda.`); } }
      }
    }
  }
  findPrompt() {
    const S = this.scene, W = S.world;
    const fx = this.x + Math.cos(this.aim) * 0.6, fy = this.y + Math.sin(this.aim) * 0.6;
    const score = (x, y) => Math.hypot(x - fx, y - fy);
    if (this.carrying) {
      for (const t of W.tocas) if (Math.hypot(t.x + 0.5 - this.x, t.y + 0.5 - this.y) < 1.25)
        return { k: 'interact', t: 'Descer pelo alçapão', act: () => this.saveCarried(t) };
      let best = null, bs = 1.25;
      for (const sp of W.spots) {
        if (sp.occupant) continue;
        for (const [tx, ty] of sp.tiles) { const d = score(tx + 0.5, ty + 0.5); if (d < bs) { bs = d; best = sp; } }
      }
      if (best) return { k: 'interact', t: 'Esconder adormecido ' + HIDE_NAMES[best.type], act: () => this.hideCarried(best) };
      return { k: 'interact', t: 'Soltar', act: () => this.dropCarried() };
    }
    let best = null, bs = 1.3;
    for (const s of S.sleepers) {
      if (s.state !== 'sleep') continue;
      const d = score(s.x, s.y);
      if (d < bs) { bs = d; best = { k: 'interact', t: 'Carregar ' + s.name, act: () => this.carry(s) }; }
    }
    for (const sp of W.spots) {
      for (const [tx, ty] of sp.tiles) {
        const d = score(tx + 0.5, ty + 0.5) + 0.05;
        if (d < bs) {
          bs = d;
          if (!sp.occupant) best = { k: 'interact', t: 'Esconder-se ' + HIDE_NAMES[sp.type], act: () => this.hide(sp) };
          else if (sp.occupant.isSleeper && sp.occupant.state === 'hidden') { const sl = sp.occupant; best = { k: 'interact', t: 'Retirar ' + sl.name, act: () => { sp.occupant = null; sl.spot = null; this.carry(sl); } }; }
        }
      }
    }
    for (const w of W.windows) {
      if (w.room < 0 || this.scene.cfg.noCurtains) continue;
      if (W.isIndoor(this.x, this.y) === false) continue;
      const d = score(w.x + 0.5, w.y + 0.5) + 0.15;
      if (d < bs) { bs = d; best = { k: 'interact', t: w.open ? 'Fechar cortina' : 'Abrir cortina', act: () => this.toggleCurtain(w) }; }
    }
    if (S.extraPrompt) { const ep = S.extraPrompt(this); if (ep) return ep; }
    return best;
  }
  carry(s) {
    this.carrying = s; s.state = 'carried'; s.spot = null;
    sound.thud(0.3); this.scene.world.addNoise(this.x, this.y, 2.2, 1, 'carry');
    if (!this.scene.flags.carryHint && this.scene.world.tocas.length) { this.scene.flags.carryHint = 1; this.scene.hint('Leve-o ao alçapão brilhante. Correr é impossível carregando.'); }
  }
  dropCarried() {
    const s = this.carrying; if (!s) return;
    this.carrying = null; s.state = 'sleep'; s.x = this.x; s.y = this.y; sound.thud(0.3);
  }
  hideCarried(sp) {
    const s = this.carrying; if (!s) return;
    this.carrying = null; s.state = 'hidden'; s.spot = sp; sp.occupant = s; s.x = sp.x; s.y = sp.y;
    sound.creak(0.4); this.scene.world.addNoise(this.x, this.y, 2.4, 1, 'creak');
    this.scene.floatText(sp.x, sp.y - 1, 'escondido', '#b9b0a0');
  }
  saveCarried(t) {
    const s = this.carrying; if (!s) return;
    this.carrying = null; s.state = 'saved'; s.x = t.x + 0.5; s.y = t.y + 0.5;
    sound.saved(); this.scene.onSaved(s);
  }
  hide(sp) {
    this.hidden = sp; sp.occupant = this; this.lastHideSpot = sp; this.justHid = 0.7;
    this.preHide = { x: this.x, y: this.y };
    this.x = sp.x; this.y = sp.y + 0.01;
    sound.creak(0.5); this.scene.world.addNoise(this.x, this.y, 2.2, 1, 'creak');
    this.scene.stats.hides++;
  }
  exitHide() {
    const sp = this.hidden; if (!sp) return;
    sp.occupant = null; this.hidden = null;
    let best = sp.access[0], bd = 1e9;
    for (const a of sp.access) {
      if (!this.scene.world.walkable(a[0], a[1], 'player')) continue;
      const d = this.preHide ? Math.hypot(a[0] + 0.5 - this.preHide.x, a[1] + 0.5 - this.preHide.y) : 0;
      if (d < bd) { bd = d; best = a; }
    }
    if (best) { this.x = best[0] + 0.5; this.y = best[1] + 0.5; }
    sound.creak(0.4); this.scene.world.addNoise(this.x, this.y, 2.2, 1, 'creak');
  }
  toggleCurtain(w) {
    w.open = !w.open; w.swing = 1; this.scene.world.sunDirty = true;
    sound.curtain(0.5); this.scene.world.addNoise(w.x + 0.5, w.y + 0.5, 3.4, 1, 'curtain');
    if (!w.open) this.scene.stats.curtains++;
  }
  throwBottle(input) {
    const S = this.scene;
    if (this.carrying) return;
    if (this.bottles <= 0) { if (S.cfg.bottles) S.toast('Sem garrafas.', '#b9b0a0'); return; }
    this.bottles--;
    let dist = 5.5;
    let ang = this.aim;
    if (input.mouse.active && input.device === 'kb' && S.mouseWorld) {
      dist = clamp(Math.hypot(S.mouseWorld.x - this.x, S.mouseWorld.y - this.y), 1.5, 7);
      ang = Math.atan2(S.mouseWorld.y - this.y, S.mouseWorld.x - this.x);
    }
    const sx = this.hidden ? this.hidden.x : this.x, sy = this.hidden ? this.hidden.y : this.y;
    S.bottles.push(new Bottle(S, sx, sy - 0.2, ang, dist));
    sound.whoosh(); S.stats.throws++;
  }
  die(cause) {
    if (this.dead) return;
    this.dead = cause; sound.setSizzle(0);
    this.scene.onPlayerDeath(cause);
  }
}

// ===========================================================================
export class Sleeper {
  constructor(x, y, info, pal) {
    this.x = x + 0.5; this.y = y + 0.5; this.name = info.name; this.bio = info.bio || '';
    this.state = 'sleep'; this.spot = null; this.pal = pal; this.isSleeper = true; this.breath = Math.random() * 6;
  }
}

// ===========================================================================
export class Bottle {
  constructor(S, x, y, ang, dist) {
    this.S = S; this.x0 = x; this.y0 = y;
    const maxD = S.world.ray(x, y, ang, dist);
    const d = Math.max(0.6, Math.min(dist, maxD - 0.35));
    this.x1 = x + Math.cos(ang) * d; this.y1 = y + Math.sin(ang) * d;
    this.t = 0; this.dur = 0.2 + d / 11; this.done = false; this.x = x; this.y = y; this.h = 0;
  }
  update(dt) {
    this.t += dt / this.dur;
    const t = Math.min(1, this.t);
    this.x = this.x0 + (this.x1 - this.x0) * t; this.y = this.y0 + (this.y1 - this.y0) * t;
    this.h = Math.sin(t * Math.PI) * (0.6 + this.dur * 1.5);
    if (this.t >= 1 && !this.done) {
      this.done = true;
      const S = this.S;
      S.world.addNoise(this.x, this.y, 8.5, 2, 'bottle');
      const p = S.neville ? clamp((this.x - S.player.x) / 10, -1, 1) : 0;
      sound.glass(0.6, p);
      S.shards(this.x, this.y);
    }
  }
}

// ===========================================================================
// A LENDA — IA baseada em tarefas + percepção contínua
const LINES = {
  arrive: ['Mais um dia.', 'Vamos ao trabalho.', 'Quantos hoje?'],
  room: ['Sei que vocês estão aqui.', 'Silêncio demais.', 'Hm.', 'Vamos ver...'],
  found: ['Achei um.', 'Aí está você.', 'Dormindo...'],
  empty: ['Nada.', 'Vazio.', 'Hm. Nada.'],
  noise: ['Quem está aí?', 'Ouvi isso.', '?', 'O que foi isso?'],
  alert: ['?', 'Tem alguém aí?', 'Hein?'],
  chase: ['Ei! Volte aqui!', 'Te vi!', 'Acordada?!'],
  lost: ['Onde você se meteu?', 'Droga...', 'Sei que está por aqui.'],
  leave: ['Está ficando tarde.', 'O sol vai se pôr.', 'Hora de voltar.'],
  missing: ['Estava aqui...', 'Alguém o tirou daqui.', 'Como...?'],
  garlic: ['Pronto.', 'Limpa.', 'Mais uma.'],
};

export class Neville {
  constructor(S, x, y) {
    this.S = S; this.x = x; this.y = y;
    this.look = Math.PI; this.lookTarget = Math.PI; this.dir = 'left'; this.anim = 0; this.moving = false;
    this.queue = []; this.task = null;
    this.state = 'work'; // work | alert | chase | leave | gone | caught
    this.detect = 0; this.lostT = 0; this.alertT = 0;
    this.lastSeen = null; this.known = new Set();
    this.heardIds = new Set();
    this.checkedSpots = new Set();
    this.bubble = null; this.bubbleT = 0;
    this.speedMul = 1; this.stepT = 0; this.kneel = false; this.hammerT = 0;
    this.visibleToPlayer = false; this.seesPlayer = false;
    this.range = 7.5; this.half = 0.56;
    this.roomHeat = new Map();
    this.leaving = false; this.atCar = false;
    this.sawHideSpot = null;
  }
  say(key, force = false) {
    if (!force && this.bubbleT > 0.4) return;
    const t = LINES[key] ? pick(LINES[key]) : key;
    this.bubble = t; this.bubbleT = 2.2;
    const p = clamp((this.x - this.S.player.x) / 10, -1, 1);
    const d = Math.hypot(this.x - this.S.player.x, this.y - this.S.player.y);
    sound.voice(92, clamp(1 - d / 16, 0.05, 0.6), p, Math.min(6, 2 + Math.floor(t.length / 6)));
  }
  // ---------------------------------------------------------------- tarefas
  push(...tasks) { this.queue.push(...tasks); }
  front(...tasks) { this.queue.unshift(...tasks); }
  interrupt(...tasks) {
    if (this.task && this.task.resumable !== false) this.queue.unshift(this.task.redo ? this.task.redo() : this.task);
    this.task = null; this.kneel = false;
    this.queue.unshift(...tasks);
  }
  planHouses(order) {
    for (const h of order) this.push({ type: 'house', house: h });
    this.push({ type: 'car' });
  }
  expand(t) {
    const S = this.S, W = S.world;
    switch (t.type) {
      case 'house': {
        const H = W.houses[t.house];
        if (!H || H.cleared) return [];
        const exits = H.exits.slice().sort((a, b) => Math.hypot(a.x - this.x, a.y - this.y) - Math.hypot(b.x - this.x, b.y - this.y));
        const ent = exits[0];
        const out = [];
        if (ent) out.push({ type: 'move', x: ent.x + 0.5, y: ent.y + 0.5 });
        // ordem dos cômodos por vizinho mais próximo
        let rooms = H.rooms.filter(r => r.wps && r.wps.length);
        let cx = ent ? ent.x : this.x, cy = ent ? ent.y : this.y;
        const ordered = [];
        while (rooms.length) {
          rooms.sort((a, b) => Math.hypot(a.center[0] - cx, a.center[1] - cy) - Math.hypot(b.center[0] - cx, b.center[1] - cy));
          const r = rooms.shift(); ordered.push(r); cx = r.center[0]; cy = r.center[1];
        }
        for (const r of ordered) out.push({ type: 'room', room: r.id });
        out.push({ type: 'exit', house: t.house });
        return out;
      }
      case 'room': {
        const r = W.rooms[t.room];
        const out = [];
        for (const [i, wp] of r.wps.entries()) {
          out.push({ type: 'move', x: wp[0] + 0.5, y: wp[1] + 0.5 });
          out.push({ type: 'sweep', dur: i === 0 ? 2.3 : 1.6, room: r.id, openCurtains: true });
        }
        if (Math.random() < 0.18) out.splice(1, 0, { type: 'say', key: 'room' });
        // esconderijos
        const heat = this.roomHeat.get(r.id) || 0;
        const recent = S.time - heat < 25 ? 0.32 : 0;
        const base = S.cfg.search != null ? S.cfg.search : 0.4;
        const spots = r.spots.slice().sort((a, b) => Math.hypot(a.x - r.center[0], a.y - r.center[1]) - Math.hypot(b.x - r.center[0], b.y - r.center[1]));
        for (const sp of spots) {
          if (this.checkedSpots.has(sp.id)) continue;
          const p = clamp(base + recent, 0, 0.95) * S.diff.search;
          if (Math.random() < p) out.push({ type: 'check', spot: sp.id });
        }
        return out;
      }
      case 'exit': {
        const H = W.houses[t.house];
        const exits = H.exits.slice().sort((a, b) => Math.hypot(a.x - this.x, a.y - this.y) - Math.hypot(b.x - this.x, b.y - this.y));
        const e = exits[0];
        if (!e) { H.cleared = true; return []; }
        return [{ type: 'move', x: e.x + 0.5, y: e.y + 0.5 }, { type: 'garlic', door: e, house: t.house }];
      }
      case 'investigate': {
        const out = [{ type: 'move', x: t.x, y: t.y, speed: t.lost ? 1.3 : 1.15, near: 0.8 }, { type: 'sweep', dur: t.lost ? 2.0 : 1.5 }];
        const prob = (t.lost ? 0.85 : 0.5) * S.diff.search;
        const near = W.spots.filter(sp => Math.hypot(sp.x - t.x, sp.y - t.y) < (t.lost ? 5 : 3.5) && (!sp.lastCheck || S.time - sp.lastCheck > 8))
          .sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y)).slice(0, t.lost ? 3 : 2);
        for (const sp of near) if (Math.random() < prob) out.push({ type: 'check', spot: sp.id, fromInvestigate: true });
        return out;
      }
      case 'car': {
        const c = S.car;
        return [{ type: 'move', x: c.doorX, y: c.doorY, near: 0.5 }, { type: 'drive' }];
      }
    }
    return null;
  }
  startTask(t) {
    const S = this.S, W = S.world;
    t.t = 0;
    if (t.type === 'move') {
      t.path = W.path(this.x, this.y, t.x, t.y, 'neville');
      t.i = 0; t.repath = 0;
      if (!t.path) t.fail = true;
    } else if (t.type === 'sweep') {
      t.start = this.look; t.k = 0;
      if (t.openCurtains && t.room != null) {
        let opened = false;
        for (const w of W.windows) if (w.room === t.room && !w.open && !S.cfg.keepCurtains) { w.open = true; w.swing = 1; opened = true; }
        if (opened) { W.sunDirty = true; sound.curtain(this.volFor(0.5), this.panFor()); }
      }
    } else if (t.type === 'check') {
      const sp = W.spots[t.spot];
      // vai até um acesso
      let best = null, bd = 1e9;
      for (const a of sp.access) { const d = Math.hypot(a[0] + 0.5 - this.x, a[1] + 0.5 - this.y); if (d < bd) { bd = d; best = a; } }
      t.sp = sp; t.phase = 0;
      if (best) { t.move = { type: 'move', x: best[0] + 0.5, y: best[1] + 0.5 }; this.startTask(t.move); }
      else t.fail = true;
      t.redo = () => ({ type: 'check', spot: t.spot, fromInvestigate: t.fromInvestigate });
    } else if (t.type === 'stake') {
      const s = t.sleeper;
      t.phase = 0; t.hits = 0;
      t.move = { type: 'move', x: s.x, y: s.y, near: 0.9 }; this.startTask(t.move);
      t.redo = () => ({ type: 'stake', sleeper: s, lx: t.lx, ly: t.ly });
    } else if (t.type === 'garlic') {
      t.dur = 1.1;
    } else if (t.type === 'say') {
      this.say(t.key); t.done = true;
    } else if (t.type === 'drive') {
      this.state = 'gone'; S.car.depart(); t.done = true;
    }
  }
  followPath(t, dt, speed) {
    const p = t.path;
    if (!p || t.i >= p.length) return true;
    const [tx, ty] = p[t.i];
    const dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy);
    const near = (t.i === p.length - 1) ? (t.near || 0.12) : 0.25;
    if (d < near) { t.i++; return t.i >= p.length; }
    const step = Math.min(d, speed * dt);
    this.x += dx / d * step; this.y += dy / d * step;
    this.moving = true; this.anim += dt * speed * 2.2;
    this.lookTarget = Math.atan2(dy, dx);
    this.dir = dirFromVec(dx, dy, this.dir);
    this.stepT -= dt;
    if (this.stepT <= 0) { this.stepT = speed > 3 ? 0.24 : 0.42; sound.step('heavy', this.volFor(0.5), this.panFor()); this.S.footRing(this.x, this.y); }
    // destino final ainda alcançável?
    return false;
  }
  volFor(v) { const d = Math.hypot(this.x - this.S.player.x, this.y - this.S.player.y); return clamp(v * (1 - d / 18), 0.0, v); }
  panFor() { return clamp((this.x - this.S.player.x) / 9, -1, 1); }
  runTask(t, dt) {
    const S = this.S, W = S.world;
    t.t += dt;
    const baseSpeed = 2.05 * S.diff.speed * this.speedMul;
    switch (t.type) {
      case 'move': {
        if (t.fail) return true;
        return this.followPath(t, dt, baseSpeed * (t.speed || 1));
      }
      case 'sweep': {
        // gira a lanterna em 4 paradas
        const n = 4, seg = t.dur / n;
        const k = Math.min(n, Math.floor(t.t / seg));
        this.lookTarget = t.start + (k + Math.min(1, (t.t - k * seg) / (seg * 0.6))) * (Math.PI * 2 / n);
        return t.t >= t.dur;
      }
      case 'check': {
        if (t.fail) return true;
        const sp = t.sp;
        if (t.phase === 0) {
          if (this.followPath(t.move, dt, baseSpeed * 1.1) || t.move.fail) { t.phase = 1; t.t = 0; this.lookTarget = Math.atan2(sp.y - this.y, sp.x - this.x); }
          return false;
        }
        if (t.phase === 1) {
          this.lookTarget = Math.atan2(sp.y - this.y, sp.x - this.x);
          if (t.t > 0.15 && !t.creaked) { t.creaked = true; sound.creak(this.volFor(0.7), this.panFor()); sp.opening = 1; }
          if (t.t >= 0.95) {
            sp.opening = 0; sp.lastCheck = S.time; this.checkedSpots.add(sp.id);
            const occ = sp.occupant;
            if (occ === S.player && !S.player.ghost) { this.catchPlayer('spot'); return true; }
            if (occ && occ.isSleeper) {
              occ.state = 'sleep'; occ.spot = null; sp.occupant = null;
              const a = sp.access[0]; if (a) { occ.x = a[0] + 0.5; occ.y = a[1] + 0.5; }
              this.say('found', true); this.known.add(occ);
              this.front({ type: 'stake', sleeper: occ, lx: occ.x, ly: occ.y });
              return true;
            }
            if (Math.random() < 0.5) this.say('empty');
            return true;
          }
        }
        return false;
      }
      case 'stake': {
        const s = t.sleeper;
        if (s.state === 'staked') return true;
        if (t.phase === 0) {
          if (s.state !== 'sleep') { // sumiu!
            this.say('missing', true);
            this.front({ type: 'investigate', x: t.lx != null ? t.lx : s.x, y: t.ly != null ? t.ly : s.y, lost: true });
            return true;
          }
          t.move.x = s.x; t.move.y = s.y;
          if (this.followPath(t.move, dt, baseSpeed * 1.1) || t.move.fail) { t.phase = 1; t.t = 0; }
          return false;
        }
        if (t.phase === 1) {
          if (s.state !== 'sleep') { this.kneel = false; this.say('missing', true); this.front({ type: 'investigate', x: t.lx != null ? t.lx : s.x, y: t.ly != null ? t.ly : s.y, lost: true }); return true; }
          this.kneel = true; this.lookTarget = Math.atan2(s.y - this.y, s.x - this.x);
          const hitAt = [0.7, 1.4, 2.1];
          if (t.hits < 3 && t.t >= hitAt[t.hits]) {
            t.hits++; sound.hammer(this.volFor(0.9) + 0.05, this.panFor()); S.shake(0.6 * this.volFor(1));
            W.addNoise(this.x, this.y, 0, 0, 'hammer', false);
            if (t.hits === 1 && !S.flags.stakeHint) { S.flags.stakeHint = 1; S.hint(S.cfg.bottles ? 'Ele está cravando a estaca! Um barulho forte pode interrompê-lo.' : 'Ele encontrou alguém...'); }
          }
          if (t.t >= 2.6) {
            this.kneel = false; s.state = 'staked'; S.onStaked(s); return true;
          }
        }
        return false;
      }
      case 'garlic': {
        this.lookTarget = Math.atan2(t.door.y + 0.5 - this.y, t.door.x + 0.5 - this.x);
        this.kneel = t.t > 0.2 && t.t < 0.9;
        if (t.t >= t.dur) {
          this.kneel = false;
          W.garlic[W.idx(t.door.x, t.door.y)] = 1; W.houses[t.house].cleared = true;
          sound.thud(this.volFor(0.4), this.panFor());
          if (Math.random() < 0.6) this.say('garlic');
          if (!S.flags.garlicHint && S.cfg.lucidity) { S.flags.garlicHint = 1; S.hint('Ele pendura alho nas portas das casas que já vasculhou. Você não consegue passar.'); }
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
    // ---- jogadora
    let visible = false, rate = 0;
    if (!P.dead && !P.hidden && !P.ghost && this.state !== 'gone') {
      const px = P.x, py = P.y - 0.3;
      const d = Math.hypot(px - ex, py - ey);
      const a = Math.atan2(py - ey, px - ex);
      const ad = Math.abs(angDiff(this.look, a));
      if (d < 14 && W.los(ex, ey, px, py)) {
        if (d <= this.range && ad <= this.half) { visible = true; rate = 0.28 + 1.55 * Math.pow(1 - d / this.range, 1.2); }
        else if (d < 1.7) { visible = true; rate = 0.9; }
        else if (P.exposure > 0.25 && d < 12 && ad < 1.45) { visible = true; rate = 0.75; }
        if (visible) {
          if (P.running) rate *= 1.35;
          if (P.carrying) rate *= 1.2;
          rate *= S.diff.detect;
        }
      }
    }
    // viu a jogadora entrar num esconderijo
    if (P.hidden && P.justHid > 0 && this.seesPlayer && this.detect > 0.25 && this.state !== 'gone') {
      this.sawHideSpot = P.hidden;
    }
    this.seesPlayer = visible;
    if (visible) {
      this.detect = Math.min(1, this.detect + rate * dt);
      this.lastSeen = { x: P.x, y: P.y, t: S.time };
      this.lostT = 0;
      S.stats.seenTime += dt;
    } else {
      this.detect = Math.max(0, this.detect - (this.state === 'chase' ? 0.12 : 0.2) * dt);
    }
    // ---- adormecidos
    if (this.state === 'work' || this.state === 'alert') {
      for (const s of S.sleepers) {
        if (s.state !== 'sleep' || this.known.has(s)) continue;
        const d = Math.hypot(s.x - ex, s.y - ey);
        const a = Math.atan2(s.y - ey, s.x - ex);
        if (d <= this.range && Math.abs(angDiff(this.look, a)) <= this.half && W.los(ex, ey, s.x, s.y)) {
          this.known.add(s);
          this.say('found', true);
          if (this.state === 'work') this.interrupt({ type: 'stake', sleeper: s, lx: s.x, ly: s.y });
          else this.queue.unshift({ type: 'stake', sleeper: s, lx: s.x, ly: s.y });
        }
      }
    }
    // ---- ruídos
    for (const n of W.noises) {
      if (this.heardIds.has(n.id)) continue;
      this.heardIds.add(n.id);
      if (n.r <= 0 || n.src === 'neville') continue;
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
    if (this.state === 'chase') { if (n.src !== 'bottle') this.lastSeen = { x: n.x, y: n.y, t: S.time }; return; }
    if (this.state === 'leave' || this.state === 'gone') return;
    // durante a estaca só barulhos fortes interrompem
    if (this.task && this.task.type === 'stake' && this.task.phase === 1 && n.pri < 2) return;
    if (this.task && this.task.type === 'investigate-move' && n.pri < 2) return;
    this.say('noise');
    sound.suspicious();
    this.state = 'work';
    // evita empilhar investigações repetidas
    this.queue = this.queue.filter(q => q.type !== 'investigate');
    if (this.task && this.task.fromInvestigate) this.task = null;
    this.interrupt({ type: 'investigate', x: n.x, y: n.y, lost: false });
    S.stats.heard++;
  }
  catchPlayer(how) {
    const S = this.S;
    if (S.player.dead) return;
    this.state = 'caught';
    this.say(how === 'spot' ? 'Achei você.' : 'Te peguei.', true);
    S.player.die('caught');
  }
  // ---------------------------------------------------------------- loop
  update(dt) {
    const S = this.S, W = S.world, P = S.player;
    this.bubbleT -= dt;
    this.moving = false;
    if (this.state === 'gone' || this.state === 'caught') { this.detect = Math.max(0, this.detect - dt); return; }
    this.perceive(dt);
    // ---- saída ao entardecer
    if (!this.leaving && S.hour >= S.cfg.leaveHour && this.state !== 'caught') {
      this.leaving = true; this.state = 'leave'; this.detect = Math.min(this.detect, 0.3);
      this.queue = [{ type: 'car' }]; this.task = null; this.kneel = false;
      this.say('leave', true);
    }
    // ---- reações a detecção
    if (this.state !== 'leave') {
      if (this.sawHideSpot && this.state !== 'chase-spot') {
        const sp = this.sawHideSpot; this.sawHideSpot = null;
        this.state = 'chase-spot'; this.say('Vi você entrar aí.', true); sound.stinger();
        this.task = null; this.kneel = false;
        this.queue.unshift({ type: 'check', spot: sp.id });
        this.checkedSpots.delete(sp.id);
      }
      if (this.detect >= 1 && this.state !== 'chase' && this.state !== 'chase-spot') {
        this.state = 'chase'; this.say('chase', true); sound.stinger(); S.stats.chases++;
        if (this.task) this.interrupt(); this.task = null; this.kneel = false;
        this.chasePath = null; this.repathT = 0;
      } else if (this.state === 'work' && this.detect >= 0.33 && this.seesPlayer) {
        this.state = 'alert'; this.alertT = 0; this.say('alert', true); sound.suspicious();
        if (this.task) this.interrupt();
        this.kneel = false;
      }
    }
    // ---- estados
    if (this.state === 'alert') {
      this.alertT += dt;
      if (this.lastSeen) this.lookTarget = Math.atan2(this.lastSeen.y - this.y, this.lastSeen.x - this.x);
      if (!this.seesPlayer && S.time - (this.lastSeen ? this.lastSeen.t : 0) > 0.9) {
        this.state = 'work';
        this.front({ type: 'investigate', x: this.lastSeen.x, y: this.lastSeen.y, lost: false });
      }
    } else if (this.state === 'chase') {
      this.repathT -= dt;
      const target = this.seesPlayer ? { x: P.x, y: P.y } : this.lastSeen;
      if (this.repathT <= 0 && target) {
        this.repathT = 0.25;
        this.chasePath = { type: 'move', path: W.path(this.x, this.y, target.x, target.y, 'neville'), i: 0, near: 0.3 };
      }
      if (this.chasePath && this.chasePath.path) {
        const done = this.followPath(this.chasePath, dt, 4.25 * S.diff.speed * (this.S.cfg.chaseMul || 1));
        if (done && !this.seesPlayer) this.lostT += dt * 3;
      }
      if (this.seesPlayer && Math.hypot(P.x - this.x, P.y - this.y) < 0.8) this.catchPlayer('chase');
      if (!this.seesPlayer) {
        this.lostT += dt;
        if (this.lostT > 2.2) {
          this.state = 'work'; this.detect = 0.45; this.say('lost', true);
          this.front({ type: 'investigate', x: this.lastSeen.x, y: this.lastSeen.y, lost: true });
        }
      }
    } else {
      // work / leave / chase-spot
      if (!this.task) {
        const next = this.queue.shift();
        if (next) {
          const exp = this.expand(next);
          if (exp) { this.queue.unshift(...exp); }
          else { this.task = next; this.startTask(next); }
        } else if (this.state === 'chase-spot') this.state = 'work';
      } else {
        const done = this.runTask(this.task, dt);
        if (done) {
          if (this.state === 'chase-spot' && this.task.type === 'check') this.state = 'work';
          this.task = null;
        }
      }
    }
    // ---- gira a lanterna suavemente
    const da = angDiff(this.look, this.lookTarget);
    const turn = (this.state === 'chase' ? 9 : 4.2) * dt;
    this.look += clamp(da, -turn, turn);
    this.look += Math.sin(S.time * 7.3) * 0.004; // tremor da mão
    if (!this.moving) this.dir = dirFromAngle(this.look);
  }
}

// ===========================================================================
export class Car {
  constructor(S, nx, ny) {
    this.S = S; this.parkX = nx + 1.5; this.y = ny + 0.5; this.nx = nx; this.ny = ny;
    this.x = S.world.W + 4; this.state = 'wait'; this.speed = 0;
    this.doorX = nx + 1; this.doorY = ny - 0.5;
    // porta do motorista: lado com tile caminhável
    if (!S.world.walkable(nx + 1, ny - 1, 'neville')) { this.doorY = ny + 1.5; }
  }
  arrive() { this.state = 'arrive'; this.speed = 7; }
  depart() { this.state = 'depart'; this.speed = 0; this.setBlock(false); }
  setBlock(on) {
    const W = this.S.world;
    for (let i = 0; i < 3; i++) if (W.inb(this.nx + i, this.ny)) W.carBlock[W.idx(this.nx + i, this.ny)] = on ? 1 : 0;
    W.sunDirty = true;
  }
  update(dt) {
    const S = this.S;
    const d = Math.hypot(this.x - S.player.x, this.y - S.player.y);
    if (this.state === 'arrive') {
      const rem = this.x - this.parkX;
      this.speed = Math.max(1.2, Math.min(7, rem * 0.9));
      this.x -= this.speed * dt;
      sound.setEngine(clamp(1 - d / 30, 0.1, 1), 0.9 + this.speed * 0.06);
      if (this.x <= this.parkX) {
        this.x = this.parkX; this.state = 'parked'; this.setBlock(true);
        sound.setEngine(0); sound.thud(0.3);
        S.onNevilleArrive();
      }
    } else if (this.state === 'depart') {
      this.speed = Math.min(8, this.speed + dt * 4);
      this.x -= this.speed * dt;
      sound.setEngine(clamp(1 - d / 30, 0.05, 1), 0.9 + this.speed * 0.06);
      if (this.x < -5) { this.state = 'gone'; sound.setEngine(0); S.onNevilleGone(); }
    } else if (this.state === 'parked') {
      // motor desligado
    }
  }
}

// ===========================================================================
// NPCs ambientais
export class Wanderer {
  constructor(S, x, y, pal, opts = {}) {
    this.S = S; this.x = x + 0.5; this.y = y + 0.5; this.hx = this.x; this.hy = this.y;
    this.pal = pal; this.dir = 'down'; this.anim = 0; this.moving = false; this.t = Math.random() * 3; this.tx = this.x; this.ty = this.y;
    this.radius = opts.radius || 4; this.speed = opts.speed || 0.9; this.shout = opts.shout || null; this.shoutT = 2 + Math.random() * 3;
    this.bubble = null; this.bubbleT = 0; this.moanT = 3 + Math.random() * 8; this.face = opts.face; this.still = opts.still;
    this.name = opts.name;
  }
  update(dt) {
    const W = this.S.world;
    this.bubbleT -= dt; this.moving = false;
    if (!this.still) {
      this.t -= dt;
      if (this.t <= 0) {
        this.t = 1.5 + Math.random() * 3;
        for (let k = 0; k < 6; k++) {
          const nx = this.hx + (Math.random() * 2 - 1) * this.radius, ny = this.hy + (Math.random() * 2 - 1) * this.radius;
          if (W.walkable(Math.floor(nx), Math.floor(ny), 'player')) { this.tx = nx; this.ty = ny; break; }
        }
      }
      const dx = this.tx - this.x, dy = this.ty - this.y, d = Math.hypot(dx, dy);
      if (d > 0.15) {
        moveBody(W, this, dx / d * this.speed * dt, dy / d * this.speed * dt, 'player');
        this.moving = true; this.anim += dt * this.speed * 2; this.dir = dirFromVec(dx, dy, this.dir);
      }
    }
    if (this.face && !this.moving) this.dir = this.face;
    if (this.shout) {
      this.shoutT -= dt;
      if (this.shoutT <= 0) {
        this.shoutT = 4 + Math.random() * 3;
        this.bubble = pick(this.shout); this.bubbleT = 2.4;
        const P = this.S.player, d = Math.hypot(this.x - P.x, this.y - P.y);
        sound.voice(120, clamp(1 - d / 22, 0.05, 0.7), clamp((this.x - P.x) / 10, -1, 1), 5);
      }
    }
    this.moanT -= dt;
    if (this.moanT <= 0 && this.S.cfg.night) {
      this.moanT = 6 + Math.random() * 10;
      const P = this.S.player, d = Math.hypot(this.x - P.x, this.y - P.y);
      if (d < 16 && !this.name) sound.moan(clamp(1 - d / 16, 0, 0.5), clamp((this.x - P.x) / 10, -1, 1));
    }
  }
}

// ===========================================================================
export class Particles {
  constructor() { this.list = []; }
  add(p) { if (this.list.length < 400) this.list.push(p); }
  update(dt) {
    for (const p of this.list) {
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt;
      if (p.drag) { p.vx *= 1 - p.drag * dt; p.vy *= 1 - p.drag * dt; }
    }
    this.list = this.list.filter(p => p.life > 0);
  }
}
