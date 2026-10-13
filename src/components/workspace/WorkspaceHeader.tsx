import { Link } from "react-router-dom";

export default function WorkspaceHeader() {
  return (
    <header className="flex h-[64px] items-center justify-between border-b border-white/10 bg-[#080A12] px-5 md:px-8">
      <Link to="/" className="flex items-center gap-3">
        <span className="flex h-7 w-7 rotate-45 items-center justify-center border border-[#8EA4FF]">
          <span className="h-2 w-2 border border-[#8EA4FF]" />
        </span>

        <span className="text-[14px] font-bold tracking-[0.16em] text-white">
          CUBEX
        </span>
      </Link>
      <div className="hidden items-center gap-5 md:flex">
        <span className="text-[10px] font-semibold tracking-[0.15em] text-white">
          01 SETUP
        </span>

        <span className="h-px w-12 bg-white/20" />

        <span className="text-[10px] tracking-[0.15em] text-[#6F7892]">
          02 VALIDATE
        </span>

        <span className="h-px w-12 bg-white/20" />

        <span className="text-[10px] tracking-[0.15em] text-[#6F7892]">
          03 SOLVE
        </span>
      </div>
      <Link
        to="/"
        className="text-[11px] text-[#9299AC] transition hover:text-white"
      >
        Exit workspace ↗
      </Link>
    </header>
  );
}