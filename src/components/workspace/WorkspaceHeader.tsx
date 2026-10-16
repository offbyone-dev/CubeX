import { Link } from "react-router-dom";
import { Box } from "lucide-react";

export default function WorkspaceHeader() {
  return (
    <header className="flex h-[64px] shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#080A12] px-4 sm:px-5 md:px-8">
      <Link
        to="/"
        className="flex shrink-0 items-center gap-3"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EA4FF]/25 bg-[#8EA4FF]/10">
          <Box
            size={22}
            strokeWidth={1.7}
            className="text-[#8EA4FF]"
            aria-hidden="true"
          />
        </span>

        <span className="text-[14px] font-bold tracking-[0.12em] text-white">
          CUBE<span className="text-[#8EA4FF]">X</span>
        </span>
      </Link>
      <div className="hidden items-center gap-4 md:flex lg:gap-5">

        <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.15em] text-[#9299AC]">
          01 SETUP
        </span>
        <span className="h-px w-8 bg-white/15 lg:w-12" />
        <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.15em] text-[#9299AC]">
          02 VALIDATE
        </span>
        <span className="h-px w-8 bg-white/15 lg:w-12" />
        <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.15em] text-[#9299AC]">
          03 SOLVE
        </span>

      </div>
      <Link
        to="/"
        className="shrink-0 whitespace-nowrap text-[11px] text-[#9299AC] transition-colors duration-200 hover:text-white"
      >
        Exit workspace <span aria-hidden="true">↗</span>
      </Link>

    </header>
  );
}