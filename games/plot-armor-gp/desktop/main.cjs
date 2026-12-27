// PC-Version: startet den eingebauten Spielserver und zeigt das Spiel im eigenen Fenster.
// Andere im selben WLAN können über die angezeigte Adresse mitspielen.
const { app, BrowserWindow, Menu, shell } = require('electron'); const path = require('node:path'); const os = require('node:os'); const { pathToFileURL } = require('node:url'); const net = require('node:net');
const free = p => new Promise(r => { const s = net.createServer(); s.once('error', () => r(false)); s.once('listening', () => s.close(() => r(true))); s.listen(p); });
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required'); app.commandLine.appendSwitch('force_high_performance_gpu');
app.whenReady().then(async () => {
  const root = app.getAppPath(); let port = 8787; while (!(await free(port)) && port < 8800) port++; process.env.PORT = String(port); process.env.WEB_ROOT = path.join(root, 'dist'); await import(pathToFileURL(path.join(root, 'dist-server', 'index.js')).href);
  const lan = Object.values(os.networkInterfaces()).flat().find(i => i && i.family === 'IPv4' && !i.internal)?.address; const w = new BrowserWindow({ width: 1280, height: 800, minWidth: 380, minHeight: 600, backgroundColor: '#1b1030', title: 'Plot Armor GP', icon: path.join(root, 'dist', 'icon.png'), webPreferences: { contextIsolation: true, nodeIntegration: false } });
  w.on('page-title-updated', e => { e.preventDefault(); w.setTitle('Plot Armor GP' + (lan ? `  –  Join on your Wi-Fi: http://${lan}:${port}` : '')); }); w.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  Menu.setApplicationMenu(Menu.buildFromTemplate([...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []), { label: 'View', submenu: [{ role: 'reload', label: 'Reload' }, { role: 'togglefullscreen', label: 'Full Screen' }, { role: 'toggleDevTools', label: 'Developer Tools' }, { type: 'separator' }, { role: 'quit', label: 'Quit' }] }]));
  const load = () => w.loadURL(`http://localhost:${port}/`).catch(() => setTimeout(load, 200)); load();
}); app.on('window-all-closed', () => app.quit());
