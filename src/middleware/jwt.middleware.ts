import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import type { StringValue } from 'ms';

const SECRET = process.env.JWT_SECRET!;
const SECRET_EXPIRATION:StringValue = process.env.JWT_EXPIRES_IN! as StringValue

export function jwtAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Missing token" });

  try {
    const decoded = jwt.verify(token, SECRET);
    (req as any).user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

export function generateToken() {
  return jwt.sign({ id: "clinician-123" }, SECRET, { expiresIn: SECRET_EXPIRATION });
}
