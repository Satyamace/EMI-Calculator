export default function Slider({
  label,
  placeholder,
  value,
  onChange,
  max,
  step,
}) {
  const top = Math.max(max, Number(value) || 0); 
  return (
    <div>
      <label className="flex flex-wrap items-center justify-between gap-2 font-semibold">
        {label}
        <input
          type="number"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-40 min-w-0 rounded-lg border border-slate-300 p-2 text-right sm:w-48"
        />
      </label>
      <input
        type="range"
        aria-label={label}
        min={0}
        max={top}
        step={step}
        value={Number(value) || 0}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full accent-indigo-600"
      />
    </div>
  );
}
