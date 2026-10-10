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
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-white"
        >
          CUBE<span className="text-[#8EA4FF]">X</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className="text-xs text-gray-400 transition hover:text-white"
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <Link
          to="/workspace"
          className="rounded-full bg-[#F5F6FF] px-5 py-2.5 text-xs font-medium text-[#080A12] transition hover:bg-[#DCE3FF]"
        >
          Start Solving →
        </Link>
      </nav>
    </header>
  );
}