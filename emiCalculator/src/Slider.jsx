export default function Slider ({label, text, value, onChange, min, max, step}) {
    return (
      <label className="block">
        <span className="flex justify-between font-semibold">
          {label} <span className="text-indigo-600">{text}</span>
        </span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-indigo-600"
        />
      </label>
    );
}