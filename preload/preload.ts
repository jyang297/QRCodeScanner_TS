import { contextBridge, ipcRenderer } from "electron";
import type { QRResponse } from "../types/qr";

export const api = {
  decodeQR: (filePath: string): Promise<QRResponse> => 
    ipcRenderer.invoke("qr:decode", filePath)
};


contextBridge.exposeInMainWorld("qrAPI", api);

declare global {
  interface Window {
    qrAPI: typeof api;
  }
}
