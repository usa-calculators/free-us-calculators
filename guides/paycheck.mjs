// Federal withholding and FICA for one paycheck. Standard schedule, single filer, no W-4 adjustments.
// IRS Publication 15-T, percentage method. Rows: [over, rate, tax on the part below].
const TABLES = {
  2026: [[0, 0, 0], [7500, 0.10, 0], [19900, 0.12, 1240], [57900, 0.22, 5800], [113200, 0.24, 17966], [209275, 0.32, 41024], [263725, 0.35, 58448], [648100, 0.37, 192979.25]],
  2027: [[0, 0, 0], [8000, 0.10, 0], [20800, 0.12, 1280], [60025, 0.22, 5987], [117125, 0.24, 18549], [216325, 0.32, 42357], [272550, 0.35, 60349], [669375, 0.37, 199237.75]],
};
const WAGE_BASE = { 2026: 184500, 2027: 192300 }; // Social Security applies up to this much a year
const cents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function paycheck({ salary, periods = 26, year = 2026 }) {
  const gross = cents(salary / periods);
  const annual = Math.max(0, gross * periods - 8600); // Worksheet 1A, line 1g for a single filer
  const [over, rate, base] = TABLES[year].findLast(([from]) => annual >= from);
  const federal = cents((base + (annual - over) * rate) / periods);
  // An even-pay shortcut: above the wage base, real payroll stops Social Security partway through the year
  const socialSecurity = cents(Math.min(gross, WAGE_BASE[year] / periods) * 0.062);
  const medicare = cents(gross * 0.0145);
  return { gross, federal, socialSecurity, medicare, takeHome: cents(gross - federal - socialSecurity - medicare) };
}

console.log(paycheck({ salary: 75000, year: 2026 }));
console.log(paycheck({ salary: 75000, year: 2027 }));
