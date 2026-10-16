import { Link } from "react-router-dom";
import { Box } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080A12]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-6 md:px-12">
        <Link
          to="/"
          className="flex items-center gap-3"
        >
         <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8EA4FF]/25 bg-[#8EA4FF]/10">
       <Box
      size={22}
      strokeWidth={1.7}
      className="text-[#8EA4FF]"
       />
       </div>
          <span className="text-[15px] font-bold tracking-[0.12em] text-white">
            CUBE
            <span className="text-[#8EA4FF]">
              X
            </span>
          </span>
        </Link>
        <Link
          to="/workspace"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F5F6FF] px-5 py-3 text-[11px] font-semibold text-[#080A12] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DCE3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8EA4FF] sm:px-6 sm:text-[12px]"
        >
          Start Solving

          <span className="ml-2">
            →
          </span>
        </Link>

      </nav>

    </header>
  );
}