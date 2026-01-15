import request from "supertest";
import app from "../src/app";
import { generateToken } from "../src/middleware/jwt.middleware";

describe("Encounters API", () => {
  const token = generateToken();

  it("creates encounter", async () => {
    const res = await request(app)
      .post("/encounters")
      .set("Authorization", `Bearer ${token}`)
      .send({
        patientId: "p1",
        providerId: "doc1",
        encounterDate: new Date().toISOString(),
        encounterType: "follow-up",
        clinicalData: { note: "ok" }
      });

    expect(res.status).toBe(201);
  });
});