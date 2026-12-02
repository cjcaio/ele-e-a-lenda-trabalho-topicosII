// Ponto de entrada: laço principal, cenas e progresso.
import { PixelFont } from './font.js';
import { Input } from './input.js';
import { sound } from './audio.js';
import { Renderer, VW, VH } from './render.js';
import { CHAR_PALS, makeCharacter } from './sprites.js';
import { PlayScene } from './play.js';
import { LEVELS } from './levels.js';
import { CAMPAIGN, STORIES, TitleScene, StoryScene, ReportScene, CreditsScene, ChaptersScene, ControlsScene } from './story.js';

const store = {
  get(k, d) { try { const v = localStorage.getItem('lenda_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('lenda_' + k, JSON.stringify(v)); } catch (e) { } },
};

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.font = new PixelFont();
    this.input = new Input(canvas);
    this.renderer = new Renderer(this.ctx, this.font);
    this.sprites = {
      ruth: makeCharacter(CHAR_PALS.ruth, 'long coat'),
      neville: makeCharacter(CHAR_PALS.neville, 'beard'),
      tomas: makeCharacter(CHAR_PALS.tomas, ''),
    };
    this.spriteCache = {};
    this.settings = store.get('settings', { difficulty: 'normal' });
    this.progress = store.get('progress', { step: 0, unlocked: 0, saved: [], lost: [] });
    this.scene = null;
    this.params = new URLSearchParams(location.search);
    this.last = performance.now(); this.acc = 0;
    this.started = false;
  }
  save() { store.set('progress', this.progress); store.set('settings', this.settings); }
  // ---------------------------------------------------------- fluxo
  start() {
    const lv = this.params.get('level');
    if (lv && LEVELS[lv]) {
      const opts = {};
      if (this.params.get('pos')) opts.debugPos = this.params.get('pos').split(',').map(Number);
      this.campaignIndex = CAMPAIGN.findIndex(s => s.level === lv);
      this.playLevel(lv, opts);
      const h = this.params.get('hour'); if (h && this.scene.secPerHour) { this.scene.elapsed = (Number(h) - this.scene.cfg.startHour) * this.scene.secPerHour; this.scene.introT = 0; }
    } else if (this.params.get('story')) {
      this.scene = new StoryScene(this, STORIES[this.params.get('story')], () => this.toTitle());
    } else this.toTitle();
  }
  toTitle() { this.scene = new TitleScene(this); sound.setDrone(0); sound.setHeart(0); sound.setChase(0); sound.setSizzle(0); sound.setEngine(0); sound.setRecord(0); sound.setAmbient('night'); sound.playMusic('title'); }
  newGame() { this.progress = { step: 0, unlocked: Math.max(this.progress.unlocked || 0, 0), saved: [], lost: [] }; this.save(); this.runStep(0); }
  continueGame() { this.runStep(this.progress.step || 0); }
  runStep(i) {
    this.campaignIndex = i;
    this.progress.step = i; this.progress.unlocked = Math.max(this.progress.unlocked || 0, i); this.save();
    const st = CAMPAIGN[i];
    if (!st) { this.scene = new CreditsScene(this); return; }
    if (st.level && !LEVELS[st.level]) { this.runStep(i + 1); return; }
    if (st.story) this.scene = new StoryScene(this, typeof st.story === 'function' ? st.story(this) : STORIES[st.story], () => this.runStep(i + 1));
    else if (st.level) this.playLevel(st.level);
    else if (st.credits) this.scene = new CreditsScene(this);
  }
  playLevel(id, opts = {}) {
    const base = LEVELS[id];
    const cfg = { ...base, hintsAt: (base.hintsAt || []).map(h => ({ ...h })) };
    this.currentLevel = id; this.currentOpts = opts;
    sound.setRecord(0); sound.setEngine(0);
    this.scene = new PlayScene(this, cfg, opts);
  }
  restartLevel() { this.playLevel(this.currentLevel, this.currentOpts); }
  levelComplete(play) {
    const st = play.stats;
    // acumula nomes salvos / perdidos para o epílogo
    for (const n of st.saved) if (!this.progress.saved.includes(n)) this.progress.saved.push(n);
    for (const n of st.lost) if (!this.progress.lost.includes(n)) this.progress.lost.push(n);
    this.save();
    const next = () => { if (this.campaignIndex >= 0 && this.campaignIndex != null) this.runStep(this.campaignIndex + 1); else this.toTitle(); };
    if (play.cfg.noReport) next();
    else this.scene = new ReportScene(this, play, next);
  }
  // ---------------------------------------------------------- utilidades de UI
  drawControls(ctx, y) {
    const F = this.font;
    const pad = this.input.device === 'pad';
    const rows = pad ? [
      ['Analógico esq.', 'mover'], ['RT / RB', 'correr (barulho)'], ['A', 'interagir / esconder'], ['X', 'arremessar garrafa'], ['Y', 'tomar pílula'], ['Start', 'pausa'],
    ] : [
      ['WASD / setas', 'mover'], ['Shift', 'correr (barulho)'], ['E / Espaço', 'interagir / esconder'], ['Q / clique', 'arremessar (mira no mouse)'], ['R', 'tomar pílula'], ['Esc', 'pausa  •  M: som'],
    ];
    rows.forEach(([k, v], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = col ? VW / 2 + 20 : 40;
      F.draw(ctx, k, x, y + row * 12, '#e8b84a');
      F.draw(ctx, v, x + 78, y + row * 12, '#b9b0a0');
    });
  }
  // ---------------------------------------------------------- laço
  frame(now) {
    const dtReal = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    this.input.poll();
    if (this.input.mouse.pressed && this.input.mouse.down && this.scene && this.scene.mouseThrow !== false) { }
    // clique esquerdo = arremessar durante o jogo
    if (this.scene instanceof PlayScene && this.input.mouse.pressed && !this.scene.paused && !this.scene.over) this.input.pressedKeys.add('KeyQ');
    this.acc += dtReal;
    const step = 1 / 60;
    let n = 0;
    if (this.freeze) this.acc = 0;
    while (this.acc >= step && n < 4) {
      this.scene.update(step);
      this.input.endFrame();
      this.acc -= step; n++;
    }
    if (n === 4) this.acc = 0;
    sound.update();
    this.scene.draw(this.ctx);
    requestAnimationFrame(t => this.frame(t));
  }
}

function boot() {
  const canvas = document.getElementById('game');
  canvas.width = VW; canvas.height = VH;
  const fit = () => {
    const wrap = canvas.parentElement;
    const ww = wrap.clientWidth || window.innerWidth, wh = wrap.clientHeight || window.innerHeight;
    let s = Math.min(ww / VW, wh / VH);
    canvas.style.width = Math.floor(VW * s) + 'px';
    canvas.style.height = Math.floor(VH * s) + 'px';
  };
  window.addEventListener('resize', fit); fit();
  const game = new Game(canvas);
  window.__game = game; window.__sound = sound;
  const unlock = () => { sound.init(); };
  window.addEventListener('keydown', unlock); window.addEventListener('mousedown', unlock); window.addEventListener('touchstart', unlock); window.addEventListener('gamepadconnected', unlock);
  window.addEventListener('blur', () => { const sc = game.scene; if (sc instanceof PlayScene && !sc.over && !sc.won) sc.paused = true; });
  window.addEventListener('keydown', e => {
    if (e.code === 'KeyF') {
      const el = document.documentElement;
      try { if (!document.fullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen).call(el); else document.exitFullscreen(); } catch (err) { }
    }
  });
  if (/Electron/i.test(navigator.userAgent)) { sound.init(); game.started = true; }
  game.start();
  requestAnimationFrame(t => { game.last = t; game.frame(t); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
