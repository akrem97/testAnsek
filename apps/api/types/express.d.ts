import { IUserDocument } from '../Models/User';

declare global {
  namespace Express {
    interface Request {
      user?: IUserDocument;
    }
  }
}
