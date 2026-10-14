import { useEffect, useRef } from "react";

import { useCubeStore } from "../../store/cubeStore";

import {
  moveToNotation,
  scrambleToNotation,
} from "../../engine/scramble";

export default function MoveHistory() {
  const moveHistory = useCubeStore(
    (state) => state.moveHistory
  );

  const redoStack = useCubeStore(
    (state) => state.redoStack
  );

  const lastScramble = useCubeStore(
    (state) => state.lastScramble
  );

  const isAnimating = useCubeStore(
    (state) => state.isAnimating
  );

  const activeMove = useCubeStore(
    (state) => state.activeMove
  );

  const moveQueue = useCubeStore(
    (state) => state.moveQueue
  );

  const scrollRef = useRef<HTMLDivElement>(null);

  const isBusy =
    isAnimating ||
    activeMove !== null ||
    moveQueue.length > 0;
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop =
        scrollRef.current.scrollHeight;
    }
  }, [moveHistory.length]);

  return (
    <section className="w-full border-t border-white/10 bg-[#0B0E16]/95 px-5 py-4">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] tracking-[0.18em] text-[#6F7892]">
            MOVE HISTORY
          </p>

          <p className="mt-1 text-[10px] text-[#9299AC]">
            {moveHistory.length} completed moves
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isBusy
                ? "bg-[#8EA4FF]"
                : "bg-[#19B87B]"
            }`}
          />

          <span className="text-[9px] text-[#6F7892]">
            {isBusy ? "IN PROGRESS" : "READY"}
          </span>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-4 max-h-28 min-h-[64px] overflow-y-auto rounded-md border border-white/[0.06] bg-[#070910] p-3"
      >
        {moveHistory.length === 0 ? (
          <div className="flex min-h-[40px] items-center justify-center">
            <span className="text-[10px] text-[#52586B]">
              No moves recorded yet
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {moveHistory.map((move, index) => {
              const isLatest =
                index === moveHistory.length - 1;

              return (
                <span
                  key={index}
                  title={`Move ${index + 1}`}
                  className={`inline-flex min-w-7 items-center justify-center rounded-[4px] border px-2 py-1.5 text-[10px] font-medium ${
                    isLatest
                      ? "border-[#8EA4FF]/30 bg-[#8EA4FF]/15 text-[#B7C4FF]"
                      : "border-white/[0.06] bg-white/[0.03] text-[#9299AC]"
                  }`}
                >
                  {moveToNotation(move)}
                </span>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-[9px] text-[#6F7892]">
          {redoStack.length > 0
            ? `${redoStack.length} move(s) available to redo`
            : "Standard cube notation"}
        </span>

        <span className="text-[9px] text-[#6F7892]">
          {moveQueue.length > 0
            ? `${moveQueue.length} queued`
            : "3×3×3"}
        </span>
      </div>

      {lastScramble.length > 0 && (
        <div className="mt-4 border-t border-white/[0.06] pt-3">
          <p className="text-[9px] tracking-[0.14em] text-[#6F7892]">
            LAST SCRAMBLE
          </p>

          <p className="mt-2 break-words font-mono text-[10px] leading-5 text-[#9299AC]">
            {scrambleToNotation(lastScramble)}
          </p>
        </div>
      )}
    </section>
  );
}