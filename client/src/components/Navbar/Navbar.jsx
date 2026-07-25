import { NavLink } from "react-router-dom";
import {
  Home,
  BookOpen,
  Calculator,
  TrendingUp,
  Brain,
  Mail,
  ArrowRight,
} from "lucide-react";
import Logo from "./Logo";

function Navbar() {
  const links = [
    { name: "Home", path: "/", icon: Home },
    { name: "Learn", path: "/learn", icon: BookOpen },
    { name: "Calculator", path: "/calculator", icon: Calculator },
    { name: "Simulator", path: "/simulator", icon: TrendingUp },
    { name: "Quiz", path: "/quiz", icon: Brain },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <Logo />

          {/* Navigation */}

          <div className="hidden md:flex items-center gap-2">

            {links.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `group flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-green-500 text-black font-semibold shadow-lg shadow-green-500/20"
                        : "text-gray-300 hover:bg-slate-800 hover:text-green-400"
                    }`
                  }
                >
                  <Icon size={18} />

                  <span>{link.name}</span>
                </NavLink>
              );
            })}

          </div>

          {/* CTA Button */}

          <button className="hidden lg:flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-semibold px-5 py-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/30">

            Get Started

            <ArrowRight size={18} />

          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;