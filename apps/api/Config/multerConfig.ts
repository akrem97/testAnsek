import multer, { StorageEngine, FileFilterCallback } from 'multer';
import path from 'path';
import fs from 'fs';
import { Request } from 'express';

const createFolderIfNotExists = (folder: string): void => {
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
};

export const storageFor = (folder: string): StorageEngine =>
  multer.diskStorage({
    destination: (req: Request, file: Express.Multer.File, cb) => {
      const uploadPath = path.join(__dirname, '..', 'uploads', folder);
      createFolderIfNotExists(uploadPath);
      cb(null, uploadPath);
    },
    filename: (req: Request, file: Express.Multer.File, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, name);
    },
  });

export const imageFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
  const allowed = /jpeg|jpg|png|webp/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.test(ext)) return cb(null, true);
  cb(new Error('Only image files are allowed'));
};

export const audioFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback): void => {
  const allowed = /mp3|wav|m4a/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.test(ext)) return cb(null, true);
  cb(new Error('Only audio files are allowed'));
};

export const limits = { fileSize: 50 * 1024 * 1024 };
