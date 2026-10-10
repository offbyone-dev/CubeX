export default function Home() {
  return (
    <main className="min-h-screen bg-[#080A12] px-8 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs tracking-[0.3em] text-[#8EA4FF]">
          INTERACTIVE CUBE SOLVER
        </p>

        <h1 className="max-w-3xl text-5xl font-medium tracking-tight md:text-7xl">
          Recreate your cube.
          <br />
          Let the algorithm{" "}
          <span className="text-[#8EA4FF]">solve it.</span>
        </h1>

        <p className="mt-8 max-w-lg text-sm leading-7 text-gray-400">
          Build your cube state,validate the configuration
          and watch an algorithm solve it move by move in an
          interactive 3D environment.
        </p>
      </div>
    </main>
  );
}