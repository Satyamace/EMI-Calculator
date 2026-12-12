export const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export const shortMoney = (n) =>
  "₹" +
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(n);

export function calculate(amount, rate, months) {
  if (!amount || !months) return { emi: 0, total: 0 };
  const r = rate / 1200;
  const emi = r ? (amount * r) / (1 - (1 + r) ** -months) : amount / months;
  if (!Number.isFinite(emi)) return { emi: 0, total: 0 };
  return { emi, total: emi * months };
}
