-- Definición del Esquema Inicial (DDL)
CREATE TABLE IF NOT EXISTS payroll_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  gross_salary REAL NOT NULL,
  pre_tax_deduction REAL NOT NULL,
  taxable_gross REAL NOT NULL,
  federal_tax REAL NOT NULL,
  net_pay REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);