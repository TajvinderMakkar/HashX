const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

let mainWindow;

// Force GPU acceleration
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-webgl');
app.commandLine.appendSwitch('enable-accelerated-2d-canvas');
app.commandLine.appendSwitch('disable-gpu-vsync');
app.disableHardwareAcceleration = () => {}; // Prevent disabling

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 1024,
    minWidth: 1200,
    minHeight: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      sandbox: true,
      webgl: true,
      hardwareAcceleration: true
    },
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#0D1113',
    title: 'HASH:X - Cryptographic Workstation',
    autoHideMenuBar: false,
    frame: true
  });

  mainWindow.loadFile('hashx-ui.html');

  // Log GPU info
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.executeJavaScript(`
      (async () => {
        if (navigator.gpu) {
          const adapter = await navigator.gpu.requestAdapter();
          console.log('GPU Adapter:', adapter ? 'Available' : 'Not Available');
        } else {
          console.log('WebGPU not supported, using CPU acceleration');
        }
      })();
    `);
  });


  // Create application menu
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Open File to Hash',
          accelerator: 'CmdOrCtrl+O',
          click: () => {
            mainWindow.webContents.executeJavaScript('document.getElementById("file-input-hidden").click()');
          }
        },
        { type: 'separator' },
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: () => app.quit()
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About HashCraft',
          click: () => {
            const { dialog } = require('electron');
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About HashCraft',
              message: 'HashCraft v1.0.0',
              detail: 'Advanced Cryptographic Hashing Tool\n\nSupports: MD5, SHA-1, SHA-256, SHA-384, SHA-512, bcrypt\n\nAll hashing is performed locally - your data never leaves your device.',
              buttons: ['OK']
            });
          }
        },
        {
          label: 'Toggle Developer Tools',
          accelerator: 'F12',
          click: () => mainWindow.webContents.toggleDevTools()
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
