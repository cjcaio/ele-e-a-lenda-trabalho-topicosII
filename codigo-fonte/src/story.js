// Narrativa, telas de menu, relatório e créditos.
import { VW, VH } from './render.js';
import { sound } from './audio.js';
import { makeCanvas, rng } from './sprites.js';
import { LEVELS } from './levels.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// --------------------------------------------------------------------------- textos (originais)
export const STORIES = {
  abertura: [
    { art: 'city', lines: ['Califórnia, fim dos anos 1970.', 'Uma praga varreu o mundo. Quem não morreu, mudou.'] },
    { art: 'city', lines: ['Os mortos que voltaram vagam sem mente.', 'Nós, os vivos infectados, ainda pensamos. Ainda amamos. Ainda lembramos.'] },
    { art: 'sun', lines: ['Mas o sol nos queima. O alho nos adoece.', 'E quando o dia nasce, caímos num sono do qual ninguém nos acorda.'] },
    { art: 'house', lines: ['É de dia que ele vem.', 'Os nossos o chamam de muitos nomes. Eu o chamo de Lenda.'] },
    { art: 'house', lines: ['Meu nome é Ruth.', 'Esta é a história dele, contada por quem ele caçava.'] },
  ],
  apos_prologo: [
    { art: 'door', lines: ['Acordei com o anoitecer. A porta da frente estava aberta.', 'Havia alho pendurado no batente.'] },
    { art: 'bed', lines: ['Debaixo da cama, Tomás.', 'Uma estaca de madeira no peito.'] },
    { art: 'house', lines: ['Do outro lado da rua, numa casa de janelas pregadas,', 'um homem ouvia discos e bebia até a noite passar.'] },
    { art: 'house', lines: ['Ele tinha um nome: Robert Neville.', 'Para nós, ele era o monstro que caminha de dia.'] },
  ],
  antes_dia1: [
    { art: 'pills', lines: ['Meses depois.', 'A colônia criou um remédio que segura a doença. Em pílulas.'] },
    { art: 'pills', lines: ['Com elas, alguns de nós conseguem ficar acordados de dia.', 'Por pouco tempo. Sob a sombra. Com muito medo.'] },
    { art: 'city', lines: ['Eu me ofereci para ser vigia.', 'Seguir a rotina da Lenda e tirar os nossos do caminho da estaca.'] },
    { art: 'city', lines: ['Os adormecidos não acordam antes do anoitecer.', 'É preciso carregá-los até os túneis da colônia.'] },
  ],
  interludio1: [
    { art: 'house', lines: ['À noite, os mortos cercam a casa dele.', 'Um deles grita o nome dele até a voz sumir.'] },
    { art: 'house', lines: ['Ben Cortman. Era vizinho dele, antes de tudo.', 'A Lenda o procura todos os dias. Nunca o encontra.'] },
    { art: 'city', lines: ['Para a Lenda, não há diferença entre eles e nós.', 'Um corpo dormindo é um corpo para a estaca.'] },
    { art: 'pills', lines: ['Amanhã vou a uma rua com três casas.', 'As pílulas agora são minhas. Sem elas, o sono me derruba onde eu estiver.'] },
  ],
  interludio2: [
    { art: 'lab', lines: ['Ele leva corpos para casa. Dizem que usa um microscópio.', 'Que procura, entre lâminas de vidro, a explicação para nós.'] },
    { art: 'lab', lines: ['Encontrou um germe no nosso sangue.', 'Aprendeu por que o sol nos fere e por que a estaca nos mata.'] },
    { art: 'dog', lines: ['Contam que ele tentou fazer amizade com um cachorro de rua.', 'O bicho tremia e fugia dele.'] },
    { art: 'city', lines: ['Amanhã ele vai a um quarteirão inteiro. Temos muita gente lá.', 'Levo garrafas vazias. Barulho é a única arma que temos.'] },
  ],
  interludio3: [
    { art: 'church', lines: ['A colônia decidiu: alguém precisa chegar perto dele.', 'Saber o que ele sabe. Saber se ele vai parar.'] },
    { art: 'church', lines: ['Eu me ofereci de novo.', 'Ele matou meu marido. Eu queria ver o rosto dele.'] },
    { art: 'sun', lines: ['Amanhã os nossos deixam a igreja pelos túneis.', 'Enquanto isso, eu me deixo ver. Ele sempre segue o que vê.'] },
    { art: 'sun', lines: ['Seja vista. Não seja pega.', 'Mantenha a Lenda longe da igreja até todos saírem.'] },
  ],
  captura: [
    { art: 'sun', lines: ['Ele me alcançou no campo, como planejado.', 'Fingi ser como ele: humana, sozinha, assustada.'] },
    { art: 'house', lines: ['Vivi dias dentro da casa dele.', 'Ele desconfiava de mim. Eu também desconfiava de mim.'] },
    { art: 'letter', lines: ['Quando ele descobriu, eu fugi.', 'Deixei uma carta sobre a mesa.'] },
    { art: 'letter', lines: ['"Fui mandada para vigiar você. Meu marido foi um dos que você matou.', 'Eu queria te odiar e não consegui. Fuja. Eles virão. — Ruth"'] },
    { art: 'house', lines: ['Ele leu a carta.', 'E não fugiu.'] },
  ],
  antes_epilogo: [
    { art: 'trucks', lines: ['Viemos à noite, em caminhões.', 'Acabamos com os mortos que cercavam a casa. Não foi bonito.'] },
    { art: 'trucks', lines: ['Ele resistiu. Foi ferido. Foi levado.', 'Agora está numa cela, e a colônia inteira quer vê-lo.'] },
  ],
};

export function finalStory(game) {
  const saved = game.progress.saved.length, lost = game.progress.lost.length;
  return [
    { art: 'cell', lines: ['Ele foi até a janela da cela e viu nossos rostos.', 'Centenas. Em silêncio.'] },
    { art: 'cell', lines: ['Nós o olhávamos com o mesmo medo com que ele,', 'um dia, olhou para nós.'] },
    { art: 'cell', lines: ['Ele entendeu. Para o mundo novo, ele era o pesadelo.', 'A história contada às crianças. O monstro que caminha de dia.'] },
    { art: 'sun', lines: ['A estaca. O martelo. O alho.', 'Um dia, tudo isso vai ser só superstição.'] },
    { art: 'title', lines: [saved ? `Você salvou ${saved} dos nossos.` + (lost ? ` ${lost} não voltaram.` : ' Ninguém ficou para trás.') : 'Ninguém foi salvo. Mas alguém lembrou.', ''] , big: 'ELE É A LENDA.' },
  ];
}

export const CAMPAIGN = [
  { story: 'abertura' },
  { level: 'prologo' },
  { story: 'apos_prologo' },
  { story: 'antes_dia1' },
  { level: 'dia1' },
  { story: 'interludio1' },
  { level: 'dia2' },
  { story: 'interludio2' },
  { level: 'dia3' },
  { story: 'interludio3' },
  { level: 'dia4' },
  { story: 'captura' },
  { story: 'antes_epilogo' },
  { level: 'epilogo' },
  { story: finalStory },
  { credits: true },
];

// --------------------------------------------------------------------------- ilustrações (pixel art procedural, 240x100 ampliado 2x)
const ART = {};
function artCanvas(name, t) {
  const c = makeCanvas(240, 100), x = c.getContext('2d');
  const r = rng(name.length * 977);
  const px = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const sky = (top, bot) => { const g = x.createLinearGradient(0, 0, 0, 100); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, 240, 100); };
  const stars = () => { for (let i = 0; i < 40; i++) { const a = r(); px(Math.floor(r() * 240), Math.floor(r() * 50), 1, 1, a < 0.2 ? '#c8d0e8' : '#5a6488'); } };
  const moon = (mx, my) => { x.fillStyle = '#d8dce8'; x.beginPath(); x.arc(mx, my, 9, 0, 7); x.fill(); x.fillStyle = '#b8bccc'; px(mx - 3, my - 2, 2, 2, '#b8bccc'); px(mx + 2, my + 3, 3, 2, '#b8bccc'); };
  const houses = (base, col, lit) => {
    let hx = -5;
    while (hx < 245) {
      const w = 22 + Math.floor(r() * 18), h = 16 + Math.floor(r() * 14);
      px(hx, base - h, w, h, col);
      x.fillStyle = col; x.beginPath(); x.moveTo(hx - 2, base - h); x.lineTo(hx + w / 2, base - h - 9); x.lineTo(hx + w + 2, base - h); x.fill();
      if (lit && r() < 0.35) px(hx + 5, base - h + 5, 4, 4, '#e8b860');
      hx += w + 4 + Math.floor(r() * 8);
    }
  };
  const figure = (fx, fy, col, h = 12) => { px(fx - 1, fy - h, 3, 3, col); px(fx - 2, fy - h + 3, 5, h - 6, col); px(fx - 2, fy - 3, 2, 3, col); px(fx + 1, fy - 3, 2, 3, col); };
  switch (name) {
    case 'city': sky('#0a0d1c', '#1e2440'); stars(); moon(190, 22); houses(80, '#0e1018', false); px(0, 80, 240, 20, '#0a0b10'); px(0, 86, 240, 1, '#2a2e3a');
      for (let i = 0; i < 240; i += 16) px(i, 92, 8, 1, '#3a3a30'); break;
    case 'sun': sky('#f0c070', '#c06040'); x.fillStyle = '#fff2c0'; x.beginPath(); x.arc(120, 70, 18, 0, 7); x.fill();
      houses(84, '#3a2018', false); px(0, 84, 240, 16, '#2a160f');
      for (let i = 0; i < 12; i++) { x.strokeStyle = 'rgba(255,240,190,0.25)'; x.beginPath(); x.moveTo(120, 70); const a = Math.PI + i / 11 * Math.PI; x.lineTo(120 + Math.cos(a) * 200, 70 + Math.sin(a) * 200); x.stroke(); }
      break;
    case 'house': {
      sky('#080a16', '#1a1e34'); stars(); moon(40, 20);
      px(70, 40, 100, 45, '#14121a'); x.fillStyle = '#14121a'; x.beginPath(); x.moveTo(62, 40); x.lineTo(120, 14); x.lineTo(178, 40); x.fill();
      for (const wx of [82, 140]) { px(wx, 52, 18, 14, '#0a0a0e'); for (let j = 0; j < 3; j++) px(wx - 2, 53 + j * 5, 22, 2, '#4a3a26'); const fl = 0.5 + 0.5 * Math.sin(t * 6 + wx); px(wx + 3, 55, 12, 1, `rgba(232,184,96,${0.5 + fl * 0.4})`); px(wx + 4, 60, 10, 1, `rgba(232,184,96,${0.4 + fl * 0.3})`); }
      px(112, 62, 16, 23, '#0a0a0e'); px(116, 66, 8, 6, '#9aa4b0'); // espelho na porta
      for (let i = 0; i < 6; i++) px(74 + i * 16, 41, 2, 4, '#d8d0b0'); // alho
      px(0, 85, 240, 15, '#08080c');
      const fig = [[30, 90], [52, 92], [190, 91], [210, 89], [98, 95], [150, 96], [228, 93]];
      fig.forEach(([fx, fy], i) => figure(fx + Math.sin(t * 0.7 + i) * 2, fy, '#1e2228', 11 + (i % 3)));
      figure(120 + Math.sin(t) * 1.5, 97, '#262a30', 14);
      break;
    }
    case 'door': sky('#0a0c16', '#14182a'); px(90, 10, 60, 90, '#2a2026'); px(98, 18, 44, 82, '#0a080c'); px(98, 18, 6, 82, '#4a3622');
      for (let i = 0; i < 5; i++) { px(102 + i * 8, 12, 1, 6, '#5a6a3a'); px(100 + i * 8, 18, 5, 5, '#e0d8bc'); }
      px(0, 96, 240, 4, '#1a1418'); break;
    case 'bed': sky('#08060a', '#140c10'); px(50, 50, 140, 30, '#2a2030'); px(55, 45, 30, 12, '#5a5460'); px(50, 80, 140, 6, '#0a080c');
      px(60, 86, 120, 14, '#000'); px(118, 70, 4, 22, '#6a4a2a'); px(118, 70, 2, 22, '#8a6a44'); px(100, 92, 40, 3, '#5a1418'); break;
    case 'pills': sky('#0e0a16', '#1e1428'); px(100, 30, 40, 55, '#d8d0c0'); px(100, 24, 40, 10, '#a02a32'); px(104, 40, 32, 30, '#e8e0d0');
      for (let i = 0; i < 6; i++) { const a = t * 0.5 + i; px(120 + Math.cos(a) * 45, 60 + Math.sin(a) * 18, 4, 3, '#c8a8e8'); }
      x.fillStyle = 'rgba(200,160,255,0.15)'; x.beginPath(); x.arc(120, 55, 40, 0, 7); x.fill(); break;
    case 'lab': sky('#0c0a0a', '#1a1412'); px(40, 70, 160, 6, '#3a2a1c'); px(40, 76, 160, 24, '#140e0a');
      px(110, 30, 8, 40, '#4a4a52'); px(100, 64, 30, 6, '#3a3a42'); px(106, 26, 16, 8, '#5a5a62'); px(118, 40, 14, 4, '#4a4a52');
      x.fillStyle = 'rgba(255,220,150,0.25)'; x.beginPath(); x.moveTo(170, 10); x.lineTo(140, 70); x.lineTo(200, 70); x.fill(); px(165, 6, 12, 6, '#2a2a2a');
      for (let i = 0; i < 4; i++) px(60 + i * 10, 66, 6, 4, '#7ab0c8'); break;
    case 'dog': sky('#c8a070', '#6a4830'); houses(82, '#3a2a20', false); px(0, 82, 240, 18, '#2a1e16');
      px(140, 72, 16, 7, '#1a1410'); px(154, 68, 6, 6, '#1a1410'); px(141, 79, 2, 4, '#1a1410'); px(152, 79, 2, 4, '#1a1410'); px(137, 70, 4, 2, '#1a1410');
      figure(60, 84, '#0e0a08', 16); break;
    case 'church': sky('#1a1428', '#3a2a40'); stars(); px(90, 30, 60, 60, '#120e16'); px(112, 8, 16, 26, '#120e16'); px(118, 0, 4, 10, '#120e16'); px(114, 4, 12, 3, '#120e16');
      px(112, 60, 16, 30, '#0a080c'); x.fillStyle = 'rgba(160,140,220,0.4)'; x.beginPath(); x.arc(120, 46, 6, 0, 7); x.fill();
      px(0, 90, 240, 10, '#0a080c'); for (let i = 0; i < 8; i++) px(20 + i * 26, 84, 6, 8, '#2a2830'); break;
    case 'letter': sky('#16120e', '#0e0a08'); px(70, 15, 100, 80, '#d8ccb0'); px(70, 15, 100, 3, '#b8ac90');
      for (let i = 0; i < 9; i++) { const w = 60 + Math.floor(r() * 20); for (let k = 0; k < w; k += 3 + Math.floor(r() * 3)) px(80 + k, 26 + i * 7, 2, 1, '#4a3a2a'); }
      px(140, 86, 20, 1, '#6a2a2a'); break;
    case 'trucks': sky('#06070c', '#10121c'); stars(); houses(78, '#0a0b10', true); px(0, 78, 240, 22, '#08080a');
      for (const [tx, d] of [[30, 1], [130, 0.8]]) { px(tx, 60, 50, 20, '#1a1c20'); px(tx + 50, 66, 18, 14, '#22242a'); px(tx + 6, 78, 10, 6, '#000'); px(tx + 50, 78, 10, 6, '#000');
        x.fillStyle = `rgba(255,240,180,${0.25 * d})`; x.beginPath(); x.moveTo(tx + 68, 72); x.lineTo(tx + 140, 60); x.lineTo(tx + 140, 92); x.fill(); px(tx + 66, 70, 3, 4, '#fff0c0'); }
      break;
    case 'cell': sky('#0a0a12', '#141420'); px(60, 0, 120, 70, '#1e1e26'); px(90, 15, 60, 40, '#0c0c12');
      x.fillStyle = '#2a2a30'; x.beginPath(); x.arc(120, 38, 11, 0, 7); x.fill(); px(108, 48, 24, 10, '#2a2a30');
      px(115, 36, 2, 2, '#6a8aaa'); px(123, 36, 2, 2, '#6a8aaa');
      for (let i = 0; i < 6; i++) px(92 + i * 11, 15, 2, 40, '#7a7a84');
      for (let i = 0; i < 60; i++) { const hx = (i * 37) % 240, hy = 74 + (i % 4) * 7; x.fillStyle = i % 5 === 0 ? '#2a2430' : '#18141c'; x.beginPath(); x.arc(hx, hy, 6, 0, 7); x.fill(); px(hx - 7, hy + 4, 14, 20, x.fillStyle); }
      for (let i = 0; i < 20; i++) { const hx = (i * 53 + 11) % 240, hy = 74 + (i % 4) * 7; px(hx - 2, hy - 1, 1, 1, '#c23a42'); px(hx + 2, hy - 1, 1, 1, '#c23a42'); }
      break;
    case 'title': sky('#08060c', '#1a0e14'); stars(); moon(120, 40); houses(92, '#0a080c', false); break;
    default: sky('#000', '#111');
  }
  return c;
}
export function drawArt(ctx, name, t, y = 10) {
  // arte animada: algumas são redesenhadas a cada 0.1s
  const animated = ['house', 'pills'].includes(name);
  const key = name + (animated ? Math.floor(t * 10) : '');
  if (!ART[key]) { if (animated) for (const k of Object.keys(ART)) if (k.startsWith(name) && k !== name) delete ART[k]; ART[key] = artCanvas(name, t); }
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(ART[key], 0, 0, 240, 100, 0, y, VW, 200);
}

// --------------------------------------------------------------------------- cenas
export class StoryScene {
  constructor(game, pages, done) {
    this.game = game; this.pages = pages || [{ lines: ['...'] }]; this.done = done;
    this.i = 0; this.chars = 0; this.t = 0; this.fade = 0; this.out = 0;
    sound.playMusic('story'); sound.setDrone(0); sound.setHeart(0); sound.setChase(0); sound.setSizzle(0); sound.setEngine(0);
    sound.setAmbient('night');
  }
  get full() { return this.pages[this.i].lines.join('\n'); }
  update(dt) {
    const I = this.game.input;
    this.t += dt; this.fade = Math.min(1, this.fade + dt * 2);
    if (this.out) { this.out += dt; if (this.out > 0.6) this.done(); return; }
    const before = Math.floor(this.chars);
    this.chars += dt * 38;
    if (Math.floor(this.chars) > before && Math.floor(this.chars) < this.full.length && this.full[Math.floor(this.chars)] !== ' ') sound.type();
    if (I.pressed('skip') || I.pressed('back')) { this.out = 0.001; sound.ui('back'); return; }
    if (I.pressed('confirm') || I.pressed('interact') || I.mouse.pressed) {
      if (this.chars < this.full.length) this.chars = this.full.length;
      else if (this.i < this.pages.length - 1) { this.i++; this.chars = 0; this.fade = 0; sound.ui('move'); }
      else { this.out = 0.001; sound.ui('select'); }
    }
  }
  draw(ctx) {
    const F = this.game.font, p = this.pages[this.i];
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH);
    ctx.globalAlpha = this.fade * (this.out ? 1 - this.out / 0.6 : 1);
    if (p.art) drawArt(ctx, p.art, this.t, 6);
    const g = ctx.createLinearGradient(0, 150, 0, 210); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = g; ctx.fillRect(0, 150, VW, 60);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 206, VW, VH - 206);
    let shown = Math.floor(this.chars), y = 212;
    for (const line of p.lines) {
      const s = line.slice(0, Math.max(0, shown));
      F.draw(ctx, s, VW / 2, y, '#e8e0d0', { align: 'center' });
      shown -= line.length + 1; y += 14;
    }
    if (p.big && this.chars >= this.full.length) F.draw(ctx, p.big, VW / 2, 92, '#e8d8c0', { align: 'center', scale: 3, outline: '#000' });
    ctx.globalAlpha = 1;
    F.draw(ctx, `${this.i + 1}/${this.pages.length}`, 8, VH - 12, '#4a4640');
    if (this.chars >= this.full.length && Math.sin(this.t * 5) > -0.3) F.draw(ctx, `[${this.game.input.label('confirm')}] continuar   [${this.game.input.label('skip')}] pular`, VW - 8, VH - 12, '#7d776e', { align: 'right' });
  }
}

export class TitleScene {
  constructor(game) {
    this.game = game; this.t = 0; this.sel = 0; this.flash = 0;
    this.buildItems();
  }
  buildItems() {
    const g = this.game;
    this.items = [];
    if (g.progress.step > 0) this.items.push({ t: 'Continuar', f: () => g.continueGame() });
    this.items.push({ t: 'Novo jogo', f: () => g.newGame() });
    this.items.push({ t: 'Capítulos', f: () => { g.scene = new ChaptersScene(g); } });
    this.items.push({ t: () => 'Dificuldade: ' + (g.settings.difficulty === 'historia' ? 'História' : 'Normal'), f: () => { g.settings.difficulty = g.settings.difficulty === 'historia' ? 'normal' : 'historia'; g.save(); } });
    this.items.push({ t: 'Controles', f: () => { g.scene = new ControlsScene(g); } });
    this.items.push({ t: 'Créditos', f: () => { g.scene = new CreditsScene(g); } });
    if (/Electron/i.test(navigator.userAgent)) this.items.push({ t: 'Sair', f: () => window.close() });
  }
  update(dt) {
    const I = this.game.input;
    this.t += dt;
    const d = I.menuDelta();
    if (d) { this.sel = (this.sel + d + this.items.length) % this.items.length; sound.ui('move'); }
    // mouse
    if (I.mouse.moved || I.mouse.pressed) {
      this.items.forEach((it, i) => { const y = 162 + i * 13; if (I.mouse.y >= y - 1 && I.mouse.y < y + 12 && Math.abs(I.mouse.x - VW / 2) < 90) { if (this.sel !== i && I.mouse.moved) { this.sel = i; sound.ui('move'); } if (I.mouse.pressed) this._go(i); } });
    }
    if (I.pressed('confirm') || I.pressed('interact')) this._go(this.sel);
    if (I.pressed('mute')) sound.toggleMute();
  }
  _go(i) { sound.init(); sound.ui('select'); this.items[i].f(); this.buildItems(); if (this.sel >= this.items.length) this.sel = 0; }
  draw(ctx) {
    const F = this.game.font;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH);
    drawArt(ctx, 'house', this.t, -10);
    const g = ctx.createLinearGradient(0, 110, 0, 190); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.95)');
    ctx.fillStyle = g; ctx.fillRect(0, 110, VW, 80); ctx.fillStyle = 'rgba(0,0,0,0.95)'; ctx.fillRect(0, 190, VW, 80);
    const wob = Math.sin(this.t * 0.8) * 1;
    F.draw(ctx, 'ELE É A LENDA', VW / 2, 98 + wob, '#e8dcc8', { align: 'center', scale: 4, outline: '#2a0808' });
    F.draw(ctx, 'uma releitura de "Eu Sou a Lenda", de Richard Matheson', VW / 2, 148, '#9a8a80', { align: 'center' });
    this.items.forEach((it, i) => {
      const sel = i === this.sel;
      const t = typeof it.t === 'function' ? it.t() : it.t;
      F.draw(ctx, (sel ? '> ' : '') + t + (sel ? ' <' : ''), VW / 2, 162 + i * 13, sel ? '#f0d890' : '#7d776e', { align: 'center' });
    });
    F.draw(ctx, 'Game design: Caio Queiroz', 6, VH - 12, '#4a4640');
    F.draw(ctx, 'M: som', VW - 6, VH - 12, '#4a4640', { align: 'right' });
    if (!this.game.started && Math.sin(this.t * 3) > 0) F.draw(ctx, 'clique ou pressione uma tecla para ativar o som', VW / 2, VH - 24, '#5a5650', { align: 'center' });
    if (this.game.input.keys.size || this.game.input.mouse.down) this.game.started = true;
  }
}

export class ChaptersScene {
  constructor(game) {
    this.game = game; this.t = 0; this.sel = 0;
    this.items = [];
    CAMPAIGN.forEach((s, i) => { if (s.level && LEVELS[s.level]) this.items.push({ i, cfg: LEVELS[s.level] }); });
  }
  update(dt) {
    const I = this.game.input; this.t += dt;
    const d = I.menuDelta();
    if (d) { this.sel = (this.sel + d + this.items.length + 1) % (this.items.length + 1); sound.ui('move'); }
    if (I.pressed('back')) { sound.ui('back'); this.game.toTitle(); return; }
    if (I.pressed('confirm') || I.pressed('interact')) {
      if (this.sel === this.items.length) { sound.ui('back'); this.game.toTitle(); return; }
      const it = this.items[this.sel];
      sound.ui('select'); this.game.runStep(it.i);
    }
  }
  draw(ctx) {
    const F = this.game.font;
    ctx.fillStyle = '#07070b'; ctx.fillRect(0, 0, VW, VH);
    F.draw(ctx, 'CAPÍTULOS', VW / 2, 24, '#e8d8a0', { align: 'center', scale: 2 });
    this.items.forEach((it, k) => {
      const open = true;
      const sel = k === this.sel;
      const label = open ? `${it.cfg.title} — ${it.cfg.subtitle}` : `${it.cfg.title} — bloqueado`;
      F.draw(ctx, (sel ? '> ' : '  ') + label, 120, 64 + k * 16, open ? (sel ? '#f0d890' : '#b9b0a0') : '#4a4640');
    });
    const sel = this.sel === this.items.length;
    F.draw(ctx, (sel ? '> ' : '  ') + 'Voltar', 120, 64 + this.items.length * 16 + 8, sel ? '#f0d890' : '#7d776e');
  }
}

export class ControlsScene {
  constructor(game) { this.game = game; }
  update() { const I = this.game.input; if (I.pressed('back') || I.pressed('confirm') || I.pressed('interact') || I.mouse.pressed) { sound.ui('back'); this.game.toTitle(); } }
  draw(ctx) {
    const F = this.game.font;
    ctx.fillStyle = '#07070b'; ctx.fillRect(0, 0, VW, VH);
    F.draw(ctx, 'CONTROLES', VW / 2, 20, '#e8d8a0', { align: 'center', scale: 2 });
    F.draw(ctx, 'TECLADO E MOUSE', 40, 52, '#8a8070');
    const kb = [['WASD / setas', 'mover (andar é silencioso)'], ['Shift (segurar)', 'correr — rápido, mas faz barulho'], ['E / Espaço', 'interagir: esconder, carregar, cortina'], ['Q / clique esq.', 'arremessar garrafa (mira no mouse)'], ['R', 'tomar pílula (recupera a lucidez)'], ['Esc / P', 'pausa'], ['M', 'liga/desliga o som'], ['F', 'tela cheia']];
    kb.forEach(([k, v], i) => { F.draw(ctx, k, 40, 64 + i * 11, '#e8b84a'); F.draw(ctx, v, 152, 64 + i * 11, '#b9b0a0'); });
    F.draw(ctx, 'CONTROLE (Xbox / PlayStation)', 40, 158, '#8a8070');
    const pad = [['Analógico esquerdo', 'mover'], ['RT/RB (R2/R1)', 'correr'], ['A (X no PS)', 'interagir'], ['X (Quadrado)', 'arremessar — mira no analógico direito'], ['Y (Triângulo)', 'tomar pílula'], ['Start / Options', 'pausa']];
    pad.forEach(([k, v], i) => { F.draw(ctx, k, 40, 172 + i * 11, '#e8b84a'); F.draw(ctx, v, 152, 172 + i * 11, '#b9b0a0'); });
    F.draw(ctx, '[Enter] voltar', VW - 10, VH - 12, '#5a5650', { align: 'right' });
  }
}

export class ReportScene {
  constructor(game, play, next) {
    this.game = game; this.play = play; this.next = next; this.t = 0;
    sound.playMusic('story');
  }
  update(dt) {
    this.t += dt;
    const I = this.game.input;
    if (this.t > 0.8 && (I.pressed('confirm') || I.pressed('interact') || I.mouse.pressed)) { sound.ui('select'); this.next(); }
  }
  draw(ctx) {
    const F = this.game.font, s = this.play.stats, cfg = this.play.cfg;
    ctx.fillStyle = '#07060a'; ctx.fillRect(0, 0, VW, VH);
    drawArt(ctx, cfg.night ? 'city' : 'sun', this.t, -60);
    ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(0, 0, VW, VH);
    F.draw(ctx, `FIM DO ${cfg.title}`, VW / 2, 18, '#e8d8a0', { align: 'center', scale: 2 });
    F.draw(ctx, cfg.subtitle, VW / 2, 42, '#8a8070', { align: 'center' });
    let y = 66;
    if (this.play.sleepers.length) {
      F.draw(ctx, 'SALVOS', 70, y, '#9ad0b0');
      F.draw(ctx, 'PERDIDOS', 270, y, '#e07070');
      const saved = this.play.sleepers.filter(x => x.state === 'saved');
      const lost = this.play.sleepers.filter(x => x.state === 'staked');
      const alive = this.play.sleepers.filter(x => x.state !== 'saved' && x.state !== 'staked');
      saved.forEach((x, i) => F.draw(ctx, `${x.name} — ${x.bio}`, 70, y + 14 + i * 11, '#c8e0d0'));
      lost.forEach((x, i) => F.draw(ctx, `${x.name} — ${x.bio}`, 270, y + 14 + i * 11, '#d8a0a0'));
      if (!saved.length) F.draw(ctx, 'ninguém', 70, y + 14, '#5a5650');
      if (!lost.length) F.draw(ctx, 'ninguém', 270, y + 14, '#5a5650');
      if (alive.length) F.draw(ctx, `Sobreviveram escondidos: ${alive.map(a => a.name).join(', ')}`, VW / 2, y + 70, '#b9b0a0', { align: 'center' });
      y += 92;
    }
    const lines = [
      `Tempo sob o olhar da Lenda: ${s.seenTime.toFixed(1)}s`,
      `Perseguições: ${s.chases}   •   Vezes que ele ouviu você: ${s.heard}`,
      `Esconderijos usados: ${s.hides}   •   Pílulas: ${s.pills}   •   Garrafas: ${s.throws}`,
    ];
    lines.forEach((l, i) => F.draw(ctx, l, VW / 2, y + i * 12, '#a8a090', { align: 'center' }));
    let rank = 'SOMBRA';
    if (s.seenTime > 6 || s.chases > 1) rank = 'VULTO';
    if (s.chases > 3) rank = 'PRESA';
    if (s.seenTime < 1 && !s.chases) rank = 'FANTASMA';
    if (this.play.sleepers.length || s.seenTime) F.draw(ctx, `Avaliação de furtividade: ${rank}`, VW / 2, y + 44, '#e8b84a', { align: 'center' });
    if (this.t > 0.8 && Math.sin(this.t * 4) > -0.4) F.draw(ctx, `[${this.game.input.label('confirm')}] continuar`, VW / 2, VH - 16, '#7d776e', { align: 'center' });
  }
}

export class CreditsScene {
  constructor(game) { this.game = game; this.t = 0; sound.playMusic('credits'); sound.setDrone(0); }
  update(dt) {
    this.t += dt;
    const I = this.game.input;
    if (this.t > 1.5 && (I.pressed('confirm') || I.pressed('back') || I.pressed('interact') || I.mouse.pressed)) { sound.ui('back'); this.game.toTitle(); }
  }
  draw(ctx) {
    const F = this.game.font;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH);
    drawArt(ctx, 'title', this.t, -40);
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, VW, VH);
    const lines = [
      ['ELE É A LENDA', '#e8dcc8', 2],
      ['', '', 1],
      ['Game design', '#8a8070', 1], ['Caio Jorge da Cunha Queiroz', '#e8e0d0', 1], ['', '', 1],
      ['Baseado no romance', '#8a8070', 1], ['"Eu Sou a Lenda" (I Am Legend, 1954), de Richard Matheson', '#e8e0d0', 1], ['', '', 1],
      ['Programação, pixel art, fonte e sons', '#8a8070', 1], ['criados em código para este projeto (HTML5 Canvas + WebAudio)', '#e8e0d0', 1],
      ['protótipo desenvolvido com auxílio de IA (Claude, da Anthropic)', '#b9b0a0', 1], ['', '', 1],
      ['Nenhum asset de terceiros foi usado.', '#b9b0a0', 1], ['', '', 1],
      ['Disciplina de Game Design — 8º período — EST/UEA', '#8a8070', 1], ['', '', 1],
      ['Obrigado por jogar.', '#e8b84a', 1],
    ];
    let y = VH - this.t * 18;
    if (y < 20) y = 20;
    for (const [t, c, s] of lines) { if (t) F.draw(ctx, t, VW / 2, y, c, { align: 'center', scale: s }); y += s === 2 ? 26 : 12; }
  }
}
