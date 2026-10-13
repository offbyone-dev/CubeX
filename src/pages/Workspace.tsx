import WorkspaceHeader from "../components/workspace/WorkspaceHeader";
import ConfigurationPanel from "../components/workspace/ConfigurationPanel";
import AnalysisPanel from "../components/workspace/AnalysisPanel";
import InteractiveCube from "../components/cube/InteractiveCube";
import RotationControls from "../components/workspace/RotationControls";

export default function Workspace() {
  return (
    <main className="flex min-h-screen flex-col bg-[#080A12] text-white">
      <WorkspaceHeader />

      <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)_260px]">
        <ConfigurationPanel />
        <section className="relative min-h-[500px] overflow-hidden bg-[#080A12]">
          <div className="absolute left-7 top-7 z-10">
            <p className="text-[9px] tracking-[0.18em] text-[#6F7892]">
              LIVE PREVIEW
            </p>

            <h2 className="mt-2 text-[15px] font-semibold">
              Interactive Cube
            </h2>
          </div>

          <div className="absolute right-7 top-7 z-10 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#32C48D]" />

            <span className="text-[9px] tracking-[0.15em] text-[#9299AC]">
              REAL-TIME RENDER
            </span>
          </div>
          <div className="absolute inset-0 pb-[170px]">
             <InteractiveCube />
              </div>

     < div className="absolute bottom-0 left-0 right-0 z-20">
       <RotationControls />
      </div>
          <div className="pointer-events-none absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 gap-3">
            {["Drag · Rotate", "Scroll · Zoom", "Double click · Reset"].map(
              (item) => (
                <span
                  key={item}
                  className="whitespace-nowrap rounded-md border border-white/10 bg-[#0B0E16]/80 px-3 py-2 text-[9px] text-[#9299AC]"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </section>
        <AnalysisPanel />
      </div>
    </main>
  );
}