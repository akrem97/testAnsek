import jwt from 'jsonwebtoken';

export const signAccessToken = (payload: object): string =>
  jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });

export const signRefreshToken = (payload: object): string =>
  jwt.sign(payload, process.env.JWT_REFRESH_SECRET || 'refreshsecret', { expiresIn: '7d' });

export const verifyToken = (token: string, refresh = false): jwt.JwtPayload | string => {
  const secret = refresh
    ? process.env.JWT_REFRESH_SECRET || 'refreshsecret'
    : process.env.JWT_SECRET || 'secret';
  return jwt.verify(token, secret);
};
