import {
  Box,
  Grid3X3,
  ShieldCheck,
  GitBranch,
  CheckCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    label: "INPUT",
    title: "3D Cube",
    icon: Box,
  },
  {
    number: "02",
    label: "STATE",
    title: "54 Stickers",
    icon: Grid3X3,
  },
  {
    number: "03",
    label: "VALIDATION",
    title: "Cube Valid",
    icon: ShieldCheck,
  },
  {
    number: "04",
    label: "ALGORITHM",
    title: "Two-Phase Search",
    icon: GitBranch,
  },
  {
    number: "05",
    label: "SOLUTION",
    title: "Solved State",
    icon: CheckCheck,
  },
];

export default function BehindTheSolve() {
  return (
    <section
      id="algorithm"
      className="relative mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:py-28"
    >
      <div className="mb-12 max-w-[550px] lg:mb-16">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-6 bg-[#8EA4FF]" />
          <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B7C4FF]">
            UNDER THE SURFACE
          </span>
        </div>

        <h2 className="text-[clamp(2.5rem,4vw,4rem)] font-medium leading-[1.1] tracking-[-0.06em]">
          Behind the{" "}
          <span className="text-[#8EA4FF]">
            Solve
          </span>
        </h2>

        <p className="mt-5 max-w-[440px] text-[13px] leading-[1.85] text-[#9299AC] sm:text-[14px]">
          Every sticker defines a state. Every state brings
          us closer to a solution.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className="group relative flex min-h-[190px] flex-col justify-between rounded-xl border border-white/10 bg-[#0C0F18] p-5 transition-colors duration-300 hover:border-[#8EA4FF]/40"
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
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#8EA4FF]/10 bg-[#8EA4FF]/[0.04] transition-colors duration-300 group-hover:border-[#8EA4FF]/25 group-hover:bg-[#8EA4FF]/[0.08]">
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    className="text-[#8EA4FF]"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="text-[12px] font-semibold text-[#F5F6FF]">
                {step.title}
              </h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}