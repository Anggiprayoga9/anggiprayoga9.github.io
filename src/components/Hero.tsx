import { motion } from "motion/react";
import { Code2, ArrowRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function Hero() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);

      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });

          navigate(location.pathname, { replace: true });
        }, 100);
      }
    }
  }, [location, navigate]);

  return (
    <div
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

      {/* Glowing orbs */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 bg-aga-red/5 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-aga-gold/5 rounded-full blur-[120px]"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main Content */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-6 py-2 mb-10 bg-white border border-slate-100 rounded-full shadow-sm"
        >
          <div className="w-2 h-2 rounded-full bg-aga-red animate-pulse" />
          <span className="text-slate-900 font-bold tracking-tight text-sm uppercase">
            AGA Digital Creative Hub
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter text-slate-900"
        >
          Build the{" "}
          <span className="bg-gradient-to-r from-aga-red to-aga-gold bg-clip-text text-transparent">
            Digital Future
          </span>{" "}
          <br className="hidden md:block" /> with Confidence.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-14 text-slate-500 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-medium"
        >
          Kami mentransformasi ide kompleks menjadi pengalaman digital yang
          memukau. Desain minimalis, teknologi mutakhir, dan solusi yang
          berorientasi pada hasil.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Link
            to="/about"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group px-10 py-5 bg-slate-900 rounded-2xl transition-all hover:scale-105 active:scale-95 text-white font-bold text-lg shadow-xl"
          >
            <span className="flex items-center gap-3">
              Tentang Saya
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <button
            onClick={() => {
              const el = document.getElementById("portofolio");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="px-10 py-5 bg-white border border-slate-200 rounded-2xl hover:border-aga-red/30 hover:bg-slate-50 transition-all font-bold text-lg text-slate-800 flex items-center gap-3 shadow-sm"
          >
            <Code2 className="w-6 h-6 text-aga-red" />
            Lihat Portofolio
          </button>
        </motion.div>

        {/* Decorative elements */}
        <div className="mt-14 flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-black text-2xl text-slate-300">
            MODERN
          </div>
          <div className="flex items-center gap-2 font-black text-2xl text-slate-300">
            SCALABLE
          </div>
          <div className="flex items-center gap-2 font-black text-2xl text-slate-300">
            INNOVATIVE
          </div>
        </div>
      </div>
    </div>
  );
}
