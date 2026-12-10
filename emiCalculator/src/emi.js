export const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export function calculate(amount, rate, months) {
    const r = rate / 1200; 
    const emi = r ? (amount * r) / (1 - (1 + r) ** -months) : amount / months;
    return {
      emi: emi,
      total: emi * months,
    };
}