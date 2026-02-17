import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";

export function CTA() {
  return (
    <div id="contact" className="relative py-24 px-6 overflow-hidden bg-white">
      {/* Animated background */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-aga-red/5 rounded-full blur-[120px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-aga-gold/5 rounded-full blur-[120px]"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative p-12 bg-[#1a1a1a] border border-white/10 rounded-2xl backdrop-blur-sm overflow-hidden shadow-2xl"
        >
          {/* Corner accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-aga-red/20 to-transparent rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-aga-gold/20 to-transparent rounded-tr-full" />

          <div className="relative text-center">
            <h2 className="mb-6 text-4xl md:text-6xl font-black tracking-tighter text-white leading-tight">
              Ready to{" "}
              <span className="bg-gradient-to-r from-aga-red to-aga-gold bg-clip-text text-transparent">
                Start Your Project?
              </span>
            </h2>
            <p className="mb-10 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Let's bring your vision to life. Get in touch with us today and
              discover how we can transform your digital presence.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button className="group relative px-10 py-5 bg-gradient-to-r from-aga-red to-aga-gold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,95,95,0.3)] text-white font-bold text-lg">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Mail className="w-6 h-6" />
                  Mulai Diskusi
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <button className="px-10 py-5 bg-white/10 border border-white/20 rounded-2xl hover:bg-white/20 transition-all text-white font-bold text-lg backdrop-blur-md">
                Jadwalkan Panggilan
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <p className="text-slate-500 text-sm mb-2">
                Or you can contact me on
              </p>

              <a
                href="https://instagram.com/anggiprayoga9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full md:w-1/3 justify-center items-center gap-2 mt-3 px-4 py-2 rounded-lg border border-aga-red/30 hover:bg-aga-red/10 transition-all text-white font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-instagram text-aga-red"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>

                <span>Instagram</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
