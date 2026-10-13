const checks = [
  { label: "54 stickers detected", done: false },
  { label: "6 colors detected", done: false },
  { label: "Center pieces valid", done: false },
  { label: "Edge pieces valid", done: false },
  { label: "Corner pieces valid", done: false },
];

export default function AnalysisPanel() {
  return (
    <aside className="flex h-full flex-col border-l border-white/10 bg-[#0B0E16] px-6 py-7">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[9px] tracking-[0.18em] text-[#6F7892]">
            DIAGNOSTICS
          </span>

          <span className="text-[9px] text-[#6F7892]">02</span>
        </div>

        <h2 className="mt-3 text-[15px] font-semibold text-white">
          CUBE ANALYSIS
        </h2>
      </div>
      <div className="mt-7">
        {checks.map((check) => (
          <div
            key={check.label}
            className="flex items-center gap-3 border-b border-white/10 py-4"
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${
                check.done
                  ? "border-[#32C48D] text-[#32C48D]"
                  : "border-[#41485A] text-[#41485A]"
              }`}
            >
              {check.done ? "✓" : ""}
            </span>

            <span className="text-[11px] text-[#9299AC]">
              {check.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#34405C] bg-[#0D111D]">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#34405C] text-[18px] text-[#9299AC]">
            ...
          </div>
        </div>

        <p className="mt-5 text-[9px] tracking-[0.18em] text-[#6F7892]">
          STATUS
        </p>

        <h3 className="mt-3 text-[15px] font-semibold text-white">
          Awaiting Validation
        </h3>

        <p className="mt-2 text-[10px] leading-[1.7] text-[#6F7892]">
          Run validation to check your configuration.
        </p>

        <button
          type="button"
          disabled
          className="mt-7 w-full cursor-not-allowed rounded-full bg-[#F5F6FF]/60 px-5 py-4 text-[11px] font-semibold text-[#080A12]"
        >
          Validate Cube →
        </button>

        <p className="mt-4 text-[10px] text-[#6F7892]">
          I'm Stuck
        </p>
      </div>
    </aside>
  );
}