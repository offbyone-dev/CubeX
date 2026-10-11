import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import CubeModel from "../cube/CubeModel";

// Cube state types
type CubeState = "scrambled" | "partial" | "solved";

const cubeStates: {
  number: string;
  title: string;
  subtitle: string;
  state: CubeState;
}[] = [
  {
    number: "01",
    title: "Scrambled",
    subtitle: "INITIAL STATE",
    state: "scrambled",
  },
  {
    number: "02",
    title: "After 10 moves",
    subtitle: "SEARCH",
    state: "partial",
  },
  {
    number: "03",
    title: "Solved",
    subtitle: "GOAL STATE",
    state: "solved",
  },
];

function MiniCube({ state }: { state: CubeState }) {
  return (
    <div className="h-[150px] w-[150px]">
      <Canvas
        camera={{
          position: [6, 5, 7],
          fov: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
    
        <ambientLight intensity={1.8} />

        
        <directionalLight
          position={[5, 8, 5]}
          intensity={3}
        />

        <directionalLight
          position={[-5, 3, -5]}
          intensity={0.8}
          color="#8EA4FF"
        />

        
        <CubeModel state={state} />

        {/* Ground Shadow */}
        <ContactShadows
          position={[0, -2.3, 0]}
          opacity={0.25}
          scale={6}
          blur={2.5}
          far={4}
        />
      </Canvas>
    </div>
  );
}

export default function ChaosToOrder() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12">
      <div className="rounded-[24px] border border-white/10 bg-[#0A0D17] px-6 py-20 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#8EA4FF]" />

              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#B7C4FF]">
                VISUAL PROOF
              </span>
            </div>

            <h2 className="text-[clamp(2.8rem,4vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.065em]">
              From chaos
              <br />
              <span className="text-[#8EA4FF]">
                to order.
              </span>
            </h2>

            <p className="mt-7 max-w-[340px] text-[14px] leading-[1.8] text-[#9299AC]">
              See the search resolve a physical state,
              not an abstract diagram.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-3">

            {cubeStates.map((state, index) => (
              <div
                key={state.number}
                className="relative flex flex-col items-center"
              >

                <MiniCube state={state.state} />
                <div className="mt-5 w-full text-center">

                  <p className="text-[9px] tracking-[0.16em] text-[#6F7892]">
                    {state.number} / {state.subtitle}
                  </p>

                  <h3 className="mt-3 text-[12px] font-semibold text-[#F5F6FF]">
                    {state.title}
                  </h3>

                </div>

                {index < 2 && (
                  <div className="pointer-events-none absolute -right-5 top-[75px] hidden h-[1px] w-8 border-t border-dashed border-[#8EA4FF]/30 sm:block" />
                )}

              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}