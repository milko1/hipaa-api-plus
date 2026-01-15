import express from "express";
import { auditService } from "../services/audit.service";
const router = express.Router();
router.get("/encounters", (req, res) => {
  const { start, end } = req.query;
  res.json(auditService.query(start as string, end as string));
});
export default router;