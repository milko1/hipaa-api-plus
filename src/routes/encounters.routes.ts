import express from "express";
import { encounterService } from "../services/encounter.service";
import { auditService } from "../services/audit.service";
import { validate } from "../middleware/validate.middleware";
import { createEncounterSchema } from "../schemas/encounter.schema";

const router = express.Router();

router.post("/", validate(createEncounterSchema), (req, res) => {
  const user = (req as any).user;
  const encounter = encounterService.create(req.body, user.id);
  auditService.log(user.id, "CREATE", encounter.encounterId);
  res.status(201).json(encounter);
});

router.get("/:id", (req, res) => {
  const record = encounterService.getById(req.params.id);
  if (!record) return res.status(404).json({ error: "Not found" });
  res.json(record);
});

export default router;