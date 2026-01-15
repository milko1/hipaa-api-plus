export interface Encounter {
  encounterId: string;
  patientId: string;
  providerId: string;
  encounterDate: string;
  encounterType: string;
  clinicalData: Record<string, any>;
  metadata: {
    createdAt: string;
    updatedAt: string;
    createdBy: string;
  };
}