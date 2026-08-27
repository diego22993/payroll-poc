import express from "express";
import cors from "cors";
import { calculatePayroll } from "./services/payrollService";

export const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/payroll/calculate", (req, res) => {
  const { grossSalary, preTaxDeduction } = req.body;

  if (grossSalary === undefined || grossSalary === null) {
    return res.status(400).json({ error: "grossSalary is required" });
  }

  const result = calculatePayroll({
    grossSalary: Number(grossSalary),
    preTaxDeduction: Number(preTaxDeduction || 0),
  });

  return res.json(result);
});

export default app;
