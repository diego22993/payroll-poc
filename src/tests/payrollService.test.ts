import { describe, it, expect } from "vitest";
import { calculatePayroll } from "../services/payrollService";

describe("Payroll Engine Unit Tests", () => {
  it("aplica correctamente deducción Pre-Tax e impuesto federal", async () => {
    await allureMetadata({
      epic: "Payroll Core",
      feature: "Tax & Net Pay Engine",
      story: "Calculations Pure Function",
      severity: "blocker",
    });
    const result = calculatePayroll({
      grossSalary: 1000,
      preTaxDeduction: 200,
    });
    expect(result.taxableGross).toBe(800);
    expect(result.federalTax).toBe(120);
    expect(result.netPay).toBe(680);
  });
});
