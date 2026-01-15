import { Encounter } from "../models/encounter.model";
import { v4 as uuid } from "uuid";

const store = new Map<string, Encounter>();

class EncounterService {
  create(data: any, userId: string): Encounter {
    const id = uuid();
    const now = new Date().toISOString();
    const encounter: Encounter = {
      encounterId: id,
      ...data,
      metadata: {
        createdAt: now,
        updatedAt: now,
        createdBy: userId
      }
    };
    store.set(id, encounter);
    return encounter;
  }
  getById(id: string) {
    return store.get(id);
  }
}
export const encounterService = new EncounterService();