const { app, BrowserWindow, Notification  } = require('electron/main')
const fs = require("fs");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 600,
    height: 600,
    icon: __dirname + '/res/icons/clock.ico',
    webPreferences: {
        backgroundThrottling: false,
    },
  })

  win.loadFile('index.html')
}
app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('disable-software-rasterizer'); 
if (process.platform === 'win32') {
    // Set a unique ID for your application
    app.setAppUserModelId('hakim.busrah.pomodoro'); 
  }

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
