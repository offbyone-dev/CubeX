import {
  useCubeStore,
  COLOR_HEX,
  type Face,
  type StickerColor,
} from "../../store/cubeStore";


const faces: Face[] = ["U", "R", "F", "D", "L", "B"];

const palette: Exclude<StickerColor, null>[] = [
  "white",
  "yellow",
  "red",
  "orange",
  "blue",
  "green",
];


export default function ConfigurationPanel() {
  // Selected face
  const selectedFace = useCubeStore(
    (state) => state.selectedFace
  );

  const selectedColor = useCubeStore(
    (state) => state.selectedColor
  );
  const stickers = useCubeStore(
    (state) => state.stickers
  );

  const setSelectedFace = useCubeStore(
    (state) => state.setSelectedFace
  );

  const setSelectedColor = useCubeStore(
    (state) => state.setSelectedColor
  );

  const paintSticker = useCubeStore(
    (state) => state.paintSticker
  );

  const clearFace = useCubeStore(
    (state) => state.clearFace
  );

  const resetCube = useCubeStore(
    (state) => state.resetCube
  );


  const isAnimating = useCubeStore(
    (state) => state.isAnimating
  );

  const moveQueue = useCubeStore(
    (state) => state.moveQueue
  );

  const activeMove = useCubeStore(
    (state) => state.activeMove
  );

  const editingLocked =
    isAnimating ||
    activeMove !== null ||
    moveQueue.length > 0;

  return (
    <aside className="flex h-full flex-col border-r border-white/10 bg-[#0B0E16] px-5 py-7">


      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center justify-between">
          <span className="text-[9px] tracking-[0.18em] text-[#6F7892]">
            CONFIGURATION
          </span>

          <span className="text-[9px] text-[#6F7892]">
            01
          </span>
        </div>

        <h2 className="mt-3 text-[15px] font-semibold tracking-[-0.02em] text-white">
          BUILD YOUR CUBE
        </h2>

        <div className="mt-7 grid grid-cols-6 gap-1">
          {faces.map((face) => (
            <button
              key={face}
              type="button"
              onClick={() => setSelectedFace(face)}
              className={`h-9 rounded-[4px] text-[10px] transition ${
                selectedFace === face
                  ? "border border-[#8EA4FF]/30 bg-[#8EA4FF]/15 text-[#B7C4FF]"
                  : "text-[#9299AC] hover:bg-white/5"
              }`}
            >
              {face}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-white/10 py-7">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white">
            {selectedFace} Face
          </span>

          <span className="text-[9px] text-[#6F7892]">
            Select a sticker to paint
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-[5px] rounded-lg bg-[#070910] p-2">
          {stickers[selectedFace].map((color, index) => {
            const isCenter = index === 4;

            const isDisabled =
              isCenter || editingLocked;

            return (
              <button
                key={`${selectedFace}-${index}`}
                type="button"
                onClick={() =>
                  paintSticker(selectedFace, index)
                }
                disabled={isDisabled}
                aria-label={`${selectedFace} face sticker ${
                  index + 1
                }`}
                title={
                  isCenter
                    ? "Center sticker cannot be changed"
                    : editingLocked
                    ? "Wait for the rotation to finish"
                    : "Click to paint sticker"
                }
                className={`aspect-square rounded-[5px] border border-black/20 shadow-sm transition ${
                  isDisabled
                    ? "cursor-not-allowed"
                    : "cursor-pointer hover:brightness-110"
                }`}
                style={{
                  backgroundColor: color
                    ? COLOR_HEX[color]
                    : "#252A36",
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="border-b border-white/10 py-7">
        <p className="text-[9px] tracking-[0.18em] text-[#6F7892]">
          STICKER COLOR
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {palette.map((color) => (
            <button
              key={color}
              type="button"
              title={color}
              aria-label={`Select ${color}`}
              onClick={() =>
                setSelectedColor(color)
              }
              className={`h-6 w-6 rounded-full border-[3px] border-[#0B0E16] transition ${
                selectedColor === color
                  ? "ring-2 ring-[#8EA4FF]"
                  : "hover:scale-110"
              }`}
              style={{
                backgroundColor: COLOR_HEX[color],
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-[11px]">

        <button
          type="button"
          onClick={() =>
            resetCube("scrambled")
          }
          disabled={editingLocked}
          title={
            editingLocked
              ? "Wait for the rotation to finish"
              : "Reset cube"
          }
          className={`text-[#9299AC] transition ${
            editingLocked
              ? "cursor-not-allowed opacity-40"
              : "hover:text-white"
          }`}
        >
          Reset
        </button>

        <button
          type="button"
          onClick={() =>
            clearFace(selectedFace)
          }
          disabled={editingLocked}
          title={
            editingLocked
              ? "Wait for the rotation to finish"
              : "Clear selected face"
          }
          className={`text-[#9299AC] transition ${
            editingLocked
              ? "cursor-not-allowed opacity-40"
              : "hover:text-white"
          }`}
        >
          Clear face
        </button>
      </div>
    </aside>
  );
}