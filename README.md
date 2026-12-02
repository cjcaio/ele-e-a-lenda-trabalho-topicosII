# Ele É a Lenda

**Landing page:** https://cjcaio.github.io/ele-e-a-lenda-trabalho-topicosII/  
**Download:** aba [Releases](https://github.com/cjcaio/ele-e-a-lenda-trabalho-topicosII/releases)

Jogo de stealth e terror baseado em *Eu Sou a Lenda* (Richard Matheson, 1954).
Você joga como Ruth, uma infectada; o monstro que caminha de dia é Robert Neville.

Game design: **Caio Jorge da Cunha Queiroz**, Game Design, 8º período, EST/UEA.

## Baixar e jogar

Os executáveis ficam na página **Releases** deste repositório:

- **Windows 10/11 (64 bits):** `Ele-e-a-Lenda-Windows.zip`. Extraia e abra `Ele-e-a-Lenda.exe`.
  Se aparecer "O Windows protegeu o computador", clique em "Mais informações" e depois em "Executar assim mesmo"
  (o executável não tem assinatura digital paga).
- **Linux (64 bits):** `Ele-e-a-Lenda-Linux.tar.gz`. Extraia e rode `./jogar.sh`.
- **Sem instalar:** a landing page tem a mesma versão rodando no navegador (`jogar.html`).

## O que tem neste repositório

| Arquivo | O que é |
|---|---|
| `index.html` | Landing page do jogo (download, história, mecânicas, galeria, GDD) |
| `jogar.html` + `game.js` | Versão para navegador |
| `img/` | Capturas de tela, logotipo e sprites |
| `gdd/GDD_Ele_e_a_Lenda.pptx` | Game Design Document |
| `codigo-fonte/src/` | Código do jogo (JavaScript, motor próprio) |
| `codigo-fonte/desktop/` | Empacotamento do executável (Electron) |
| `.nojekyll` | Faz o GitHub Pages servir os arquivos como estão |

## Como é publicado

- **Landing page:** GitHub Pages servindo a branch `main`, pasta raiz (`index.html`).
- **Executáveis:** anexados à Release `v1.0` com os nomes `Ele-e-a-Lenda-Windows.zip` e `Ele-e-a-Lenda-Linux.tar.gz`.
  Os botões da landing page usam `releases/latest/download/<arquivo>`, então uma Release nova com os mesmos nomes
  atualiza os downloads sem mexer na página. No GitHub Pages a página descobre usuário e repositório pelo endereço;
  hospedada em outro lugar, usa a constante `CFG` no fim do `index.html`.

## Testar no computador

Abra `index.html` (ou `jogar.html`) no navegador, com duplo clique.

## Recompilar a partir do código-fonte

```bash
# versão navegador
cd codigo-fonte
npm install
npm run build          # gera dist/game.js; copie para a raiz como game.js

# executáveis (Windows e Linux)
cd desktop
mkdir -p app && cp ../dist/game.js app/ && cp ../index.html app/index.html
npm install
npm run release        # gera out/Ele-e-a-Lenda-Windows.zip e out/Ele-e-a-Lenda-Linux.tar.gz
```

## Controles

- **Teclado e mouse:** WASD/setas mover · Shift correr · E/Espaço interagir · Q/clique arremessar · R pílula · Esc pausa · M som · F (ou F11) tela cheia
- **Controle:** analógico esquerdo mover · RT/RB correr · A interagir · X arremessar · Y pílula · Start pausa

## Créditos

Arte (personagens, cenários, ilustrações), fonte bitmap e sons foram feitos em código para este projeto;
nenhum asset de terceiros foi usado. Protótipo desenvolvido com auxílio de IA (Claude, da Anthropic).
Executável empacotado com Electron.
