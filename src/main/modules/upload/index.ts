import { App, IpcMain } from "electron";
import { pickFile } from "./uploader";

export function registerUploadHandlers(app: App, ipcMain: IpcMain): void {
  ipcMain.handle('uploads:pickFile', (event, extensions: string[]) => pickFile(extensions));
}