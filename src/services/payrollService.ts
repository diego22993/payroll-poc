export interface PayrollInput {
  grossSalary: number;
  preTaxDeduction: number;
}

export interface PayrollOutput {
  grossSalary: number;
  preTaxDeduction: number;
  taxableGross: number;
  federalTax: number;
  netPay: number;
}

export const calculatePayroll = (input: PayrollInput): PayrollOutput => {
  const taxableGross = Math.max(0, input.grossSalary - input.preTaxDeduction);
  const federalTax = taxableGross * 0.15; // 15% simulación
  const netPay = taxableGross - federalTax;

  return {
    grossSalary: input.grossSalary,
    preTaxDeduction: input.preTaxDeduction,
    taxableGross,
    federalTax,
    netPay,
  };
};
