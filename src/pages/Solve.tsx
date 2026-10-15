import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import SolverViewer from "../components/solve/SolverViewer";
import { useSolutionStore } from "../store/solutionStore";
import { generatePlaybackSteps } from "../engine/solutionPlayback";
import type { SolutionMove } from "../engine/automaticSolver";

type AnimationTask = {
  move: SolutionMove;
  targetStep: number;
  id: number;
};

function reverseMove(move: SolutionMove): SolutionMove {
  const direction =
    move.direction === 2
      ? 2
      : move.direction === 1
        ? -1
        : 1;

  return {
    ...move,
    direction,
  };
}


function getMoveInstruction(move: SolutionMove | null) {
  if (!move) {
    return {
      title: "Ready to Solve",
      description: "Press Play to begin the solution.",
    };
  }

  const faceNames: Record<string, string> = {
    U: "Upper",
    D: "Down",
    L: "Left",
    R: "Right",
    F: "Front",
    B: "Back",
  };

  const faceName = faceNames[move.face];

  if (move.direction === 2) {
    return {
      title: `Rotate ${faceName} Face`,
      description: "Turn the face 180 degrees.",
    };
  }

  return {
    title: `Rotate ${faceName} Face`,
    description:
      move.direction === 1
        ? "Turn the face 90° clockwise."
        : "Turn the face 90° counterclockwise.",
  };
}


export default function Solve() {
  const navigate = useNavigate();

  const initialStickers = useSolutionStore(
    (state) => state.initialStickers
  );

  const result = useSolutionStore(
    (state) => state.result
  );

  const steps = useMemo(() => {
    if (!initialStickers || !result) {
      return [];
    }

    return generatePlaybackSteps(
      initialStickers,
      result.moves
    );
  }, [initialStickers, result]);

  const totalMoves = result?.moves.length ?? 0;

  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const [animationTask, setAnimationTask] =
    useState<AnimationTask | null>(null);

  const moveIdRef = useRef(0);

  const animationTaskRef =
    useRef<AnimationTask | null>(null);


  const startMove = useCallback(
    (move: SolutionMove, targetStep: number) => {
      if (animationTaskRef.current) return;

      moveIdRef.current += 1;

      const task: AnimationTask = {
        move,
        targetStep,
        id: moveIdRef.current,
      };

      animationTaskRef.current = task;
      setAnimationTask(task);
    },
    []
  );

  const handleMoveComplete = useCallback(() => {
    const task = animationTaskRef.current;

    if (!task) return;

    setCurrentStep(task.targetStep);

    animationTaskRef.current = null;
    setAnimationTask(null);
  }, []);


  useEffect(() => {
    if (!isPlaying || animationTask) return;

    if (!result || currentStep >= totalMoves) {
      setIsPlaying(false);
      return;
    }

    startMove(
      result.moves[currentStep],
      currentStep + 1
    );
  }, [
    isPlaying,
    animationTask,
    currentStep,
    totalMoves,
    result,
    startMove,
  ]);
  const handlePlayPause = () => {
    if (currentStep >= totalMoves && !animationTask) {
      setCurrentStep(0);
    }

    setIsPlaying((previous) => !previous);
  };
  const handleNext = () => {
    if (!result || animationTaskRef.current) return;
    if (currentStep >= totalMoves) return;

    setIsPlaying(false);

    startMove(
      result.moves[currentStep],
      currentStep + 1
    );
  };

  const handlePrevious = () => {
    if (!result || animationTaskRef.current) return;
    if (currentStep <= 0) return;

    setIsPlaying(false);

    startMove(
      reverseMove(result.moves[currentStep - 1]),
      currentStep - 1
    );
  };

  const handleRestart = () => {
    if (animationTaskRef.current) return;

    setIsPlaying(false);
    setCurrentStep(0);
  };
  const handleTimelineClick = (step: number) => {
    if (animationTaskRef.current) return;

    setIsPlaying(false);
    setCurrentStep(step);
  };

  if (!initialStickers || !result || steps.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080B13] px-6 text-center text-white">
        <h1 className="text-2xl font-semibold">
          No Solution Available
        </h1>

        <p className="mt-3 text-sm text-white/50">
          Validate and solve a cube from the Workspace first.
        </p>

        <button
          type="button"
          onClick={() => navigate("/workspace")}
          className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
        >
          Back to Workspace
        </button>
      </div>
    );
  }

  const currentStickers = steps[currentStep].stickers;
  const isSolved = currentStep === totalMoves;
  const progress =
    totalMoves === 0
      ? 100
      : Math.round((currentStep / totalMoves) * 100);

  const currentMove =
    animationTask?.move ??
    (currentStep < totalMoves
      ? result.moves[currentStep]
      : null);

  const instruction = getMoveInstruction(currentMove);

  return (
    <div className="min-h-screen bg-[#070A12] text-white">

      <header className="flex h-[64px] items-center justify-between border-b border-white/[0.07] px-5 lg:px-10">

        <button
          type="button"
          onClick={() => navigate("/workspace")}
          className="flex items-center gap-3 text-[12px] text-[#8C94AB] transition hover:text-white"
        >
          <span className="text-lg">←</span>
          Back to Workspace
        </button>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#8EA4FF]" />

          <span className="text-[10px] font-medium tracking-[0.24em] text-[#A4B2FF]">
            CUBEX SOLVER
          </span>
        </div>

        <div className="rounded-full border border-[#8EA4FF]/20 bg-[#8EA4FF]/10 px-4 py-2 text-[10px] font-medium text-[#A4B2FF]">
          {isSolved ? "SOLVED" : "SOLVER ACTIVE"}
        </div>

      </header>

      <main className="mx-auto flex w-full max-w-[1700px] flex-col gap-6 px-5 pb-10 pt-7 lg:px-10">

        <div className="text-center">

          <p className="text-[10px] font-semibold tracking-[0.34em] text-[#91A5FF]">
            LIVE VISUALIZATION
          </p>

          <h1 className="mt-2 text-[clamp(26px,3vw,42px)] font-semibold leading-tight tracking-[-0.045em]">
            {isSolved
              ? "CUBE SOLVED"
              : "SOLVING YOUR CUBE"}
          </h1>

          <p className="mt-2 text-[12px] text-[#778099]">
            {isSolved
              ? "Every move completed. Your cube is solved."
              : "Watch your solution unfold, one move at a time."}
          </p>

          <div className="mx-auto mt-5 max-w-[560px]">

            <div className="mb-2 flex items-center justify-between text-[10px] text-[#7E879F]">

              <span>
                MOVE {String(currentStep).padStart(2, "0")}
                {" / "}
                {String(totalMoves).padStart(2, "0")}
              </span>

              <span>{progress}% COMPLETE</span>

            </div>

            <div className="h-[4px] overflow-hidden rounded-full bg-[#202638]">

              <div
                className="h-full rounded-full bg-[#91A5FF] transition-all duration-300"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>

        </div>

        <div className="grid items-stretch gap-5 xl:grid-cols-[240px_minmax(0,1fr)_320px]">

          <aside className="flex min-h-[350px] flex-col rounded-[24px] border border-white/[0.08] bg-[#0F1421] p-6 xl:h-[520px]">

            <div className="flex items-center gap-2">

              <span className="h-[7px] w-[7px] rounded-full bg-[#91A5FF]" />

              <span className="text-[10px] font-medium tracking-[0.2em] text-[#778099]">
                CURRENT MOVE
              </span>

            </div>

            <div className="mt-8">

              <p className="text-[11px] tracking-[0.2em] text-[#778099]">
                {isSolved
                  ? "COMPLETE"
                  : `MOVE ${String(
                      Math.min(currentStep + 1, totalMoves)
                    ).padStart(2, "0")}`}
              </p>

              <div className="mt-3 text-[68px] font-semibold leading-none tracking-[-0.07em] text-white">

                {isSolved
                  ? "✓"
                  : currentMove?.notation ?? "—"}

              </div>

              <div className="mt-7 h-px bg-white/[0.08]" />

              <h3 className="mt-7 text-[14px] font-semibold">

                {isSolved
                  ? "All Moves Complete"
                  : instruction.title}

              </h3>

              <p className="mt-3 text-[12px] leading-[1.8] text-[#828CA4]">

                {isSolved
                  ? "Your Rubik's Cube has reached its solved configuration."
                  : instruction.description}

              </p>

            </div>

            <div className="mt-auto flex items-center gap-2 pt-6 text-[9px] text-[#778099]">

              <span className="h-[7px] w-[7px] rounded-full bg-[#91A5FF]" />

              {animationTask
                ? "ROTATION IN PROGRESS"
                : isPlaying
                  ? "AUTO PLAY ACTIVE"
                  : isSolved
                    ? "SOLUTION COMPLETE"
                    : "AWAITING NEXT MOVE"}

            </div>

          </aside>

          <section className="relative h-[420px] min-w-0 overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#090D17] lg:h-[520px]">

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(92,110,198,0.10),transparent_55%)]" />

            <div className="pointer-events-none absolute left-6 top-6 z-10">

              <p className="text-[10px] tracking-[0.18em] text-[#65708B]">
                3D CUBE VIEWER
              </p>

              <p className="mt-2 text-[10px] text-[#48536E]">
                DRAG TO ROTATE
              </p>

            </div>

            <SolverViewer
              stickers={currentStickers}
              activeMove={animationTask?.move ?? null}
              moveId={animationTask?.id ?? 0}
              speed={speed}
              onMoveComplete={handleMoveComplete}
            />

            <div className="pointer-events-none absolute bottom-6 left-6 z-10 flex items-center gap-2">

              <span className="h-[7px] w-[7px] rounded-full bg-[#36D7A1]" />

              <span className="text-[10px] tracking-[0.15em] text-[#718099]">
                LIVE 3D RENDER
              </span>

            </div>
          </section>

          <aside className="flex min-h-[460px] flex-col rounded-[24px] border border-white/[0.08] bg-[#0F1421] p-6 xl:h-[520px]">

            <div className="flex items-center justify-between">

              <p className="text-[10px] tracking-[0.2em] text-[#778099]">
                SOLUTION PATH
              </p>

              <span className="rounded-full bg-[#8EA4FF]/10 px-3 py-1 text-[10px] text-[#A4B2FF]">
                VERIFIED
              </span>

            </div>

            <h2 className="mt-5 text-[26px] font-semibold tracking-[-0.04em]">
              {totalMoves} Moves
            </h2>

            <p className="mt-2 text-[11px] text-[#778099]">
              Generated solution sequence
            </p>

            <div className="mt-5 grid grid-cols-5 content-start gap-2">

              {result.moves.map((move, index) => {
                const completed = index < currentStep;

                const active =
                  index === currentStep && !isSolved;

                return (
                  <button
                    key={index}
                    type="button"
                    disabled={!!animationTask}
                    onClick={() =>
                      handleTimelineClick(index + 1)
                    }
                    title={`Jump to move ${index + 1}`}
                    className={`min-w-0 rounded-[9px] px-1 py-2 text-[10px] font-semibold transition ${
                      completed
                        ? "bg-[#143C36] text-[#39D4A3]"
                        : active
                          ? "bg-[#91A5FF] text-[#090D17]"
                          : "bg-[#1C2433] text-[#8995AD] hover:bg-[#29354B]"
                    } disabled:cursor-not-allowed`}
                  >
                    {move.notation}
                  </button>
                );
              })}

            </div>
            <div className="mt-auto border-t border-white/[0.08] pt-4">

              <div className="space-y-3">

                <div className="flex justify-between text-[11px]">

                  <span className="text-[#7E879F]">
                    Total Moves
                  </span>

                  <span className="font-semibold">
                    {totalMoves}
                  </span>

                </div>

                <div className="flex justify-between text-[11px]">

                  <span className="text-[#7E879F]">
                    Completed
                  </span>

                  <span className="font-semibold text-[#39D4A3]">
                    {currentStep}
                  </span>

                </div>

                <div className="flex justify-between text-[11px]">

                  <span className="text-[#7E879F]">
                    Remaining
                  </span>

                  <span className="font-semibold">
                    {totalMoves - currentStep}
                  </span>

                </div>

              </div>

            </div>

            <div className="mt-4 rounded-xl border border-[#39D4A3]/10 bg-[#39D4A3]/[0.04] px-3 py-3">

              <div className="flex items-center gap-2">

                <span className="text-[#39D4A3]">
                  ✓
                </span>

                <span className="text-[10px] font-medium text-[#39D4A3]">
                  SOLUTION VERIFIED
                </span>

              </div>

              <p className="mt-2 text-[10px] leading-[1.6] text-[#7D9295]">
                Checked against the CubeX rotation engine.
              </p>

            </div>

          </aside>

        </div>
        <section className="rounded-[24px] border border-white/[0.08] bg-[#0F1421] p-5 lg:p-6">

          <div className="flex items-center justify-between">

            <p className="text-[10px] tracking-[0.2em] text-[#778099]">
              MOVE TIMELINE
            </p>

            <p className="text-[10px] text-[#778099]">
              {currentStep} / {totalMoves}
            </p>

          </div>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            {result.moves.map((move, index) => {
              const completed = index < currentStep;

              const active =
                index === currentStep && !isSolved;

              return (
                <button
                  key={index}
                  type="button"
                  disabled={!!animationTask}
                  onClick={() =>
                    handleTimelineClick(index + 1)
                  }
                  className={`flex min-w-[60px] flex-col items-center gap-2 rounded-xl border px-3 py-3 transition ${
                    completed
                      ? "border-[#39D4A3]/20 bg-[#39D4A3]/10 text-[#39D4A3]"
                      : active
                        ? "border-[#91A5FF] bg-[#91A5FF]/10 text-[#A4B2FF]"
                        : "border-white/[0.07] bg-[#171D2A] text-[#778099] hover:border-white/20"
                  } disabled:cursor-not-allowed`}
                >

                  <span className="text-[9px] opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-[13px] font-semibold">
                    {move.notation}
                  </span>

                </button>
              );
            })}

          </div>

          <div className="mt-4 border-t border-white/[0.08] pt-5">

            <div className="flex flex-wrap items-center justify-center gap-3">

              <button
                type="button"
                onClick={handleRestart}
                disabled={!!animationTask}
                className="rounded-full border border-white/15 px-5 py-3 text-[12px] text-[#B4BDD2] transition hover:border-white/30 hover:text-white disabled:opacity-40"
              >
                ↺ Restart
              </button>

              <button
                type="button"
                onClick={handlePrevious}
                disabled={
                  !!animationTask || currentStep === 0
                }
                className="rounded-full border border-white/15 px-5 py-3 text-[12px] text-[#B4BDD2] transition hover:border-white/30 hover:text-white disabled:opacity-40"
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={handlePlayPause}
                disabled={totalMoves === 0}
                className="min-w-[130px] rounded-full bg-[#91A5FF] px-7 py-3 text-[12px] font-semibold text-[#090D17] transition hover:bg-[#B2C0FF] disabled:opacity-40"
              >
                {isPlaying ? "Ⅱ Pause" : "▶ Play"}
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={
                  !!animationTask ||
                  currentStep >= totalMoves
                }
                className="rounded-full border border-white/15 px-5 py-3 text-[12px] text-[#B4BDD2] transition hover:border-white/30 hover:text-white disabled:opacity-40"
              >
                Next →
              </button>

              <select
                value={speed}
                onChange={(event) =>
                  setSpeed(Number(event.target.value))
                }
                aria-label="Playback speed"
                className="rounded-full border border-white/15 bg-[#171D2A] px-5 py-3 text-[12px] text-white outline-none"
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={2}>2×</option>
              </select>

            </div>

          </div>

        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 text-[10px] text-[#525D76]">

          <span>
            CUBEX / INTERACTIVE SOLVER
          </span>

          <span>
            Powered by 3D Visualization & Algorithmic Solving
          </span>

        </footer>

      </main>
    </div>
  );
}