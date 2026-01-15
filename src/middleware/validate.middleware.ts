import { AnyZodObject } from "zod";
import { Request, Response, NextFunction } from "express";
export const validate = (schema: AnyZodObject) =>
(req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse(req.body);
    next();
  } catch (e: any) {
    res.status(400).json({ error: "Validation failed", details: e.errors });
  }
};