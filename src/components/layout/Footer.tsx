import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#080A12] text-white">
      <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-16 md:px-12">


        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">


          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EA4FF]/30 bg-[#8EA4FF]/10 text-xl text-[#A6B7FF]">
                ◈
              </span>

              <span className="text-[18px] font-semibold tracking-[0.16em]">
                CUBEX
              </span>
            </Link>

            <p className="mt-6 max-w-[320px] text-[13px] leading-[1.9] text-[#9299AC]">
              Recreate your cube. Explore the algorithm.
              Experience the solution in three dimensions.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#32C48D] shadow-[0_0_12px_#32C48D]" />

              <span className="text-[10px] tracking-[0.15em] text-[#6F7892]">
                BUILT WITH PRECISION
              </span>
            </div>
          </div>
          <div>
            <h3 className="mb-7 text-[11px] font-semibold tracking-[0.18em] text-[#F5F6FF]">
              EXPLORE
            </h3>

            <div className="flex flex-col items-start gap-4 text-[13px] text-[#9299AC]">
              <Link
                to="/"
                className="transition-colors hover:text-[#A6B7FF]"
              >
                Home
              </Link>

              <Link
                to="/workspace"
                className="transition-colors hover:text-[#A6B7FF]"
              >
                Cube Solver
              </Link>

              <a
                href="/#algorithm"
                className="transition-colors hover:text-[#A6B7FF]"
              >
                The Algorithm
              </a>

              <a
                href="/#workflow"
                className="transition-colors hover:text-[#A6B7FF]"
              >
                How It Works
              </a>
            </div>
          </div>
          <div>
            <h3 className="mb-7 text-[11px] font-semibold tracking-[0.18em] text-[#F5F6FF]">
              TECHNOLOGY
            </h3>

            <div className="flex flex-col gap-4 text-[13px] text-[#9299AC]">
              <span>React + TypeScript</span>
              <span>Three.js</span>
              <span>React Three Fiber</span>
              <span>Tailwind CSS</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-5 pt-8 sm:flex-row sm:items-center">
          <p className="text-[11px] text-[#6F7892]">
            © {new Date().getFullYear()} CubeX.Build by Maya.
          </p>

          <p className="text-[10px] tracking-[0.12em] text-[#6F7892]">
            ROTATE. EXPLORE. SOLVE.
          </p>
        </div>
      </div>
    </footer>
  );
}