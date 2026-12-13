import { dialog } from "electron";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

export async function pickFile(extensions: string[]): Promise<UploadFileSelection | null> {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Files', extensions }],
  });
  if (canceled || !filePaths.length) return null;
  console.log(`Selected files: ${filePaths}`)
  const extension = extname(filePaths[0]).toLowerCase();
  if (['.jpg', '.jpeg', '.png'].includes(extension)) {
    const bytes = await readFile(filePaths[0]);
    const mime = extension === '.png' ? 'image/png' : 'image/jpeg';
    return { filePaths, previewUrl: `data:${mime};base64,${bytes.toString('base64')}` };
  }
  return { filePaths };
}
