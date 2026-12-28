const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("metrOS", {
    getApps: () => ipcRenderer.invoke("get-apps"),
    launchApp: (execPath) => ipcRenderer.invoke("launch-app", execPath)
});

