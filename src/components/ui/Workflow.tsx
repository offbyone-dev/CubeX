import { Link } from "react-router-dom";

import {
  Grid3X3,
  ShieldCheck,
  Cpu,
  Rotate3D,
} from "lucide-react";

const workflowSteps = [
  {
    number: "01",
    title: "Recreate",
    description:
      "Map your physical Rubik's Cube into a precise digital 3D model. Select each face and configure every sticker.",
    icon: Grid3X3,
    label: "CUBE INPUT",
  },
  {
    number: "02",
    title: "Validate",
    description:
      "Check sticker colors, cube orientation, and physical constraints before attempting to calculate a solution.",
    icon: ShieldCheck,
    label: "STATE CHECK",
  },
  {
    number: "03",
    title: "Solve",
    description:
      "Use a two-phase solving algorithm to calculate a sequence of moves that transforms your cube into a solved state.",
    icon: Cpu,
    label: "ALGORITHM",
  },
  {
    number: "04",
    title: "Visualize",
    description:
      "Watch every calculated move unfold through smooth, realistic 3D layer rotations with interactive playback controls.",
    icon: Rotate3D,
    label: "3D PLAYBACK",
  },
];

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="relative mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:py-28"
    >
      <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-6 bg-[#8EA4FF]" />
            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B7C4FF]">
              HOW IT WORKS
            </span>
          </div>

          <h2 className="text-[clamp(2.7rem,4.5vw,4.8rem)] font-medium leading-[1.07] tracking-[-0.065em]">
            Physical cube.
            <br />
            <span className="text-[#8EA4FF]">
              Digital precision.
            </span>
          </h2>
        </div>
        <p className="max-w-[350px] text-[13px] leading-[1.9] text-[#9299AC] sm:text-[14px]">
          From your hands to the screen. Four simple steps
          transform a physical puzzle into an interactive
          solving experience.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {workflowSteps.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className="group relative flex min-h-[310px] flex-col rounded-[18px] border border-white/10 bg-[#0C0F18] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8EA4FF]/40 sm:p-7"
            >
            
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-[#8EA4FF]">
                  {step.number}
                </span>

                <span className="text-right text-[9px] tracking-[0.15em] text-[#6F7892]">
                  {step.label}
                </span>
              </div>
              <div className="mt-10 flex h-14 w-14 items-center justify-center rounded-xl border border-[#8EA4FF]/15 bg-[#8EA4FF]/5 transition-colors duration-300 group-hover:border-[#8EA4FF]/35 group-hover:bg-[#8EA4FF]/10">
                <Icon
                  size={27}
                  strokeWidth={1.5}
                  className="text-[#A6B7FF]"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-auto pt-10">
                <h3 className="text-[20px] font-medium tracking-[-0.03em] text-[#F5F6FF]">
                  {step.title}
                </h3>

                <p className="mt-4 text-[12px] leading-[1.9] text-[#9299AC]">
                  {step.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-9 sm:flex-row sm:items-center">
        <p className="text-[12px] text-[#9299AC]">
          Ready to turn your cube into a solution?
        </p>

        <Link
          to="/workspace"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#F5F6FF] px-7 py-3.5 text-[12px] font-semibold text-[#080A12] transition-all duration-300 hover:-translate-y-1 hover:bg-[#DCE3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8EA4FF]"
        >
          Start Solving
          <span className="ml-3" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}