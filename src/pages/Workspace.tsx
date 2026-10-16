import WorkspaceHeader from "../components/workspace/WorkspaceHeader";
import ConfigurationPanel from "../components/workspace/ConfigurationPanel";
import AnalysisPanel from "../components/workspace/AnalysisPanel";
import InteractiveCube from "../components/cube/InteractiveCube";
import RotationControls from "../components/workspace/RotationControls";
import MoveHistory from "../components/workspace/MoveHistory";

export default function Workspace() {
  return (
    <main className="flex min-h-screen flex-col bg-[#080A12] text-white">
      <WorkspaceHeader />
      <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 xl:grid-cols-[250px_minmax(0,1fr)_260px] xl:items-start">
        <ConfigurationPanel />

        <section className="relative flex min-h-[550px] min-w-0 flex-col overflow-hidden bg-[#080A12] xl:min-h-[650px]">
          <div className="pointer-events-none absolute left-7 top-7 z-10">
            <p className="text-[9px] tracking-[0.18em] text-[#6F7892]">
              LIVE PREVIEW
            </p>

            <h2 className="mt-2 text-[15px] font-semibold">
              Interactive Cube
            </h2>
          </div>
          <div className="pointer-events-none absolute right-7 top-7 z-10 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#32C48D]" />

            <span className="text-[9px] tracking-[0.15em] text-[#9299AC]">
              REAL-TIME RENDER
            </span>
          </div>
          <div className="relative h-[420px] shrink-0 sm:h-[500px] xl:h-[540px]">
  <InteractiveCube />
</div>
          <div className="pointer-events-none relative z-10 mb-4 flex flex-wrap justify-center gap-2 px-3">
            {[
              "Drag · Rotate",
              "Scroll · Zoom",
              "Double click · Reset",
            ].map((item) => (
              <span
                key={item}
                className="whitespace-nowrap rounded-md border border-white/10 bg-[#0B0E16]/80 px-3 py-2 text-[9px] text-[#9299AC]"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="relative z-20 w-full">
            <RotationControls />
          </div>
        </section>
        <aside className="flex min-w-0 flex-col border-l border-white/10 bg-[#0B0E16]">
          <AnalysisPanel />
          <MoveHistory />

        </aside>
      </div>
    </main>
  );
}