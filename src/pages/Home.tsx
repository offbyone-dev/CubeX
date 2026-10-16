import { Link } from "react-router-dom";

import HeroCube from "../components/cube/HeroCube";
import BehindTheSolve from "../components/ui/BehindTheSolve";
import ChaosToOrder from "../components/ui/ChaosToOrder";
import Workflow from "../components/ui/Workflow";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080A12] text-white">
      <section className="relative mx-auto flex min-h-[680px] w-full max-w-[1440px] items-center overflow-hidden px-5 pb-12 pt-20 sm:px-8 md:px-12 lg:min-h-[760px] lg:py-12">

        <div className="pointer-events-none absolute right-[-160px] top-[-100px] h-[450px] w-[450px] rounded-full bg-[#344CBB]/10 blur-[120px] sm:right-0 sm:top-0 sm:h-[650px] sm:w-[650px] sm:blur-[140px]" />
        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">

          <div className="mx-auto w-full max-w-[650px] lg:mx-0">
            <div className="mb-6 flex items-center gap-3 sm:mb-7">

              <span className="h-[1px] w-6 bg-[#8EA4FF]" />

              <p className="text-[9px] font-semibold tracking-[0.22em] text-[#B7C4FF] sm:text-[10px] sm:tracking-[0.25em]">
                INTERACTIVE CUBE SOLVER
              </p>

            </div>

            <h1 className="text-[clamp(2.8rem,7vw,5.8rem)] font-medium leading-[1.08] tracking-[-0.06em] sm:leading-[1.06] lg:text-[clamp(3.5rem,5vw,5.8rem)]">

              Recreate your
              <br />

              cube.
              <br />

              Let the
              <br />

              algorithm{" "}
              <span className="text-[#8EA4FF]">
                solve it.
              </span>
            </h1>
            <p className="mt-6 max-w-[470px] text-[13px] leading-[1.85] text-[#9299AC] sm:mt-8 sm:text-[14px] sm:leading-[1.9]">

              Build your cube state, validate your configuration
              and watch an algorithm solve it move by move in an
              interactive 3D environment.

            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 sm:mt-9">
              <Link
                to="/workspace"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#F5F6FF] px-7 py-3.5 text-[12px] font-semibold text-[#080A12] transition-all duration-300 hover:-translate-y-1 hover:bg-[#DCE3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8EA4FF]"
              >

                Start Solving

                <span className="ml-3">
                  →
                </span>

              </Link>
              <a
                href="#algorithm"
                className="inline-flex min-h-[44px] items-center text-[12px] font-medium text-[#AEB5C8] transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8EA4FF]"
              >

                Explore the Algorithm ↓

              </a>

            </div>
            <div className="mt-10 flex items-center gap-3 sm:mt-16">
              <span className="h-1.5 w-1.5 rounded-full bg-[#32C48D] shadow-[0_0_12px_#32C48D]" />
              <span className="text-[9px] tracking-[0.2em] text-[#6F7892]">
                ENGINE ONLINE — V0.1
              </span>
            </div>
          </div>
          <div className="relative flex h-[350px] min-w-0 items-center justify-center sm:h-[440px] lg:h-[550px]">

            <div className="pointer-events-none absolute h-[240px] w-[min(100%,360px)] rounded-[50%] border border-[#8EA4FF]/15 sm:h-[310px] sm:w-[480px]" />
            <div className="pointer-events-none absolute h-[230px] w-[230px] rounded-full bg-[#344CBB]/10 blur-[90px] sm:h-[300px] sm:w-[300px] sm:blur-[100px]" />
            <div className="relative z-10 h-[320px] w-full min-w-0 sm:h-[400px] lg:h-[460px]">

              <HeroCube />
            </div>
          </div>
        </div>
      </section>
      <BehindTheSolve />
      <ChaosToOrder />
      <Workflow />
      <Footer />
    </main>
  );
}