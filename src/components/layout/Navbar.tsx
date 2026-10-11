import { Link,NavLink } from "react-router-dom";

export default function Navbar() {
  const navItems = [
    { label: "Solver", path: "/workspace" },
    { label: "Visualizer", path: "/visualizer" },
    { label: "Algorithm", path: "/#algorithm" },
    { label: "How It Works", path: "/#workflow" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080A12]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-6 md:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center">
            <div className="h-5 w-5 rotate-45 border-2 border-[#8EA4FF] bg-[#8EA4FF]/20" />
          </div>

          <span className="text-[15px] font-bold tracking-[0.12em] text-white">
            CUBE<span className="text-[#8EA4FF]">X</span>
          </span>
        </Link>
        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className="text-[12px] font-medium text-[#9299AC] transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <Link
          to="/workspace"
          className="rounded-full bg-[#F5F6FF] px-6 py-3 text-[12px] font-semibold text-[#080A12] transition-all duration-300 hover:bg-[#DCE3FF]"
        >
          Start Solving <span className="ml-2">→</span>
        </Link>

      </nav>
    </header>
  );
}