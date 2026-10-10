export default function Solved() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080A12] text-white">
      <p className="mb-4 text-xs tracking-[0.3em] text-[#8EA4FF]">
        SEQUENCE COMPLETE
      </p>

      <h1 className="text-7xl font-medium tracking-tight md:text-9xl">
        SOLVED<span className="text-[#8EA4FF]">.</span>
      </h1>

      <p className="mt-6 text-gray-400">
        Your cube solving results will appear here.
      </p>
    </main>
  );
}