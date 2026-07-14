import fs from 'fs';
import path from 'path';

export const deleteFile = (relativePath: string): void => {
  try {
    if (!relativePath) return;
    const full = path.isAbsolute(relativePath)
      ? relativePath
      : path.join(__dirname, '..', relativePath);
    if (fs.existsSync(full)) fs.unlinkSync(full);
  } catch {
    // ignore
  }
};
