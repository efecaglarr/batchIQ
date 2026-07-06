// Abstracted "before / after" product visual, built in code (no images):
// a messy quality spreadsheet on one side, the plain-language risk view on
// the other. Values are illustrative, styled to look like real plant data.

const SPREADSHEET_ROWS = [
  { batch: "B-2231", ph: "6.8", visc: "412", temp: "71.2", result: "OK" },
  { batch: "B-2232", ph: "7.1", visc: "445", temp: "70.8", result: "KABUL" },
  { batch: "B-2233", ph: "6.4", visc: "489", temp: "73.5", result: "RED" },
  { batch: "B-2234", ph: "6.9", visc: "", temp: "71.0", result: "ok" },
  { batch: "B-2235", ph: "6.5", visc: "478", temp: "73.1", result: "fail?" },
];

const RISK_ROWS = [
  { batch: "B-2246", risk: 18, label: "Low" },
  { batch: "B-2247", risk: 74, label: "High" },
  { batch: "B-2248", risk: 41, label: "Watch" },
];

function isRejectLike(result: string): boolean {
  const r = result.toLowerCase();
  return r === "red" || r === "fail?";
}

export default function BeforeAfterVisual() {
  return (
    <div
      aria-label="Illustration: a messy quality spreadsheet turned into a plain-language risk report"
      className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center"
    >
      {/* Before: the spreadsheet they already have */}
      <div className="border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            batch_quality_2026.xlsx
          </span>
          <span className="font-mono text-[11px] text-ink-faint">Sheet 3 of 11</span>
        </div>
        <table className="w-full font-mono text-xs">
          <thead>
            <tr className="border-b border-line text-left text-ink-faint">
              <th className="px-3 py-2 font-medium">Batch</th>
              <th className="px-3 py-2 font-medium">pH</th>
              <th className="px-3 py-2 font-medium">Visc.</th>
              <th className="px-3 py-2 font-medium">Temp</th>
              <th className="px-3 py-2 font-medium">Result</th>
            </tr>
          </thead>
          <tbody>
            {SPREADSHEET_ROWS.map((row) => (
              <tr key={row.batch} className="border-b border-line/60 text-ink-soft">
                <td className="px-3 py-1.5">{row.batch}</td>
                <td className="px-3 py-1.5">{row.ph}</td>
                <td className="px-3 py-1.5">
                  {row.visc || <span className="text-ink-faint">—</span>}
                </td>
                <td className="px-3 py-1.5">{row.temp}</td>
                <td
                  className={`px-3 py-1.5 font-medium ${
                    isRejectLike(row.result) ? "text-reject" : ""
                  }`}
                >
                  {row.result}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="px-3 py-2 font-mono text-[11px] text-ink-faint">
          Mixed labels, missing cells, 11 sheets — the data you actually have.
        </p>
      </div>

      {/* Transform arrow */}
      <div className="flex items-center justify-center lg:flex-col" aria-hidden="true">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          className="rotate-90 text-signal lg:rotate-0"
        >
          <path
            d="M8 24h28m0 0l-8-8m8 8l-8 8"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      </div>

      {/* After: the plain-language risk view */}
      <div className="border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            batchiq · risk report
          </span>
          <span className="font-mono text-[11px] text-accept">
            model trained on 1,840 batches
          </span>
        </div>
        <div className="space-y-2.5 px-3 py-3">
          {RISK_ROWS.map((row) => (
            <div key={row.batch} className="flex items-center gap-3">
              <span className="w-16 font-mono text-xs text-ink-soft">{row.batch}</span>
              <div className="h-2 flex-1 bg-paper">
                <div
                  className={`h-full ${row.risk >= 60 ? "bg-reject" : row.risk >= 35 ? "bg-signal" : "bg-accept"}`}
                  style={{ width: `${row.risk}%` }}
                />
              </div>
              <span
                className={`w-14 text-right font-mono text-xs font-medium ${
                  row.risk >= 60
                    ? "text-reject"
                    : row.risk >= 35
                      ? "text-signal"
                      : "text-accept"
                }`}
              >
                {row.label}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-line bg-signal-tint px-3 py-2.5">
          <p className="text-xs leading-relaxed text-ink">
            <span className="font-semibold">B-2247:</span> viscosity is drifting
            toward the range seen in 82% of past rejects. Check mixer dwell time
            before release.
          </p>
        </div>
      </div>
    </div>
  );
}
