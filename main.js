const { app, BrowserWindow } = require("electron");

function createWindow() {
    const window = new BrowserWindow({
        width: 1280,
        height: 720,
        fullscreen: true,
        autoHideMenuBar: true 
    });

    window.loadFile("index.html");
}

app.whenReady().then(createWindow);