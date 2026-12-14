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
    webPreferences: { contextIsolation: true }
  });
  win.loadFile(path.join(__dirname, 'launcher.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => app.quit());
