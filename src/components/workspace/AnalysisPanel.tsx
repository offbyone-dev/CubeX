import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCubeStore } from "../../store/cubeStore";
import { useSolutionStore } from "../../store/solutionStore";

import {
  validateCube,
  type CubeValidationResult,
} from "../../engine/cubeValidation";

import { solveCube } from "../../engine/automaticSolver";

type Check = {
  label: string;
  done: boolean;
};

const helpSteps = [
  {
    title: "Select a face",
    description:
      "Choose U, R, F, D, L or B from the configuration panel.",
  },
  {
    title: "Paint the stickers",
    description:
      "Select a color and click the corresponding stickers to match your physical cube.",
  },
  {
    title: "Complete all six faces",
    description:
      "Make sure every sticker matches your cube's actual configuration.",
  },
  {
    title: "Validate your cube",
    description:
      "Click Validate Cube to check whether your configuration is physically possible.",
  },
  {
    title: "Solve and follow",
    description:
      "Once validated, click Solve Cube and follow the animated 3D instructions.",
  },
];

export default function AnalysisPanel() {
  const navigate = useNavigate();

  const stickers = useCubeStore((state) => state.stickers);
  const isAnimating = useCubeStore((state) => state.isAnimating);
  const activeMove = useCubeStore((state) => state.activeMove);
  const moveQueue = useCubeStore((state) => state.moveQueue);

  const setSolution = useSolutionStore(
    (state) => state.setSolution
  );

  const [validatedStickers, setValidatedStickers] =
    useState<typeof stickers | null>(null);

  const [validationResult, setValidationResult] =
    useState<CubeValidationResult | null>(null);

  const [isSolving, setIsSolving] = useState(false);

  const [solverError, setSolverError] = useState<string | null>(
    null
  );
  const [showHelp, setShowHelp] = useState(false);

  const isBusy =
    isAnimating ||
    activeMove !== null ||
    moveQueue.length > 0;

  const currentSignature = useMemo(
    () => JSON.stringify(stickers),
    [stickers]
  );

  const validatedSignature = useMemo(
    () =>
      validatedStickers
        ? JSON.stringify(validatedStickers)
        : null,
    [validatedStickers]
  );

  const currentResult =
    !isBusy &&
    currentSignature === validatedSignature
      ? validationResult
      : null;

  const checks: Check[] = useMemo(() => {
    if (!currentResult) {
      return [
        { label: "54 stickers detected", done: false },
        { label: "6 colors detected", done: false },
        { label: "Center pieces valid", done: false },
        { label: "Edge pieces valid", done: false },
        { label: "Corner pieces valid", done: false },
      ];
    }

    const hasError = (...codes: string[]) =>
      currentResult.errors.some((error) =>
        codes.includes(error.code)
      );

    const completeStickers = !hasError("MISSING_STICKERS");

    const correctColors = !hasError("INVALID_COLOR_COUNT");

    const validCenters = !hasError("INVALID_CENTER");

    const validEdges =
      completeStickers &&
      correctColors &&
      validCenters &&
      !hasError(
        "INVALID_EDGE",
        "INVALID_ORIENTATION",
        "INVALID_PARITY"
      );

    const validCorners =
      completeStickers &&
      correctColors &&
      validCenters &&
      !hasError(
        "INVALID_CORNER",
        "INVALID_ORIENTATION",
        "INVALID_PARITY"
      );

    return [
      {
        label: "54 stickers detected",
        done: completeStickers,
      },
      {
        label: "6 colors detected",
        done: correctColors,
      },
      {
        label: "Center pieces valid",
        done: validCenters,
      },
      {
        label: "Edge pieces valid",
        done: validEdges,
      },
      {
        label: "Corner pieces valid",
        done: validCorners,
      },
    ];
  }, [currentResult]);

  // Validate current cube configuration
  function handleValidate() {
    if (isBusy || isSolving) return;

    const result = validateCube(stickers);

    setValidatedStickers(stickers);
    setValidationResult(result);
    setSolverError(null);
  }
  async function handleSolve() {
    if (isBusy || isSolving || !currentResult?.isValid) {
      return;
    }

    setIsSolving(true);
    setSolverError(null);

    const initialStickers = {
      U: [...stickers.U],
      R: [...stickers.R],
      F: [...stickers.F],
      D: [...stickers.D],
      L: [...stickers.L],
      B: [...stickers.B],
    };

    try {
      const result = await solveCube(initialStickers);

      const latestStickers = useCubeStore.getState().stickers;
      const latestState = useCubeStore.getState();

      const cubeChanged =
        JSON.stringify(latestStickers) !==
        JSON.stringify(initialStickers);

      const cubeMoving =
        latestState.isAnimating ||
        latestState.activeMove !== null ||
        latestState.moveQueue.length > 0;

      if (cubeChanged || cubeMoving) {
        throw new Error(
          "Cube configuration changed while solving. Please validate and try again."
        );
      }

      setSolution(initialStickers, result);

      navigate("/solve");
    } catch (error) {
      setSolverError(
        error instanceof Error
          ? error.message
          : "Unable to calculate a solution."
      );
    } finally {
      setIsSolving(false);
    }
  }

  const isValid = currentResult?.isValid === true;
  const isInvalid = currentResult?.isValid === false;

  const statusTitle = isValid
    ? "Cube Validated"
    : isInvalid
      ? "Validation Failed"
      : "Awaiting Validation";

  const statusDescription = isValid
    ? "Your cube configuration is valid and ready for solving."
    : isInvalid
      ? "We found issues with your cube configuration."
      : "Run validation to check your configuration.";

  return (
    <div className="flex flex-col border-b border-white/10 bg-[#0B0E16] px-6 py-7">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[9px] tracking-[0.18em] text-[#6F7892]">
            DIAGNOSTICS
          </span>

          <span className="text-[9px] text-[#6F7892]">
            02
          </span>
        </div>

        <h2 className="mt-3 text-[15px] font-semibold text-white">
          CUBE ANALYSIS
        </h2>
      </div>
      <div className="mt-7">
        {checks.map((check) => (
          <div
            key={check.label}
            className="flex items-center gap-3 border-b border-white/10 py-4"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                check.done
                  ? "border-[#32C48D] text-[#32C48D]"
                  : "border-[#41485A] text-[#41485A]"
              }`}
            >
              {check.done ? "✓" : ""}
            </span>

            <span
              className={`text-[11px] ${
                check.done
                  ? "text-[#D9E8E1]"
                  : "text-[#9299AC]"
              }`}
            >
              {check.label}
            </span>
          </div>
        ))}
      </div>
      <div className="pt-10 text-center">
        <div
          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full border bg-[#0D111D] ${
            isValid
              ? "border-[#32C48D]/60"
              : isInvalid
                ? "border-[#F87171]/60"
                : "border-[#34405C]"
          }`}
        >
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full border text-[18px] ${
              isValid
                ? "border-[#32C48D] text-[#32C48D]"
                : isInvalid
                  ? "border-[#F87171] text-[#F87171]"
                  : "border-[#34405C] text-[#9299AC]"
            }`}
          >
            {isValid ? "✓" : isInvalid ? "!" : "..."}
          </div>
        </div>

        <p className="mt-5 text-[9px] tracking-[0.18em] text-[#6F7892]">
          STATUS
        </p>

        <h3
          className={`mt-3 text-[15px] font-semibold ${
            isValid
              ? "text-[#32C48D]"
              : isInvalid
                ? "text-[#F87171]"
                : "text-white"
          }`}
        >
          {statusTitle}
        </h3>

        <p className="mt-2 text-[10px] leading-[1.7] text-[#6F7892]">
          {statusDescription}
        </p>
        <button
          type="button"
          onClick={handleValidate}
          disabled={isBusy || isSolving}
          className={`mt-7 w-full rounded-full px-5 py-4 text-[11px] font-semibold transition-all duration-200 ${
            isBusy || isSolving
              ? "cursor-not-allowed bg-[#F5F6FF]/40 text-[#080A12]"
              : "cursor-pointer bg-[#F5F6FF] text-[#080A12] hover:bg-[#32C48D]"
          }`}
        >
          {isBusy
            ? "Cube Moving..."
            : isSolving
              ? "Calculating..."
              : "Validate Cube →"}
        </button>
        {isValid && (
          <button
            type="button"
            onClick={handleSolve}
            disabled={isBusy || isSolving}
            className={`mt-3 w-full rounded-full px-5 py-4 text-[11px] font-semibold transition-all duration-200 ${
              isBusy || isSolving
                ? "cursor-not-allowed bg-[#8EA4FF]/30 text-white/50"
                : "bg-[#8EA4FF] text-[#080A12] hover:bg-[#B7C4FF]"
            }`}
          >
            {isSolving
              ? "Calculating Solution..."
              : "Solve Cube →"}
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowHelp((previous) => !previous)}
          aria-expanded={showHelp}
          className="mt-5 text-[11px] font-medium text-[#9299AC] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#A6B7FF] hover:decoration-[#A6B7FF]"
        >
          {showHelp ? "Hide help" : "Need help?"}
        </button>
      </div>
      {showHelp && (
        <div className="mt-6 max-h-[380px] overflow-y-auto rounded-2xl border border-[#8EA4FF]/20 bg-[#101525] p-5">

          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[12px] font-semibold text-white">
              How to use CubeX
            </h3>

            <button
              type="button"
              onClick={() => setShowHelp(false)}
              aria-label="Close help"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-[#9299AC] transition-colors hover:bg-white/5 hover:text-white"
            >
              ×
            </button>
          </div>

          <p className="mt-3 text-[11px] leading-[1.8] text-[#9299AC]">
            Follow these steps to solve your physical Rubik&apos;s Cube.
          </p>

          <ol className="mt-5 space-y-4">
            {helpSteps.map((step, index) => (
              <li
                key={step.title}
                className="flex items-start gap-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#8EA4FF]/20 bg-[#8EA4FF]/10 text-[10px] font-semibold text-[#A6B7FF]">
                  {index + 1}
                </span>

                <div>
                  <p className="text-[11px] font-medium text-[#F5F6FF]">
                    {step.title}
                  </p>

                  <p className="mt-1 text-[10px] leading-[1.7] text-[#9299AC]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => setShowHelp(false)}
            className="mt-6 w-full rounded-full border border-[#8EA4FF]/25 bg-[#8EA4FF]/10 px-4 py-3 text-[11px] font-medium text-[#B7C4FF] transition-colors hover:bg-[#8EA4FF]/20"
          >
            Got it
          </button>

        </div>
      )}
      {solverError && (
        <div className="mt-5 rounded-xl border border-[#F87171]/20 bg-[#F87171]/5 p-4">
          <p className="text-[10px] font-semibold text-[#F87171]">
            SOLVER ERROR
          </p>

          <p className="mt-2 text-[10px] leading-relaxed text-[#B6A0A6]">
            {solverError}
          </p>
        </div>
      )}
      {isInvalid && currentResult && (
        <div className="mt-7 rounded-xl border border-[#F87171]/20 bg-[#F87171]/5 p-4">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.12em] text-[#F87171]">
            ISSUES DETECTED
          </p>

          <div className="max-h-52 space-y-3 overflow-y-auto pr-1">
            {currentResult.errors.map((error, index) => (
              <div
                key={`${error.code}-${index}`}
                className="flex items-start gap-2"
              >
                <span className="mt-0.5 text-[11px] text-[#F87171]">
                  •
                </span>

                <p className="text-[10px] leading-[1.6] text-[#B6A0A6]">
                  {error.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}