export function Donut({ share }) {
  return (
    <div
      className="grid size-40 place-items-center rounded-full"
      style={{
        "--share": `${share}%`,
        background: "conic-gradient(teal var(--share), orange 0)",
        transition: "--share 0.4s ease",
      }}
    >
      <div className="size-28 rounded-full bg-white" />
    </div>
  );
}
export function SplitBar ({ share }) {
  return (
    <div className="h-8 flex-1 overflow-hidden rounded-full bg-orange-400">
      <div className="h-full bg-teal-600" style={{ width: `${share}%` }} />
    </div>
  );
}
