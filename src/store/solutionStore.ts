import { create } from "zustand";
import type { CubeStickers } from "./cubeStore";
import type {
  AutomaticSolverResult,
} from "../engine/automaticSolver";

type SolutionState = {
  initialStickers: CubeStickers | null;

  result: AutomaticSolverResult | null;

  setSolution: (
    stickers: CubeStickers,
    result: AutomaticSolverResult
  ) => void;

  clearSolution: () => void;
};

export const useSolutionStore = create<SolutionState>(
  (set) => ({
    initialStickers: null,

    result: null,

    setSolution: (stickers, result) =>
      set({
        initialStickers: {
          U: [...stickers.U],
          R: [...stickers.R],
          F: [...stickers.F],
          D: [...stickers.D],
          L: [...stickers.L],
          B: [...stickers.B],
        },

        result,
      }),

    clearSolution: () =>
      set({
        initialStickers: null,
        result: null,
      }),
  })
);