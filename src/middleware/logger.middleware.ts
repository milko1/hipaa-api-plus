import { Request, Response, NextFunction } from "express";
import { redact } from "../utils/redactor";
export function secureLogger(req: Request, _: Response, next: NextFunction) {
  console.log(req.method, req.path, redact(req.body));
  next();
}