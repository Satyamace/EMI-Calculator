import { useState } from "react";

export default function Slider({ label, value, onChange, min, max, step }) {
  const [typed, setTyped] = useState(null); // what the user is typing

  function handleType(e) {
    setTyped(e.target.value);
    const number = Number(e.target.value);
    if (number >= min && number <= max) onChange(number);
  }

  return (
    <div>
      <label className="flex items-center justify-between gap-2 font-semibold">
        {label}
        <input
          type="number"
          min={min}
          max={max}
          value={typed ?? value}
          onChange={handleType}
          onBlur={() => setTyped(null)}
          className="w-32 rounded-lg border border-slate-300 p-2 text-right"
        />
      </label>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-indigo-600"
      />
    </div>
  );
}
