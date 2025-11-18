import { ipcMain } from "electron";
import { qrService } from "../services/qr.services";

export function registerIPC() {
  ipcMain.handle(
    "qr:decode", async (_e, filePath: string) => {
      return qrService.decode(filePath);
    }
  );
}

