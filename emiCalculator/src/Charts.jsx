import { shortMoney } from "./emi";

export function Donut({ share, total, empty }) {
  return (
    <div
      className="mx-auto grid aspect-square w-full max-w-xs place-items-center rounded-full"
      style={
        empty
          ? { background: "#e2e8f0" }
          : {
              "--share": `${share}%`,
              background: "conic-gradient(teal var(--share), orange 0)",
              transition: "--share 0.4s ease",
            }
      }
    >
      <div className="grid aspect-square w-3/4 place-items-center rounded-full bg-white px-4 text-center">
        {empty ? (
          <p className="text-sm text-slate-500">
            Fill in the details to see your EMI split
          </p>
        ) : (
          <div>
            <p className="text-sm text-slate-500">You will pay back</p>
            <p className="text-2xl font-bold">{shortMoney(total)}</p>
            <p className="text-sm text-slate-500">in total</p>
          </div>
        )}
      </div>
    </div>
  );
}
