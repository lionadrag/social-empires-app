const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1000,
    height: 760,
    title: 'Social Empires',
    autoHideMenuBar: true,
    backgroundColor: '#669C2C',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true }
  });
  win.loadFile(path.join(__dirname, 'launcher.html'));
  // ARREGLAR_APP_WINDOWS: teclas para recargar (la app no tiene menu)
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const k = String(input.key).toLowerCase();
    if (k === 'f5' && input.control) { event.preventDefault(); win.webContents.reloadIgnoringCache(); }
    else if (k === 'r' && input.control && input.shift) { event.preventDefault(); win.webContents.reloadIgnoringCache(); }
    else if (k === 'f5' || (k === 'r' && input.control)) { event.preventDefault(); win.webContents.reload(); }
    else if (k === 'f11') { event.preventDefault(); win.setFullScreen(!win.isFullScreen()); }
    else if (k === 'home' && input.alt) { event.preventDefault(); win.loadFile(path.join(__dirname, 'launcher.html')); }
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => app.quit());
