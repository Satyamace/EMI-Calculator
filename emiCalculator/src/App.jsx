import { useState } from "react";
import { calculate, money } from "./emi";
import Slider from "./Slider";
import { Donut } from "./Charts";

const num = (v) => Math.max(0, Number(v) || 0); // text to number, never negative

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");

  const principal = num(amount);
  const { emi, total } = calculate(principal, num(rate), num(tenure));
  const share = total ? (principal / total) * 100 : 0;

  function clearAll() {
    setAmount("");
    setRate("");
    setTenure("");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
        <h1 className="text-3xl font-bold md:col-span-2">EMI Calculator</h1>

        <section className="min-w-0 space-y-6 rounded-2xl bg-white p-5 shadow-lg">
          <Slider
            label="Loan amount (₹)"
            placeholder="e.g. 1000000"
            value={amount}
            onChange={setAmount}
            max={10000000}
            step={10000}
          />
          <Slider
            label="Interest rate (%)"
            placeholder="e.g. 9"
            value={rate}
            onChange={setRate}
            max={24}
            step={0.01}
          />
          <Slider
            label="Tenure (months)"
            placeholder="e.g. 120"
            value={tenure}
            onChange={setTenure}
            max={360}
            step={1}
          />

          <button
            onClick={clearAll}
            className="w-full rounded-xl bg-slate-800 p-3 font-semibold text-white hover:bg-slate-700"
          >
            Clear
          </button>
        </section>

        <section className="min-w-0 rounded-2xl bg-white p-5 shadow-lg">
          <p className="wrap-break-word text-2xl font-bold">EMI: {money(emi)}</p>

          <div className="my-4">
            <Donut share={share} total={total} empty={total === 0} />
          </div>

          <div className="space-y-2 font-semibold">
            <p className="flex items-start gap-2 wrap-break-word text-teal-700">
              <span className="mt-1.5 size-3 shrink-0 rounded-full bg-teal-600" />
              <span>
                Loan amount: {money(principal)} ({share.toFixed(0)}%)
              </span>
            </p>
            <p className="flex items-start gap-2 wrap-break-word text-orange-600">
              <span className="mt-1.5 size-3 shrink-0 rounded-full bg-orange-400" />
              <span>
                Interest: {money(total - principal)} (
                {total ? (100 - share).toFixed(0) : 0}%)
              </span>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
