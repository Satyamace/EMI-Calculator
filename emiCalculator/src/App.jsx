import { useState } from "react";
import { calculate, money } from "./emi";
import Slider from "./Slider";
import { Donut, SplitBar } from "./Charts";

export default function App() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(9);
  const [tenure, setTenure] = useState(120);
  const { emi, total } = calculate(amount, rate, tenure);
  const share = (amount / total) * 100;
  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
        <h1 className="text-3xl font-bold md:col-span-2">EMI Calculator</h1>
        <section className="space-y-6 rounded-2xl bg-white p-5 shadow-lg">
          <Slider
            label="Loan amount"
            text={money(amount)}
            value={amount}
            onChange={setAmount}
            min={10000}
            max={10000000}
            step={10000}
          />

          <Slider
            label="Interest rate"
            text={`${rate}%`}
            value={rate}
            onChange={setRate}
            min={0}
            max={24}
            step={0.01}
          />
          <Slider
            label="Tenure (months)"
            text={`${tenure} months`}
            value={tenure}
            onChange={setTenure}
            min={12}
            max={360}
            step={1}
          />
        </section>
        <section className="rounded-2xl bg-white p-5 shadow-lg">
          <p className="text-2xl font-bold">EMI: {money(emi)}</p>
          <div className="mt-4 flex items-center gap-6">
            <Donut share={share} />
            <SplitBar share={share} />
          </div>
          <div className="mt-4 space-y-1 font-semibold">
            <p className="text-teal-700">Principal: {money(amount)}</p>
            <p className="text-orange-600">Interest: {money(total - amount)}</p>
            <p>Total: {money(total)}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
