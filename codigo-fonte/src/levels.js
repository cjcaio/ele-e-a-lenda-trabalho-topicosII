// Fases desenhadas à mão em ASCII (blocos sobrepostos numa grade).
// Legenda: # parede  O janela (cortina aberta)  o janela (fechada)  D porta  . madeira  _ piso frio  ~ tapete
// , grama  ; terra  = asfalto  - faixa  : calçada  r pérgola (sombra)  Y árvore  c carro  f cerca
// A guarda-roupa  B cama  L banheira  S sofá  T mesa  K bancada  F geladeira  E estante  v TV  x caixas
// H alçapão (toca)  P jogadora  N carro da Lenda  z adormecido  p pílula  g garrafa  a alho
// Z morto-vivo  C Cortman  M Tomás  Q multidão  J Lenda presa  U vitrola  w tábuas  X grades  G lápide  R banco  l lampião
import { sound } from './audio.js';
import { Sleeper, Wanderer, clamp } from './entities.js';
import { CHAR_PALS } from './sprites.js';

const rep = (s, n) => s.repeat(n);
function grid(w, h, fill) { return Array.from({ length: h }, () => Array(w).fill(fill)); }
function put(g, x, y, rows, name = '') {
  const w = rows[0].length;
  rows.forEach((r, j) => {
    if (r.length !== w) throw new Error(`bloco ${name} linha ${j} tem ${r.length} (esperado ${w}): ${r}`);
    for (let i = 0; i < r.length; i++) if (r[i] !== '?') g[y + j][x + i] = r[i];
  });
}
function fillRect(g, x0, y0, x1, y1, ch) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; }
function set(g, pts, ch) { for (const [x, y] of pts) g[y][x] = ch; }
const done = (g) => g.map(r => r.join(''));

// ============================================================ PRÓLOGO
function buildPrologo() {
  const g = grid(40, 24, ',');
  fillRect(g, 0, 0, 39, 0, 'f');
  put(g, 2, 2, [
    '#########',
    '#.......#',
    '#..x....#',
    '#.......#',
    '#....x..#',
    '#.......#',
    '#.......#',
    '#########'], 'oeste');
  put(g, 14, 2, [
    '#############',
    '#....#......#',
    'w....#......w',
    '#....#......#',
    '#U...#......#',
    'w....#......w',
    '#....#......#',
    '####w###w####'], 'lenda');
  put(g, 14, 10, ['a,a,,,C,,,a,a'], 'alho');
  set(g, [[30, 2], [30, 5], [4, 22]], 'Y');
  set(g, [[19, 1], [12, 10], [28, 10]], 'Z');
  fillRect(g, 0, 11, 39, 11, ':'); set(g, [[8, 11], [31, 11]], 'l'); set(g, [[17, 11], [24, 11]], 'Z');
  fillRect(g, 0, 12, 39, 15, '='); for (let x = 0; x < 40; x++) if (x % 4 < 2) g[14][x] = '-';
  set(g, [[21, 12]], 'Z'); set(g, [[2, 13]], 'P'); set(g, [[3, 13]], 'M');
  fillRect(g, 0, 16, 39, 16, ':');
  put(g, 2, 17, [
    '###########',
    '#xx.......#',
    '#.........#',
    '#....x....#',
    '#.........#',
    '###########'], 'ruina');
  put(g, 17, 20, ['ffffff'], 'cerca');
  set(g, [[19, 18]], 'Y');
  put(g, 26, 17, [
    '####D#######',
    '#....#A...B#',
    '#.SS.#....B#',
    '#....D.....#',
    '#.T..#.....#',
    '#....#E...x#',
    '############'], 'ruth');
  return done(g);
}

// ============================================================ DIA 1
const DIA1 = [
  rep('f', 45),
  ',,,,Y' + rep(',', 35) + 'Y,,,,',
  ',,,,' + '####OO#########O#######OO#####OO#####' + ',,,,',
  ',,,,' + '#' + '.B......AA' + '#' + 'LL___K' + '#' + 'AA...........B...' + '#' + ',,,,',
  ',,,,' + '#' + '.B..~~~~..' + '#' + '______' + '#' + '.............B...' + '#' + ',,,,',
  ',,,,' + 'O' + '....~~~~..' + '#' + '______' + '#' + '.................' + 'O' + ',,,,',
  ',,,,' + 'O' + '....~P~~..' + '#' + '______' + '#' + '........z........' + 'O' + ',,,,',
  ',,,,' + '#' + '..........' + '#' + '______' + '#' + '.................' + '#' + ',,,,',
  ',,,,' + '#' + 'E.........' + '#' + '______' + '#' + '.x..............v' + '#' + ',,,,',
  ',,,,' + '#' + 'E.........' + '#' + '______' + '#' + '................v' + '#' + ',,,,',
  ',,,,' + '######D#######D###########D##########' + ',,,,',
  ',,,,' + '#' + rep('.', 35) + 'D' + ',,,,',
  ',,,,' + '#' + rep('~', 35) + '#' + ',,,,',
  ',,,,' + '########D###############D############' + ',,,,',
  ',,,,' + '#' + 'A................E' + '#' + 'KKKK___KF' + '#' + 'AA___x' + '#' + ',,,,',
  ',,,,' + '#' + '..SSSS............' + '#' + '_________' + '#' + '_____x' + '#' + ',,,,',
  ',,,,' + 'O' + '......~~~~~~......' + '#' + '_________' + '#' + '______' + 'O' + ',,,,',
  ',,,,' + 'O' + '...z..~~TT~~......' + 'D' + '___TT____' + 'D' + '______' + 'O' + ',,,,',
  ',,,,' + '#' + '......~~~~~~......' + '#' + '___TT____' + '#' + '___H__' + '#' + ',,,,',
  ',,,,' + '#' + '..vvv.............' + '#' + '_________' + '#' + '______' + '#' + ',,,,',
  ',,,,' + '#' + '..................' + '#' + '_________' + '#' + 'KK____' + '#' + ',,,,',
  ',,,,' + '###OO#####D###OO#######OOO###########' + ',,,,',
  rep(',', 14) + ':' + rep(',', 30),
  rep(',', 14) + ':' + rep(',', 15) + 'Y' + rep(',', 14),
  rep(':', 45),
  '=====cc' + rep('=', 38),
  rep('=', 18) + 'N' + rep('=', 26),
  rep('--==', 12).slice(0, 45),
  rep('=', 45),
  rep(':', 45),
];

// ============================================================ DIA 2
function buildDia2() {
  const g = grid(56, 36, ',');
  fillRect(g, 0, 0, 55, 0, 'f'); fillRect(g, 0, 35, 55, 35, 'f');
  set(g, [[4, 1], [42, 1], [51, 1]], 'Y');
  put(g, 2, 2, [
    '#####OO###OO####',
    '#AA...B.#KKKK_F#',
    'O.....B.#______#',
    'O..P....#_TT___O',
    '#E......#_TT__p#',
    '####D#######D###',
    '#......SSS.....D',
    '#......~~~~...z#',
    'O......~~~~....#',
    '#.vv..........E#',
    '###OO##D##OO####'], 'A');
  fillRect(g, 18, 8, 21, 9, 'r');
  put(g, 22, 2, [
    '#####OO#####OO####',
    '#E.......A#A....B#',
    '#.........D.....B#',
    '#..SS.....#..z...O',
    '#..SS..~~~#......O',
    '#......~~~########',
    'D......~~~#_____x#',
    '#.........#_H___xO',
    '#T........D______#',
    '#T.......p#KK____#',
    '####OO#D####OO####'], 'C');
  for (let y = 3; y <= 12; y++) g[y][55] = 'f';
  set(g, [[42, 3], [47, 5], [43, 8], [52, 8], [46, 11]], 'Y');
  g[13][9] = ':'; g[14][9] = ':'; g[13][29] = ':'; g[14][29] = ':';
  set(g, [[40, 13], [4, 14]], 'Y');
  fillRect(g, 0, 15, 55, 15, ':');
  fillRect(g, 0, 16, 55, 20, '=');
  for (let x = 0; x < 56; x++) if (x % 4 < 2) g[18][x] = '-';
  set(g, [[30, 16], [31, 16], [6, 17], [7, 17], [40, 20], [41, 20]], 'c');
  g[19][19] = 'N';
  fillRect(g, 0, 21, 55, 21, ':');
  put(g, 10, 22, [
    '####OO#D###OO####OO#####',
    '#E..........A#FKKKK____#',
    '#............#_________#',
    'O..SSSS......D___TT____O',
    'O....~~~~....#___TT____O',
    '#....~~~~..vv#_________#',
    '####D#####D#######D#####',
    '#A.....B#__LL_#B......A#',
    'D......B#_____#B.......#',
    '#...z...#____p#....z...O',
    '#E......#K____#...vv...#',
    '##OO######OO######OO####'], 'B');
  g[30][6] = 'H'; set(g, [[8, 32], [3, 24]], 'Y');
  set(g, [[38, 23], [45, 25], [50, 28], [40, 30], [52, 32]], 'Y');
  return done(g);
}

// ============================================================ DIA 3
function buildDia3() {
  const g = grid(60, 40, ',');
  fillRect(g, 0, 0, 59, 0, 'f');
  fillRect(g, 28, 1, 32, 35, ';');
  fillRect(g, 0, 17, 59, 21, ';');
  fillRect(g, 29, 9, 31, 11, 'r');
  fillRect(g, 29, 18, 31, 20, 'r'); g[19][30] = 'H';
  fillRect(g, 8, 18, 11, 20, 'r'); fillRect(g, 46, 18, 49, 20, 'r');
  set(g, [[30, 3], [30, 27], [20, 17], [55, 20], [3, 19]], 'Y');
  put(g, 2, 2, [
    '####OO######O######OO#####',
    '#AA....B.#LL__#..A.....BB#',
    '#......B.#____#..........O',
    'O..~~~~..#___p#...z......O',
    'O..~~~~..#____#..........#',
    '#........#____#.x......vv#',
    '#E.......#K___#.x........#',
    '#####D#####D#######D######',
    '#...............#FK____KK#',
    '#.SSSS..........#________#',
    '#.....~~~~~.....D___TT___#',
    '#.....~~~~~..z..#___TT___D',
    'O.....~~~~~.....#________#',
    '#vv............A#g______K#',
    '###OO###D#####OO#####OO###'], 'NO');
  g[5][4] = 'P';
  put(g, 33, 2, [
    '##############OO####OO###',
    '#xx......x#A......B....A#',
    '#x........#.......B.....#',
    '#.........#.....~~~~..z.O',
    'D..cc.....#.....~~~~....O',
    '#..cc.....#E............#',
    '#.........#E.......vv...#',
    '#......H..#######D#######',
    '#.........#KKKK_F.......#',
    '#xx.......#_____........#',
    '#.........D____TT.SSS...#',
    '#x....g...#____TT.......O',
    '#xx.......#.....p.......#',
    '#.........#A..........vv#',
    '####DD######D############'], 'NE');
  put(g, 2, 22, [
    '####D#######OO#######OO###',
    '#E..........A#KKKKK__F___#',
    '#............#___________#',
    'O..SSS.......#___TT______D',
    'O.....~~~~...D___TT______#',
    '#.....~~~~..z#_______g___#',
    '#vv..........#K__________#',
    '######D#############D#####',
    '#A...B.....#B.....A......#',
    '#....B.....#B............O',
    'O..z.......#.....z......p#',
    '#E.........#vv...........#',
    '###OO#######OO#####D######'], 'SO');
  put(g, 33, 22, [
    '#######D#########OO##OO##',
    '#E....A.......#A......B.#',
    '#.............#.......B.#',
    'O..SSS........D..z......O',
    '#.....~~~~~...#.........#',
    '#.....~~~~~...#.x.....vv#',
    '#vv...........#.x.......#',
    '#######D###########D#####',
    '#KKKKF________#LL_______#',
    'D_____________#_________#',
    '#____TT____g__#____p____O',
    '#____TT_______#K___z____#',
    '###OO######D###OO####OO##'], 'SE');
  set(g, [[10, 35], [48, 35]], 'Y');
  g[35][23] = ':'; g[35][44] = ':';
  fillRect(g, 0, 36, 59, 36, ':'); fillRect(g, 0, 37, 59, 38, '='); fillRect(g, 0, 39, 59, 39, ':');
  set(g, [[12, 37], [13, 37], [44, 38], [45, 38]], 'c');
  g[38][30] = 'N';
  return done(g);
}

// ============================================================ DIA 4
function buildDia4() {
  const g = grid(56, 36, ',');
  fillRect(g, 0, 0, 55, 0, 'f');
  put(g, 19, 2, [
    '#######O##O#######',
    '#E....#_____#...E#',
    '#.....#__H__#....#',
    '#.....D_____D....#',
    'O.....###D###....O',
    '#................#',
    '#.RRRR....RRRR...#',
    'D................D',
    '#.RRRR....RRRR...#',
    'O................O',
    '#.RRRR....RRRR...#',
    '#................#',
    '#######DD#########'], 'igreja');
  for (let x = 39; x <= 53; x++) { g[3][x] = 'f'; g[13][x] = 'f'; }
  for (let y = 3; y <= 13; y++) { g[y][39] = 'f'; g[y][53] = 'f'; }
  g[8][39] = ','; g[9][39] = ',';
  for (let y = 5; y <= 11; y += 3) for (let x = 41; x <= 51; x += 3) g[y][x] = 'G';
  set(g, [[46, 7], [50, 12]], 'Y');
  put(g, 2, 4, [
    '####OO#####OO#',
    '#A...B#......O',
    '#....B#..z...#',
    '#.....D......#',
    'O..p..#..SS..#',
    '#E....#......D',
    '###D###......#',
    '#..........vv#',
    'O.TT.......g.#',
    '#.TT.........#',
    '###OO###D#####'], 'oeste');
  put(g, 38, 17, [
    '####OO####OO##',
    '#A....#..B...#',
    'O.....#..B...O',
    '#..z..D......#',
    'D.....#....p.#',
    '#E....###D####',
    '#............#',
    'O..SSS.....vvO',
    '#..........x.#',
    '#####D########'], 'leste');
  set(g, [[8, 18], [14, 22], [22, 19], [30, 23], [17, 27], [6, 26], [35, 17], [28, 28]], 'Y');
  set(g, [[24, 21], [25, 21], [10, 29], [11, 29]], 'c');
  fillRect(g, 2, 16, 12, 16, 'f');
  g[25][19] = 'g'; g[19][33] = 'g'; g[22][4] = 'g'; g[29][36] = 'g';
  g[13][22] = 'P';
  fillRect(g, 0, 31, 55, 31, ':'); fillRect(g, 0, 32, 55, 34, '='); fillRect(g, 0, 35, 55, 35, ':');
  for (let x = 0; x < 56; x++) if (x % 4 < 2) g[33][x] = '-';
  g[34][26] = 'N';
  return done(g);
}

// ============================================================ EPÍLOGO
function buildEpilogo() {
  const g = grid(40, 26, ':');
  fillRect(g, 0, 0, 39, 0, ',');
  put(g, 13, 1, [
    '##############',
    '#.....#......#',
    '#.....#..x...#',
    '#.....D......#',
    '#xx...#......#',
    '#.....#......#',
    '#.....J......#',
    '#####XX#######'], 'prisao');
  fillRect(g, 0, 1, 12, 8, ','); fillRect(g, 27, 1, 39, 8, ',');
  set(g, [[4, 3], [9, 6], [32, 2], [36, 6]], 'Y');
  set(g, [[11, 10], [28, 10], [6, 17], [33, 17], [14, 22], [25, 22]], 'l');
  const crowd = [[16, 11], [18, 11], [22, 11], [24, 11], [15, 12], [17, 13], [23, 13], [25, 12], [13, 14], [19, 14], [21, 14], [27, 14], [11, 15], [15, 15], [24, 15], [29, 15],
    [9, 13], [31, 13], [12, 17], [17, 17], [22, 17], [28, 17], [8, 15], [32, 15], [14, 19], [26, 19], [20, 18]];
  for (const [x, y] of crowd) g[y][x] = 'Q';
  g[24][20] = 'P';
  return done(g);
}

// ============================================================ CONFIGURAÇÕES
export const LEVELS = {
  prologo: {
    id: 'prologo', title: 'PRÓLOGO', subtitle: 'A última noite', map: buildPrologo(), night: true, showClock: true,
    startHour: 4.75, endHour: 6.3, duration: 400, lucidity: true, lucidSeconds: 115, startPills: 0,
    noCurtains: true, noSleepersHud: true, winOn: 'script', noReport: true, winText: 'O sono veio.',
    objective: 'Leve Tomás para casa antes do amanhecer.',
    cortmanLines: ['NEVILLE! SAIA DAÍ!', 'SAIA, NEVILLE!', 'NEVILLE!!', 'EU SEI QUE VOCÊ ESTÁ AÍ!'],
    lights: [
      { x: 8.5, y: 11.2, r: 4.5, a: 0.85, glow: 'rgba(255,190,110,0.32)' }, { x: 31.5, y: 11.2, r: 4.5, a: 0.85, glow: 'rgba(255,190,110,0.32)' },
      { x: 18.5, y: 10, r: 2.4, a: 0.7, glow: 'rgba(255,160,70,0.3)', flicker: 1 }, { x: 22.5, y: 10, r: 2.4, a: 0.7, glow: 'rgba(255,160,70,0.3)', flicker: 1 },
      { x: 13.6, y: 4.5, r: 1.8, a: 0.6, glow: 'rgba(255,160,70,0.25)', flicker: 1 }, { x: 27.4, y: 7.5, r: 1.8, a: 0.6, glow: 'rgba(255,160,70,0.25)', flicker: 1 },
    ],
    hintsAt: [{ hour: 4.76, text: 'WASD / analógico: andar. Tomás segue você. O dia está chegando.' }],
    init(S) {
      const m = S.world.specials.M[0];
      const t = S.makeNpc(m, 'tomas', { still: true, name: 'Tomás' });
      t.spr = S.game.sprites.tomas; t.face = 'right';
      S.tomas = t; S.npcs.push(t);
      S.flags.phase = 'follow';
    },
    update(S, dt) {
      const P = S.player, W = S.world;
      const rec = W.specials.U[0];
      if (rec) sound.setRecord(clamp(1 - Math.hypot(P.x - rec.x, P.y - rec.y) / 14, 0, 1) * 0.3);
      if (S.flags.phase === 'follow') {
        const t = S.tomas;
        const dx = P.x - t.x, dy = P.y - t.y, d = Math.hypot(dx, dy);
        t.moving = false;
        if (d > 1.3) {
          const sp = Math.min(3.2, d * 1.6) * dt;
          t.x += dx / d * sp; t.y += dy / d * sp; t.moving = true; t.anim += sp * 2.5;
          t.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
        }
        if (!S.flags.t1 && S.time > 1.5) { S.flags.t1 = 1; t.bubble = 'Ruth... está clareando.'; t.bubbleT = 3; sound.voice(110, 0.3, 0, 4); }
        if (P.x > 9.5 || S.time > 16) {
          S.flags.phase = 'carry';
          t.bubble = 'Não aguento... o sono...'; t.bubbleT = 2.5; sound.voice(100, 0.3, 0, 4);
          S.flags.collapseT = 1.2;
        }
      }
      if (S.flags.collapseT != null) {
        S.flags.collapseT -= dt;
        if (S.flags.collapseT <= 0) {
          S.flags.collapseT = null;
          const t = S.tomas;
          S.npcs = S.npcs.filter(n => n !== t);
          const sl = new Sleeper(Math.floor(t.x), Math.floor(t.y), { name: 'Tomás', bio: 'meu marido' }, CHAR_PALS.tomas);
          sl.x = t.x; sl.y = t.y;
          S.sleepers.push(sl);
          sound.thud(0.4);
          S.hint(`Tomás caiu no sono do dia. [${S.input.label('interact')}] carregá-lo. Nossa casa fica à direita, depois da casa dele.`, 7);
        }
      }
      const tom = S.sleepers.find(s => s.name === 'Tomás');
      if (!S.flags.cort && P.x > 14 && P.x < 27) { S.flags.cort = 1; S.hint('Os mortos cercam a casa da Lenda toda noite. Eles não nos atacam.', 6); }
      if (!S.flags.home && Math.hypot(P.x - 30.5, P.y - 17.5) < 3) { S.flags.home = 1; S.hint('Esconda Tomás debaixo da cama. Depois, esconda-se no guarda-roupa.', 8); }
      if (tom && tom.state === 'hidden' && P.hidden && !S.won) S.win('script');
      if (tom && tom.state !== 'hidden' && P.hidden && !S.flags.warnT) { S.flags.warnT = 1; S.hint('Tomás ainda está exposto. Saia e esconda-o primeiro.', 5); }
      if (!P.hidden) S.flags.warnT = 0;
    },
  },

  dia1: {
    id: 'dia1', title: 'DIA 1', subtitle: 'A casa azul',
    map: DIA1, startHour: 7, endHour: 13, duration: 210, arriveHour: 8.0, leaveHour: 12.4,
    search: 0.28, lucidity: false, bottles: false, winOn: 'neville_gone',
    sleepers: [{ name: 'Marta', bio: 'professora de piano' }, { name: 'Seu Elias', bio: 'relojoeiro' }],
    objective: 'Salve os adormecidos levando-os ao alçapão. Não seja vista.',
    hintsAt: [
      { hour: 7.02, text: 'Hoje a colônia me deu uma dose forte: não preciso de pílulas até a noite.' },
      { hour: 7.4, text: 'Dois vizinhos dormem nesta casa. Leve-os ao alçapão da lavanderia (sudeste).' },
      { hour: 7.75, text: 'Os feixes de sol das janelas se movem com as horas. Cortinas fechadas fazem sombra.' },
    ],
  },

  dia2: {
    id: 'dia2', title: 'DIA 2', subtitle: 'Três casas', map: buildDia2(),
    startHour: 6.4, endHour: 15, duration: 330, arriveHour: 7.7, leaveHour: 14.1,
    search: 0.38, lucidity: true, lucidSeconds: 100, startPills: 1, bottles: false, winOn: 'neville_gone',
    houseOrder: [[20, 26], [9, 9], [28, 6]], siding: 1, palOffset: 3,
    sleepers: [
      { name: 'Joana', bio: 'costureira' }, { name: 'Beto', bio: 'menino de recados' },
      { name: 'Pedro', bio: 'mecânico' }, { name: 'Dona Lúcia', bio: 'avó de três' }],
    objective: 'Salve quem puder. A lucidez acaba: tome as pílulas.',
    hintsAt: [
      { hour: 6.42, text: 'O sol ainda está fraco. É agora ou nunca para atravessar a rua.' },
      { hour: 6.8, text: 'Há dois alçapões: um na casa C (norte, pela pérgola) e um bueiro a oeste da casa B (sul).' },
      { hour: 9.6, text: 'Perto do meio-dia as sombras quase somem. De tarde, elas mudam de lado.' },
    ],
  },

  dia3: {
    id: 'dia3', title: 'DIA 3', subtitle: 'O quarteirão', map: buildDia3(),
    startHour: 7, endHour: 16, duration: 350, arriveHour: 7.6, leaveHour: 15.3,
    search: 0.45, lucidity: true, lucidSeconds: 100, startPills: 1, startBottles: 2, bottles: true, winOn: 'neville_gone',
    houseOrder: [[40, 26], [10, 26], [10, 12], [50, 6]], siding: 2, palOffset: 6,
    sleepers: [
      { name: 'Irmã Clara', bio: 'freira' }, { name: 'Davi', bio: 'estudante' }, { name: 'Rosa', bio: 'florista' },
      { name: 'Sr. Okada', bio: 'jardineiro' }, { name: 'Lia', bio: 'enfermeira' }, { name: 'Caio', bio: 'carteiro' },
      { name: 'Dona Inês', bio: 'cozinheira' }, { name: 'Tião', bio: 'pescador' }],
    objective: 'Garrafas fazem barulho: use-as para afastá-lo dos nossos.',
    hintsAt: [
      { hour: 7.05, text: 'Garrafas: [Q] ou clique para arremessar. O estilhaço atrai a Lenda até o barulho.' },
      { hour: 7.4, text: 'Alçapões: na garagem da casa nordeste e um bueiro sob a pérgola, no cruzamento dos becos.' },
    ],
  },

  dia4: {
    id: 'dia4', title: 'DIA 4', subtitle: 'A isca', map: buildDia4(),
    startHour: 16.3, endHour: 18.9, duration: 270, arriveHour: 16.32, leaveHour: 18.6,
    search: 0.5, lucidity: true, lucidSeconds: 110, startPills: 2, startBottles: 3, bottles: true, sunResist: 0.55,
    winOn: 'script', houseOrder: [[27, 9], [8, 10], [44, 22]], siding: 3, palOffset: 9, chaseMul: 0.92,
    sleepers: [{ name: 'Hugo', bio: 'padeiro' }, { name: 'Ana', bio: 'bibliotecária' }],
    objective: 'Afaste a Lenda da igreja até a evacuação terminar.',
    evac: { x: 27.5, y: 11, r: 11 },
    hintsAt: [
      { hour: 16.33, text: 'Ele vai direto para a igreja. Seja vista, não seja pega: faça barulho, deixe-se ver e fuja. Mantenha-o longe!', dur: 8 },
      { hour: 16.6, text: 'A nova fórmula me deixa aguentar um pouco mais de sol. E o sol está indo embora.' },
    ],
    init(S) { S.evac = 0; S.flags.phase = 'lure'; },
    update(S, dt) {
      const N = S.neville, W = S.world, cfg = S.cfg;
      if (!N || N.state === 'gone') return;
      const dChurch = Math.hypot(N.x - cfg.evac.x, N.y - cfg.evac.y);
      S.evacNear = dChurch < cfg.evac.r;
      if (S.flags.phase === 'lure') {
        if (!S.evacNear) S.evac = Math.min(1, S.evac + dt / 70);
        const inChurch = W.isIndoor(N.x, N.y) && W.houseAt(N.x, N.y) === W.houseAt(27, 9);
        if (inChurch) {
          S.flags.inT = (S.flags.inT || 0) + dt;
          if (S.flags.inT > 0.5 && !S.flags.inWarn) { S.flags.inWarn = 1; S.toast('Ele entrou na igreja! Faça barulho lá fora para tirá-lo de lá!', '#e8a030', 3.5); sound.stinger(); }
          if (S.flags.inT > 15 && !S.over) { S.player.dead = 'fail'; S.onPlayerDeath('fail'); }
        } else { S.flags.inT = 0; S.flags.inWarn = 0; }
        if (S.evac >= 1) {
          S.flags.phase = 'surrender';
          sound.saved();
          S.objective = 'Deixe que ele te pegue.';
          S.hint('Todos saíram pelos túneis. Agora vá até ele. Deixe que ele te pegue.', 9);
        }
      }
    },
    onCaught(S) { if (S.flags.phase === 'surrender') { S.win('script'); return true; } return false; },
    onGone(S) { if (S.flags.phase === 'surrender') S.win('script'); else if (!S.over) { S.player.dead = 'gone'; S.onPlayerDeath('gone'); } },
    winText: 'Ele me pegou.',
    hud(S, ctx) {
      const F = S.font;
      const x = 480 / 2 - 70, y = 6;
      ctx.fillStyle = 'rgba(8,9,14,0.75)'; ctx.fillRect(x - 4, y - 2, 148, 22);
      F.draw(ctx, S.flags.phase === 'surrender' ? 'Evacuação completa' : `Evacuação da igreja ${Math.floor(S.evac * 100)}%`, 480 / 2, y - 1, S.evacNear ? '#e8a030' : '#9ad0b0', { align: 'center' });
      ctx.fillStyle = '#20202a'; ctx.fillRect(x, y + 12, 140, 4);
      ctx.fillStyle = S.evacNear ? '#a06020' : '#5aa07a'; ctx.fillRect(x, y + 12, Math.round(140 * S.evac), 4);
      if (S.flags.inT > 0 && S.flags.phase === 'lure') F.draw(ctx, `ELE ESTÁ NA IGREJA: ${Math.max(0, Math.ceil(15 - S.flags.inT))}s`, 480 / 2, y + 20, Math.sin(S.time * 8) > 0 ? '#ff5040' : '#e8a030', { align: 'center', outline: '#0b0d14' });
      else if (S.evacNear && S.flags.phase === 'lure' && Math.sin(S.time * 6) > 0) F.draw(ctx, 'ELE ESTÁ PERTO DA IGREJA', 480 / 2, y + 20, '#e8a030', { align: 'center', outline: '#0b0d14' });
    },
  },

  epilogo: {
    id: 'epilogo', title: 'EPÍLOGO', subtitle: 'A Lenda', map: buildEpilogo(), night: true,
    startHour: 21, endHour: 23, duration: 9999, freezeTime: true, noHud: true, winOn: 'script', noReport: true,
    noCurtains: true, music: 'story', crowdFace: 'up', winText: ' ',
    objective: 'Vá até a janela da cela.',
    lights: [[11, 10], [28, 10], [6, 17], [33, 17], [14, 22], [25, 22]].map(([x, y]) => ({ x: x + 0.5, y: y + 0.2, r: 4.2, a: 0.85, glow: 'rgba(255,170,80,0.35)', flicker: 1 }))
      .concat([{ x: 19.5, y: 8.4, r: 2.2, a: 0.6, glow: 'rgba(200,200,255,0.15)' }]),
    hintsAt: [{ hour: 21, text: 'A colônia inteira veio vê-lo. Vá até a janela da cela.' }],
    init(S) {
      const W = S.world, G = S.game;
      const j = W.specials.J[0];
      const n = new Wanderer(S, j.x, j.y, CHAR_PALS.neville, { still: true, face: 'down' });
      n.spr = G.sprites.neville; n.dir = 'down'; S.npcs.push(n); S.jailed = n;
      const saved = (G.progress.saved || []).filter(s => s !== 'Tomás');
      const crowd = S.npcs.filter(c => c !== n);
      const lines = ['Ruth... você me tirou de lá.', 'Eu dormia. Você me carregou.', 'Obrigado, Ruth.', 'Eu ouvi o martelo. Depois, você.', 'Ele não parece um monstro.', 'Estou viva por sua causa.'];
      saved.slice(0, crowd.length).forEach((name, i) => {
        const c = crowd[(i * 7 + 3) % crowd.length];
        c.name = name; c.line = lines[i % lines.length];
      });
      S.extraPrompt = (P) => {
        if (Math.hypot(P.x - 19.5, P.y - 9.6) < 1.8) return { k: 'interact', t: 'Olhar para ele', act: () => { S.win('script'); } };
        return null;
      };
    },
    update(S, dt) {
      const P = S.player;
      for (const c of S.npcs) {
        if (!c.name || c === S.jailed) continue;
        const d = Math.hypot(c.x - P.x, c.y - P.y);
        if (d < 1.8 && !c.greeted) { c.greeted = 1; c.bubble = c.line; c.bubbleT = 3.5; c.dir = P.x < c.x ? 'left' : 'right'; sound.voice(105 + Math.random() * 40, 0.3, 0, 4); }
      }
      if (Math.random() < dt * 0.6) sound.voice(90 + Math.random() * 60, 0.05, Math.random() * 2 - 1, 2);
      const j = S.jailed;
      if (j && Math.random() < dt * 0.3) j.dir = ['down', 'left', 'right', 'down'][Math.floor(Math.random() * 4)];
    },
  },
};
