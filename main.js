const { app, BrowserWindow, ipcMain } = require("electron");
const { spawn } = require("child_process");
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

    try {
        const data = JSON.parse(fs.readFileSync(manifest, "utf-8"));
        return { id: entry.name, ...data };
    } catch (err) {
        console.error(`Invalid app.json in ${entry.name}: `, err.message);
        return null;
    }
}

ipcMain.handle("get-apps", () => scanApps());

let mainWindow;

ipcMain.handle("launch-app", (_event, execPath) => {
    if (!execPath) return;

    mainWindow.hide();
    const child = spawn(execPath, [], { shell: true });
    child.on("close", () => {
        mainWindow.show();
        mainWindow.focus();
    });
});

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1280,
        height: 720,
        fullscreen: true,
        backgroundColor: "#070d0f",
        show: false,
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
        }
    });

    mainWindow.once("ready-to-show", () => {
        mainWindow.show();
    });

    mainWindow.loadFile("index.html");
}

app.whenReady().then(createWindow);