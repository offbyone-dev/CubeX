const steps = [
  {
    number: "01",
    label: "INPUT",
    title: "3D Cube",
    symbol: "◇",
  },
  {
    number: "02",
    label: "STATE",
    title: "54 Stickers",
    symbol: "⠿",
  },
  {
    number: "03",
    label: "VALIDATION",
    title: "Cube Valid",
    symbol: "✓",
  },
  {
    number: "04",
    label: "ALGORITHM",
    title: "Two-Phase Search",
    symbol: "⠿",
  },
  {
    number: "05",
    label: "SOLUTION",
    title: "R U R' U'",
    symbol: "R U",
  },
];

export default function BehindTheSolve() {
  return (
    <section
      id="algorithm"
      className="relative mx-auto max-w-[1440px] px-6 py-28 md:px-12"
    >
      <div className="mb-16 max-w-[550px]">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-[1px] w-6 bg-[#8EA4FF]" />

          <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B7C4FF]">
            UNDER THE SURFACE
          </span>
        </div>

        <h2 className="text-[clamp(2.5rem,4vw,4rem)] font-medium leading-[1.1] tracking-[-0.06em]">
          Behind the <span className="text-[#8EA4FF]">Solve</span>
        </h2>

        <p className="mt-5 max-w-[420px] text-[14px] leading-[1.8] text-[#9299AC]">
          Every sticker becomes state. Every state becomes a searchable
          path to a solved cube.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
        {steps.map((step) => (
          <div
            key={step.number}
            className="group relative flex min-h-[190px] flex-col justify-between rounded-xl border border-white/10 bg-[#0C0F18] p-5 transition-all duration-300 hover:border-[#8EA4FF]/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] tracking-[0.2em] text-[#6F7892]">
                {step.label}
              </span>

              <span className="text-[9px] text-[#49516A]">
                {step.number}
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center">
              <span className="text-4xl font-light text-[#8EA4FF] transition-transform duration-300 group-hover:scale-110">
                {step.symbol}
              </span>
            </div>
            <h3 className="text-[12px] font-semibold text-[#F5F6FF]">
              {step.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}