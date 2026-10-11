import { Link } from "react-router-dom";
import HeroCube from "../components/cube/HeroCube";
import BehindTheSolve from "../components/ui/BehindTheSolve";
import ChaosToOrder from "../components/ui/ChaosToOrder";
import Workflow from "../components/ui/Workflow";
import Footer from "../components/layout/Footer";

export default function Home(){
  return (
    <main className="min-h-screen bg-[#080A12] text-white">

      <section className="relative mx-auto flex min-h-[760px] max-w-[1440px] items-center overflow-hidden px-6 md:px-12">

        <div className="pointer-events-none absolute right-0 top-0 h-[650px] w-[650px] rounded-full bg-[#344CBB]/10 blur-[140px]" />

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="max-w-[650px]">

            <div className="mb-7 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#8EA4FF]" />

              <p className="text-[10px] font-semibold tracking-[0.25em] text-[#B7C4FF]">
                INTERACTIVE CUBE SOLVER
              </p>
            </div>

            <h1 className="text-[clamp(3.5rem,5vw,5.8rem)] font-medium leading-[1.06] tracking-[-0.065em]">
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

            <p className="mt-8 max-w-[470px] text-[14px] leading-[1.9] text-[#9299AC]">
              Build your cube state, validate your configuration,
              and watch an algorithm solve it move by move in an
              interactive 3D environment.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-7">

              <Link
                to="/workspace"
                className="rounded-full bg-[#F5F6FF] px-7 py-4 text-[12px] font-semibold text-[#080A12] transition-all duration-300 hover:-translate-y-1 hover:bg-[#DCE3FF]"
              >
                Start Solving
                <span className="ml-3">→</span>
              </Link>

              <a
                href="#algorithm"
                className="text-[12px] font-medium text-[#AEB5C8] transition hover:text-white"
              >
                Explore the Algorithm ↓
              </a>

            </div>

            <div className="mt-16 flex items-center gap-3">

              <span className="h-1.5 w-1.5 rounded-full bg-[#32C48D] shadow-[0_0_12px_#32C48D]" />

              <span className="text-[9px] tracking-[0.2em] text-[#6F7892]">
                ENGINE ONLINE — V0.1
              </span>

            </div>

          </div>

          <div className="relative flex h-[550px] items-center justify-center">

            <div className="pointer-events-none absolute h-[310px] w-[480px] max-w-full rounded-[50%] border border-[#8EA4FF]/15" />

            <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[#344CBB]/10 blur-[100px]" />

          
            <div className="relative z-10 h-[460px] w-full">

              <HeroCube />

            </div>

            <div className="pointer-events-none absolute left-0 top-20 text-[9px] tracking-[0.2em] text-[#6F7892]">
              ◦ CUBE STATE
            </div>

            <div className="pointer-events-none absolute bottom-16 right-8 text-[9px] tracking-[0.2em] text-[#6F7892]">
              ENGINE / THREE.JS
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