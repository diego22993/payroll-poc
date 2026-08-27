import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../expressApp";
import db from "../db";

describe("E2E Test: API -> Service -> SQLite", () => {
  it("debe procesar la nómina y guardar los datos correctamente en BD", async () => {
    await allureMetadata({
      epic: "Payroll Core",
      feature: "Database Persistence",
      story: "Audit Log Integrity",
      severity: "critical",
    });

    const payload = { grossSalary: 1000, preTaxDeduction: 200 };

    // 1. Ejecutar petición a la API
    const res = await request(app).post("/api/payroll/calculate").send(payload);

    expect(res.status).toBe(200);
    expect(res.body.id).toBeDefined();

    // 2. Validar que la base de datos tenga la fila con los valores correctos
    const row = db
      .prepare("SELECT * FROM payroll_logs WHERE id = ?")
      .get(res.body.id) as any;

    expect(row).toBeDefined();
    expect(row.gross_salary).toBe(1000);
    expect(row.pre_tax_deduction).toBe(200);
    expect(row.taxable_gross).toBe(800);
    expect(row.federal_tax).toBe(120);
    expect(row.net_pay).toBe(680);
  });
});
