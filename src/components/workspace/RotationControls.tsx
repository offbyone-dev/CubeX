import {
  useCubeStore,
  type Face,
} from "../../store/cubeStore";

import type { MoveDirection } from "../../engine/cubeMoves";

const faces: Face[] = ["U", "D", "L", "R", "F", "B"];

const directions: {
  label: string;
  suffix: string;
  value: MoveDirection;
}[] = [
  {
    label: "Clockwise",
    suffix: "",
    value: 1,
  },
  {
    label: "Counterclockwise",
    suffix: "'",
    value: -1,
  },
  {
    label: "Double turn",
    suffix: "2",
    value: 2,
  },
];

export default function RotationControls() {
  const queueMove = useCubeStore((state) => state.queueMove);
  const selectedFace = useCubeStore(
    (state) => state.selectedFace
  );

  const isAnimating = useCubeStore(
    (state) => state.isAnimating
  );

  const moveQueue = useCubeStore(
    (state) => state.moveQueue
  );

  return (
    <div className="w-full border-t border-white/10 bg-[#0B0E16]/95 px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[9px] tracking-[0.18em] text-[#6F7892]">
          ROTATION CONTROLS
        </span>

        <span className="text-[9px] text-[#6F7892]">
          {isAnimating
            ? `ANIMATING · ${moveQueue.length} QUEUED`
            : "MANUAL MOVES"}
        </span>
      </div>

      <div className="grid grid-cols-6 gap-2">
        {faces.map((face) => (
          <button
            key={face}
            type="button"
            onClick={() => queueMove(face, 1)}
            className="rounded-md border border-white/10 bg-white/[0.03] py-2 text-[11px] font-medium text-[#D6DCF1] transition hover:border-[#8EA4FF]/40 hover:bg-[#8EA4FF]/10"
          >
            {face}
          </button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {directions.map((direction) => (
          <button
            key={direction.label}
            type="button"
            onClick={() =>
              queueMove(selectedFace, direction.value)
            }
            className="rounded-md border border-white/10 bg-white/[0.03] py-2 text-[10px] text-[#9299AC] transition hover:border-[#8EA4FF]/40 hover:text-white"
          >
            {direction.label}

            {direction.suffix && (
              <span className="ml-1 text-[#8EA4FF]">
                {direction.suffix}
              </span>
            )}
          </button>
        ))}
      </div>

      <p className="mt-3 text-[9px] leading-relaxed text-[#6F7892]">
        Select a face from the configuration panel to apply
        inverse or double turns.
      </p>
    </div>
  );
}