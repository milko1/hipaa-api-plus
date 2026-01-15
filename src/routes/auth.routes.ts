import express from "express";
import { generateToken } from "../middleware/jwt.middleware.js";

const router = express.Router();

router.post("/login", (_req, res) => {
  const token = generateToken();
  res.json({ token });
});

export default router;
