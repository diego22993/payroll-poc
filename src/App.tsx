import { useState } from "react";
import "./App.css";

interface PayrollResult {
  taxableGross: number;
  federalTax: number;
  netPay: number;
}

export function App() {
  const [gross, setGross] = useState<number>(14);
  const [preTax, setPreTax] = useState<number>(500);
  const [result, setResult] = useState<PayrollResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/payroll/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grossSalary: gross, preTaxDeduction: preTax }),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error al calcular nómina:", error);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>US Payroll POC - Calculator</h1>
      </header>

      <main className="dashboard-grid">
        {/* Calculadora */}
        <section className="card calculator-card">
          <div className="card-header">
            <h2>🇺🇸 Payroll POC - Calculator 💰</h2>
          </div>

          <form onSubmit={handleCalculate} className="calculator-form">
            <div className="form-group">
              <label htmlFor="grossSalary">Sueldo Bruto ($):</label>
              <input
                id="grossSalary"
                type="number"
                value={gross}
                onChange={(e) => setGross(+e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="preTaxDeduction">Deducción Pre-Tax ($):</label>
              <input
                id="preTaxDeduction"
                type="number"
                value={preTax}
                onChange={(e) => setPreTax(+e.target.value)}
              />
            </div>

            <button type="submit" className="btn-submit">
              Calcular Nómina 🧮
            </button>
          </form>

          <hr className="divider" />

          <div className="results-section">
            <h3>Resultado del Cálculo</h3>
            <div className="result-row">
              <span>Base Imponible:</span>
              <strong className="value-highlight">
                ${result ? result.taxableGross : 0}
              </strong>
            </div>
            <div className="result-row">
              <span>Impuesto Federal (15%):</span>
              <strong className="value-highlight">
                ${result ? result.federalTax : 0}
              </strong>
            </div>
            <div className="result-row net-pay-row">
              <span>Sueldo Neto:</span>
              <strong className="value-net">
                ${result ? result.netPay : 0}
              </strong>
            </div>
          </div>
        </section>

      </main>

      <footer className="app-footer">
        <span>⚡ Vitest &nbsp; Express</span>
        <span>💸 Payroll POC</span>
      </footer>
    </div>
  );
}
