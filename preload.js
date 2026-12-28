const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("metrOS", {
    getApps: () => ipcRenderer.invoke("get-apps")
});

