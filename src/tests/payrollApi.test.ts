import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../expressApp";

describe("Payroll API Integration Tests", () => {
  it("responde 200 y calcula el payroll correctamente", async () => {
    await allureMetadata({
      epic: "Payroll Core",
      feature: "HTTP API Endpoint",
      story: "Calculate Payroll Success Flow",
      severity: "critical",
    });
    const res = await request(app)
      .post("/api/payroll/calculate")
      .send({ grossSalary: 1000, preTaxDeduction: 200 });

    expect(res.status).toBe(200);
    expect(res.body.taxableGross).toBe(800);
    expect(res.body.federalTax).toBe(120);
    expect(res.body.netPay).toBe(680);
  });

  it("devuelve 400 si falta grossSalary", async () => {
    const res = await request(app)
      .post("/api/payroll/calculate")
      .send({ preTaxDeduction: 200 });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "grossSalary is required" });
  });
});
