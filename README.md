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

## Publicar (passo a passo)

### 1. Criar o repositório e subir a landing page

1. Em https://github.com/new, crie um repositório **público** (este é o `ele-e-a-lenda-trabalho-topicosII`).
2. Clique em **uploading an existing file** e arraste **todo o conteúdo desta pasta** para a raiz do repositório
   (não arraste os .zip/.tar.gz dos executáveis aqui: eles passam do limite de 100 MB por arquivo).
   Clique em **Commit changes**.
3. Em **Settings → Pages**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
   Em 1 ou 2 minutos a landing page estará em `https://cjcaio.github.io/ele-e-a-lenda-trabalho-topicosII/`.

### 2. Publicar os executáveis como Release

1. Na página do repositório, clique em **Releases → Create a new release** (ou **Draft a new release**).
2. Em **Choose a tag**, digite `v1.0` e confirme criar a tag. Título: `Ele É a Lenda 1.0`.
3. Arraste para a área de anexos os dois arquivos, **sem renomear**:
   `Ele-e-a-Lenda-Windows.zip` e `Ele-e-a-Lenda-Linux.tar.gz`.
4. Clique em **Publish release**.

Os botões de download da landing page apontam para
`https://github.com/cjcaio/ele-e-a-lenda-trabalho-topicosII/releases/latest/download/<arquivo>`.
No GitHub Pages, a página descobre o usuário e o repositório sozinha pelo endereço; não é preciso editar nada.
Se hospedar em outro lugar, a página usa os valores da constante `CFG` no fim do `index.html`.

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
npm run empacotar      # gera out/Ele-e-a-Lenda-win32-x64 e out/Ele-e-a-Lenda-linux-x64
```

## Controles

- **Teclado e mouse:** WASD/setas mover · Shift correr · E/Espaço interagir · Q/clique arremessar · R pílula · Esc pausa · M som · F (ou F11) tela cheia
- **Controle:** analógico esquerdo mover · RT/RB correr · A interagir · X arremessar · Y pílula · Start pausa

## Créditos

Arte (personagens, cenários, ilustrações), fonte bitmap e sons foram feitos em código para este projeto;
nenhum asset de terceiros foi usado. Protótipo desenvolvido com auxílio de IA (Claude, da Anthropic).
Executável empacotado com Electron.
