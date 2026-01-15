import { z } from "zod";
export const createEncounterSchema = z.object({
  patientId: z.string().min(1),
  providerId: z.string().min(1),
  encounterDate: z.string().datetime(),
  encounterType: z.string(),
  clinicalData: z.record(z.any())
});