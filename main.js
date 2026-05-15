'use strict'

const path = require('path');
const { app, BrowserWindow } = require('electron');

function main() {

  //create window
  let mainWindow = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    width: 300,
    height: 300,
  })

  //load app/index.html as the window context
  mainWindow.loadFile(path.join('app', 'index.html'));
}

app.on('ready', main);

app.on('window-all-closed', function () {
  app.quit();
});