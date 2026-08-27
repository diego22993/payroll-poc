import express from "express";
import cors from "cors";
import { calculatePayroll } from "./services/payrollService";
import db from "./db";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/payroll/calculate", (req, res) => {
  const { grossSalary, preTaxDeduction } = req.body;

  if (grossSalary === undefined || grossSalary === null) {
    return res.status(400).json({ error: "grossSalary is required" });
  }

  // 1. Lógica de negocio
  const result = calculatePayroll({
    grossSalary: Number(grossSalary),
    preTaxDeduction: Number(preTaxDeduction || 0),
  });

  // 2. Persistencia en SQLite
  const stmt = db.prepare(`
    INSERT INTO payroll_logs (gross_salary, pre_tax_deduction, taxable_gross, federal_tax, net_pay)
    VALUES (?, ?, ?, ?, ?)
  `);

  const info = stmt.run(
    Number(grossSalary),
    Number(preTaxDeduction || 0),
    result.taxableGross,
    result.federalTax,
    result.netPay,
  );

  // 3. Respuesta con el ID generado en BD
  return res.json({
    id: info.lastInsertRowid,
    ...result,
  });
});

// Endpoint opcional para consultar el historial guardado
app.get("/api/payroll/history", (_req, res) => {
  const logs = db
    .prepare("SELECT * FROM payroll_logs ORDER BY created_at DESC")
    .all();
  return res.json(logs);
});

export default app;
