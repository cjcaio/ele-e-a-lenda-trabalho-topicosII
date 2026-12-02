// Ele É a Lenda — versão desktop (Electron)
const { app, BrowserWindow, Menu, globalShortcut } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 760, minWidth: 960, minHeight: 560,
    backgroundColor: '#000000', title: 'Ele É a Lenda', show: false,
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => win.show());
  // F11 também alterna tela cheia
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  // modo de teste automático: captura a tela e fecha
  if (process.env.LENDA_TESTSHOT) {
    win.webContents.once('did-finish-load', () => {
      setTimeout(async () => {
        const ua = await win.webContents.executeJavaScript('navigator.userAgent');
        const items = await win.webContents.executeJavaScript('__game.scene.items.map(i => typeof i.t === "function" ? i.t() : i.t).join("|")');
        const ok = await win.webContents.executeJavaScript('(()=>{ __game.playLevel("dia1"); for(let i=0;i<120;i++){ __game.scene.update(1/60); __game.input.endFrame(); } return __game.scene.constructor.name + " " + __game.scene.hour.toFixed(2); })()');
        const snd = await win.webContents.executeJavaScript('__sound.ready + " " + (__sound.ctx && __sound.ctx.state)');
        await new Promise(r => setTimeout(r, 800));
        const img = await win.webContents.capturePage();
        require('fs').writeFileSync(process.env.LENDA_TESTSHOT, img.toPNG());
        console.log('UA', ua); console.log('MENU', items); console.log('PLAY', ok); console.log('SOUND', snd);
        app.quit();
      }, 2500);
    });
  }
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
