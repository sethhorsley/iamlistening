import { app, BrowserWindow, dialog, desktopCapturer, ipcMain } from 'electron'

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600
  })

  win.loadFile('index.html')
  win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow()
  systemPreferences.getMediaAccessStatus(mediaType)
})

app.on("window-all-closed", () => {
  app.dock.hide() // for macOS
  // use same logic for other OSes you want
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
ipcMain.handle('getSources', async () => {
  return await desktopCapturer.getSources({ types: ['window', 'screen'] })
})

ipcMain.handle('showSaveDialog', async () => {
  return await dialog.showSaveDialog({
    buttonLabel: 'Save video',
    defaultPath: `vid-${Date.now()}.webm`
  });
})

ipcMain.handle('getOperatingSystem', () => {
  return process.platform
})

app.on("window-all-closed", () => {
  app.dock.hide() // for macOS
  // use same logic for other OSes you want
})
