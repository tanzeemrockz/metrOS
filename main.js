const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("fs");
const path = require("path");

function scanApps() {
    const appsDir = path.join(__dirname, "system/user/apps");
    
    if (!fs.existsSync(appsDir)) return [];

    return fs.readdirSync(appsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => {
        const manifest = path.join(appsDir, entry.name, "app.json");

        if (!fs.existsSync(manifest)) return null;

        const data = JSON.parse(fs.readFileSync(manifest, "utf-8"));
        return { id: entry.name, ...data };
    }).filter(Boolean);
}

ipcMain.handle("get-apps", () => scanApps());

function createWindow() {
    const window = new BrowserWindow({
        width: 1280,
        height: 720,
        fullscreen: true,
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
        }
    });

    window.loadFile("index.html");
}

app.whenReady().then(createWindow);