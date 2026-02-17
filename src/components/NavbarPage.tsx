import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Home } from "lucide-react";
import imageLogo from "../assets/images/aga.png";

export function NavbarPage() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo - Left aligned */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-1 transition-transform group-hover:scale-110">
            <img
              src={imageLogo}
              className="w-10 h-10 rounded-lg filter grayscale"
              alt="Logo"
            />
          </div>
          <span className="font-black text-2xl tracking-tighter text-black uppercase">
            AGADEV
          </span>
        </Link>

        {/* Menu - Right aligned */}
        <div className="flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-black transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
