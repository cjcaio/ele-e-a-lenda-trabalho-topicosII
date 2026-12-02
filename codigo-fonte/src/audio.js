// Áudio 100% sintetizado em tempo real (WebAudio). Nenhum arquivo de som.

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Sound {
  constructor() {
    this.ctx = null; this.ready = false; this.muted = false;
    this.music = null; this.musicStep = 0; this.nextStepTime = 0;
    this.heart = 0; this.nextBeat = 0;
    this.recordLevel = 0; this.chase = 0;
    this.ambient = 'none'; this.nextBird = 0; this.nextCricket = 0; this.nextMoan = 0;
  }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    } catch (e) { return; }
    const c = this.ctx;
    this.master = c.createGain(); this.master.gain.value = 0.8;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    this.master.connect(comp); comp.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.gain.value = 0.9; this.sfx.connect(this.master);
    this.mus = c.createGain(); this.mus.gain.value = 0.45; this.mus.connect(this.master);
    this.amb = c.createGain(); this.amb.gain.value = 0.5; this.amb.connect(this.master);
    // reverb
    this.verb = c.createConvolver();
    this.verb.buffer = this._impulse(2.8, 2.2);
    this.verbIn = c.createGain(); this.verbIn.gain.value = 0.6;
    this.verbIn.connect(this.verb); this.verb.connect(this.master);
    // ruído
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
    // vento
    this.wind = c.createBufferSource(); this.wind.buffer = this.noiseBuf; this.wind.loop = true;
    this.windF = c.createBiquadFilter(); this.windF.type = 'lowpass'; this.windF.frequency.value = 380;
    this.windG = c.createGain(); this.windG.gain.value = 0;
    this.wind.connect(this.windF); this.windF.connect(this.windG); this.windG.connect(this.amb);
    this.wind.start();
    // chiado do sol (queimando)
    this.siz = c.createBufferSource(); this.siz.buffer = this.noiseBuf; this.siz.loop = true;
    const sf = c.createBiquadFilter(); sf.type = 'highpass'; sf.frequency.value = 2800;
    this.sizG = c.createGain(); this.sizG.gain.value = 0;
    this.siz.connect(sf); sf.connect(this.sizG); this.sizG.connect(this.sfx);
    this.siz.start();
    // motor
    this.eng1 = c.createOscillator(); this.eng1.type = 'sawtooth'; this.eng1.frequency.value = 42;
    this.eng2 = c.createOscillator(); this.eng2.type = 'square'; this.eng2.frequency.value = 84;
    const ef = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 260;
    this.engG = c.createGain(); this.engG.gain.value = 0;
    this.eng1.connect(ef); this.eng2.connect(ef); ef.connect(this.engG); this.engG.connect(this.sfx);
    this.eng1.start(); this.eng2.start();
    // drone de tensão
    this.drone = [];
    this.droneG = c.createGain(); this.droneG.gain.value = 0;
    const df = c.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 500;
    for (const f of [NOTE(38), NOTE(38) * 1.006, NOTE(45) * 0.997]) {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(df); o.start(); this.drone.push(o);
    }
    df.connect(this.droneG); this.droneG.connect(this.mus); this.droneG.connect(this.verbIn);
    // disco (música abafada da casa da Lenda)
    this.recG = c.createGain(); this.recG.gain.value = 0;
    this.recF = c.createBiquadFilter(); this.recF.type = 'lowpass'; this.recF.frequency.value = 700;
    this.recF.connect(this.recG); this.recG.connect(this.mus);
    this.crackle = c.createBufferSource(); this.crackle.buffer = this.noiseBuf; this.crackle.loop = true;
    const cf = c.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 3000; cf.Q.value = 0.5;
    this.crG = c.createGain(); this.crG.gain.value = 0;
    this.crackle.connect(cf); cf.connect(this.crG); this.crG.connect(this.mus); this.crackle.start();
  }

  // ---------------------------------------------------------------- primitivas
  tone({ type = 'sine', freq = 440, freqEnd = null, dur = 0.2, vol = 0.3, attack = 0.005, bus = null, pan = 0, delay = 0, verb = 0, filter = null }) {
    if (!this.ready || this.muted) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (filter) { const f = c.createBiquadFilter(); f.type = filter.type; f.frequency.value = filter.freq; if (filter.Q) f.Q.value = filter.Q; node.connect(f); node = f; }
    node.connect(g);
    const p = this._pan(pan);
    g.connect(p); p.connect(bus || this.sfx);
    if (verb) { const vg = c.createGain(); vg.gain.value = verb; g.connect(vg); vg.connect(this.verbIn); }
    o.start(t); o.stop(t + dur + 0.05);
  }
  noise({ dur = 0.1, vol = 0.3, type = 'bandpass', freq = 1000, freqEnd = null, Q = 1, bus = null, pan = 0, delay = 0, verb = 0, attack = 0.002 }) {
    if (!this.ready || this.muted) return;
    const c = this.ctx, t = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = Q;
    f.frequency.setValueAtTime(freq, t);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this._pan(pan);
    s.connect(f); f.connect(g); g.connect(p); p.connect(bus || this.sfx);
    if (verb) { const vg = c.createGain(); vg.gain.value = verb; g.connect(vg); vg.connect(this.verbIn); }
    s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }
  _pan(v) {
    const c = this.ctx;
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(v, -1, 1); return p; }
    return c.createGain();
  }

  // ---------------------------------------------------------------- efeitos
  step(kind = 'soft', vol = 0.3, pan = 0) {
    if (kind === 'heavy') {
      this.noise({ dur: 0.09, vol: vol * 0.7, type: 'lowpass', freq: 500, pan });
      this.tone({ type: 'sine', freq: 90, freqEnd: 50, dur: 0.1, vol: vol * 0.6, pan });
    } else if (kind === 'run') {
      this.noise({ dur: 0.06, vol: vol * 0.6, type: 'bandpass', freq: 900, Q: 0.8, pan });
    } else {
      this.noise({ dur: 0.05, vol: vol * 0.25, type: 'lowpass', freq: 700, pan });
    }
  }
  hammer(vol = 0.6, pan = 0) {
    this.noise({ dur: 0.12, vol: vol, type: 'bandpass', freq: 1400, Q: 2, pan, verb: 0.4 });
    this.tone({ type: 'triangle', freq: 180, freqEnd: 70, dur: 0.18, vol: vol * 0.8, pan, verb: 0.3 });
  }
  glass(vol = 0.6, pan = 0) {
    this.noise({ dur: 0.25, vol: vol, type: 'highpass', freq: 3000, pan, verb: 0.3 });
    for (let i = 0; i < 5; i++) this.tone({ type: 'sine', freq: 2500 + Math.random() * 3500, dur: 0.08 + Math.random() * 0.1, vol: vol * 0.25, delay: Math.random() * 0.15, pan });
  }
  whoosh() { this.noise({ dur: 0.25, vol: 0.18, type: 'bandpass', freq: 600, freqEnd: 2200, Q: 1.2 }); }
  pickup() { this.tone({ type: 'sine', freq: 880, dur: 0.12, vol: 0.18 }); this.tone({ type: 'sine', freq: 1320, dur: 0.2, vol: 0.14, delay: 0.07 }); }
  pill() {
    this.tone({ type: 'square', freq: 660, dur: 0.05, vol: 0.06 });
    this.tone({ type: 'sine', freq: 220, freqEnd: 110, dur: 0.2, vol: 0.2, delay: 0.1 });
    this.tone({ type: 'sine', freq: 520, freqEnd: 1040, dur: 0.5, vol: 0.12, delay: 0.25, verb: 0.5 });
  }
  curtain(vol = 0.4, pan = 0) { this.noise({ dur: 0.35, vol: vol * 0.5, type: 'bandpass', freq: 1800, freqEnd: 900, Q: 0.7, pan }); }
  creak(vol = 0.4, pan = 0) {
    this.tone({ type: 'sawtooth', freq: 140, freqEnd: 210, dur: 0.35, vol: vol * 0.25, pan, filter: { type: 'bandpass', freq: 900, Q: 6 } });
  }
  thud(vol = 0.5, pan = 0) { this.tone({ type: 'sine', freq: 110, freqEnd: 40, dur: 0.25, vol, pan }); this.noise({ dur: 0.08, vol: vol * 0.4, type: 'lowpass', freq: 400, pan }); }
  beat(vol = 0.5) {
    this.tone({ type: 'sine', freq: 62, freqEnd: 40, dur: 0.16, vol, bus: this.sfx });
    this.tone({ type: 'sine', freq: 58, freqEnd: 38, dur: 0.14, vol: vol * 0.7, delay: 0.18, bus: this.sfx });
  }
  stinger() {
    for (const n of [50, 51, 56, 62, 63]) this.tone({ type: 'sawtooth', freq: NOTE(n), freqEnd: NOTE(n) * 1.03, dur: 1.2, vol: 0.06, attack: 0.05, verb: 0.6, filter: { type: 'lowpass', freq: 1800 } });
    this.noise({ dur: 0.6, vol: 0.15, type: 'bandpass', freq: 400, freqEnd: 3000, Q: 1 });
  }
  suspicious() { this.tone({ type: 'triangle', freq: NOTE(74), dur: 0.25, vol: 0.12, verb: 0.4 }); this.tone({ type: 'triangle', freq: NOTE(75), dur: 0.4, vol: 0.1, delay: 0.12, verb: 0.4 }); }
  groan(vol = 0.4, pan = 0) {
    this.tone({ type: 'sawtooth', freq: 95, freqEnd: 70, dur: 0.9, vol: vol * 0.3, attack: 0.15, pan, filter: { type: 'bandpass', freq: 500, Q: 3 } });
  }
  moan(vol = 0.3, pan = 0) {
    const f = 80 + Math.random() * 60;
    this.tone({ type: 'sawtooth', freq: f, freqEnd: f * 0.7, dur: 1.4, vol: vol * 0.25, attack: 0.3, pan, verb: 0.5, filter: { type: 'bandpass', freq: 380 + Math.random() * 300, Q: 4 } });
  }
  voice(pitch = 100, vol = 0.3, pan = 0, n = 4) {
    for (let i = 0; i < n; i++) {
      const f = pitch * (0.9 + Math.random() * 0.3);
      const formant = [700, 1100, 450, 900, 600][Math.floor(Math.random() * 5)];
      this.tone({ type: 'sawtooth', freq: f, freqEnd: f * 0.92, dur: 0.11, vol: vol * 0.35, delay: i * 0.12, pan, filter: { type: 'bandpass', freq: formant, Q: 4 } });
    }
  }
  burnHit() { this.noise({ dur: 0.3, vol: 0.25, type: 'highpass', freq: 2000 }); }
  ui(kind = 'move') {
    if (kind === 'move') this.tone({ type: 'square', freq: 440, dur: 0.04, vol: 0.05 });
    else if (kind === 'select') { this.tone({ type: 'square', freq: 523, dur: 0.06, vol: 0.06 }); this.tone({ type: 'square', freq: 784, dur: 0.1, vol: 0.06, delay: 0.06 }); }
    else if (kind === 'back') this.tone({ type: 'square', freq: 330, freqEnd: 220, dur: 0.1, vol: 0.06 });
  }
  type() { this.noise({ dur: 0.02, vol: 0.05, type: 'bandpass', freq: 2500, Q: 3 }); }
  caught() {
    this.hammer(0.9); this.hammer(0.8);
    this.tone({ type: 'sawtooth', freq: NOTE(38), dur: 2.5, vol: 0.2, attack: 0.01, verb: 0.8, filter: { type: 'lowpass', freq: 600 } });
    this.noise({ dur: 1.5, vol: 0.3, type: 'lowpass', freq: 300, verb: 0.6 });
  }
  saved() {
    for (const [i, n] of [62, 65, 69, 74].entries()) this.tone({ type: 'triangle', freq: NOTE(n), dur: 0.8, vol: 0.09, delay: i * 0.09, verb: 0.6 });
  }
  dawn() { for (const [i, n] of [50, 57, 62, 66].entries()) this.tone({ type: 'sine', freq: NOTE(n), dur: 3, vol: 0.08, attack: 0.6, delay: i * 0.3, verb: 0.8 }); }

  // ---------------------------------------------------------------- contínuos
  setSizzle(v) { if (this.ready) this.sizG.gain.setTargetAtTime(this.muted ? 0 : v * 0.18, this.ctx.currentTime, 0.05); }
  setEngine(v, pitch = 1) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.engG.gain.setTargetAtTime(this.muted ? 0 : v * 0.18, t, 0.2);
    this.eng1.frequency.setTargetAtTime(38 * pitch, t, 0.2); this.eng2.frequency.setTargetAtTime(76 * pitch, t, 0.2);
  }
  setDrone(v) { if (this.ready) this.droneG.gain.setTargetAtTime(this.muted ? 0 : v * 0.05, this.ctx.currentTime, 0.8); }
  setHeart(v) { this.heart = v; }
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
    const v = kind === 'day' ? 0.22 : kind === 'night' ? 0.16 : kind === 'inside' ? 0.06 : 0;
    this.windG.gain.setTargetAtTime(this.muted ? 0 : v, t, 0.8);
    this.windF.frequency.setTargetAtTime(kind === 'night' ? 260 : 420, t, 0.8);
  }
  setChase(v) { this.chase = v; }
  playMusic(name) { if (this.music === name) return; this.music = name; this.musicStep = 0; if (this.ready) this.nextStepTime = this.ctx.currentTime + 0.1; }
  stopMusic() { this.music = null; }
  toggleMute() {
    this.muted = !this.muted;
    if (this.ready) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.8, this.ctx.currentTime, 0.05);
    return this.muted;
  }

  // chamado a cada frame
  update() {
    if (!this.ready) return;
    const c = this.ctx, now = c.currentTime;
    // coração
    if (this.heart > 0.05) {
      if (now >= this.nextBeat) {
        this.beat(0.15 + this.heart * 0.45);
        const bpm = 60 + this.heart * 80;
        this.nextBeat = now + 60 / bpm;
      }
    }
    // ambiente
    if (this.ambient === 'day' && now > this.nextBird) {
      this.nextBird = now + 3 + Math.random() * 7;
      const f = 2200 + Math.random() * 1500, pan = Math.random() * 2 - 1;
      for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++)
        this.tone({ type: 'sine', freq: f, freqEnd: f * (1.2 + Math.random() * 0.3), dur: 0.08, vol: 0.035, delay: i * 0.11, pan, bus: this.amb });
    }
    if (this.ambient === 'night' && now > this.nextCricket) {
      this.nextCricket = now + 0.6 + Math.random() * 1.6;
      const pan = Math.random() * 2 - 1;
      for (let i = 0; i < 3; i++) this.tone({ type: 'sine', freq: 4400 + Math.random() * 300, dur: 0.03, vol: 0.02, delay: i * 0.05, pan, bus: this.amb });
    }
    // sequenciador de música
    if (this.music || this.recordLevel > 0.001 || this.chase > 0) {
      const spb = 60 / (this.music === 'chase' ? 140 : 72) / 2; // colcheias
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
    for (const [mult, type, v] of [[1, 'triangle', 1], [2, 'sine', 0.3], [3, 'sine', 0.08]]) {
      const o = c.createOscillator(); o.type = type; o.frequency.value = NOTE(n) * mult;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * v, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(bus || this.mus); g.connect(this.verbIn);
      o.start(t); o.stop(t + dur + 0.05);
    }
  }

  _musicStep(step, t) {
    // Tema original em ré menor: i – VI – III – V
    const chords = [[50, 53, 57, 62], [46, 50, 53, 58], [53, 57, 60, 65], [45, 49, 52, 57]];
    const melody = [74, -1, 72, -1, 69, -1, 70, 69, 65, -1, -1, -1, 67, -1, 69, -1, 72, -1, 70, -1, 69, 65, 64, -1, 62, -1, -1, -1, -1, -1, -1, -1];
    if (this.music === 'title' || this.music === 'story' || this.music === 'credits') {
      const bar = Math.floor(step / 8) % 4, s = step % 8;
      const ch = chords[bar];
      const arp = [0, 1, 2, 3, 2, 1, 2, 1];
      const vol = this.music === 'story' ? 0.05 : 0.07;
      if (this.music !== 'story' || s % 2 === 0) this._pianoNote(ch[arp[s]] + (s === 0 ? -12 : 0), t, s === 0 ? vol * 1.3 : vol);
      if (this.music !== 'story') {
        const m = melody[step % 32];
        if (m > 0 && Math.floor(step / 32) % 2 === 1) this._pianoNote(m, t, 0.06, 2.2);
      }
    }
    if (this.music === 'day') {
      // notas esparsas e dissonantes sobre o drone
      if (step % 16 === 0 && Math.random() < 0.6) {
        const pool = [62, 63, 69, 70, 74, 75];
        this._pianoNote(pool[Math.floor(Math.random() * pool.length)], t, 0.035, 3);
      }
    }
    if (this.chase > 0.01) {
      const bass = [38, 38, 41, 38, 40, 38, 37, 38];
      const c = this.ctx;
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NOTE(bass[step % 8]);
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12 * this.chase, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(f); f.connect(g); g.connect(this.mus); o.start(t); o.stop(t + 0.25);
    }
    if (this.recordLevel > 0.001) {
      // valsa de vitrola (original), abafada pela casa
      const waltz = [[62, 66, 69], [-1], [74], [73], [-1], [71], [69, 73, 76], [-1], [74], [69], [-1], [66], [67, 71, 74], [-1], [71], [69], [-1], [67], [66, 69, 74], [-1], [-1], [-1], [-1], [-1]];
      const ev = waltz[step % waltz.length];
      for (const n of ev) if (n > 0) this._pianoNote(n - 12, t, 0.5, 1.2, this.recF);
      if (step % 3 === 0) this._pianoNote([38, 43, 45, 38][Math.floor(step / 6) % 4], t, 0.5, 1.0, this.recF);
    }
  }
}

export const sound = new Sound();
