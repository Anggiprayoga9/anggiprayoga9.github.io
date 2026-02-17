import { motion } from "framer-motion";
import { ArrowLeft, Rocket, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const location = useLocation();

  const { title = "Proyek", category = "Website" } = location.state || {};

  const handleSendEmail = () => {
    if (!email) {
      alert("Silakan masukkan email Anda terlebih dahulu.");
      return;
    }

    const to = "anggiprayoga86@gmail.com";
    const subject = encodeURIComponent(`Diskusi Proyek - ${title}`);
    const body = encodeURIComponent(
      `Halo,\n\nSaya tertarik dengan proyek seperti "${title}" (${category}).\n\nMari diskusikan proyek tersebut untuk perusahaan saya.\nJika bersedia mohon untuk membalas pesan kami ke alamat email berikut : ${email}\n\nTerima kasih.`,
    );

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative min-h-screen pt-32 flex items-center justify-center p-6 bg-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_70%,transparent_110%)]" />

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-aga-red/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-aga-gold/5 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl w-full text-center p-12 bg-white border border-slate-100 rounded-3xl shadow-2xl"
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="inline-flex p-5 mb-8 bg-gradient-to-br from-aga-red/10 to-aga-gold/10 rounded-2xl border border-aga-red/20"
        >
          <Rocket className="w-12 h-12 text-aga-red" />
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-aga-red to-aga-gold bg-clip-text text-transparent leading-tight py-2">
          Coming Soon
        </h1>

        <div className="mb-8">
          <p className="text-slate-500 font-medium mb-2">Project: {title}</p>
          <span className="px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-sm font-bold text-aga-red uppercase tracking-wider">
            {category}
          </span>
        </div>

        <p className="text-slate-600 mb-10 text-lg leading-relaxed">
          Terima kasih atas ketertarikan Anda. Kami sedang mempersiapkan demo
          interaktif yang luar biasa untuk proyek ini. Nantikan segera!
        </p>

        {/* Email Discussion Form */}
        <div className="mb-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <div className="relative w-full sm:w-80 group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-aga-red transition-colors" />
            <input
              type="email"
              placeholder="Masukkan email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-aga-red/20 focus:border-aga-red transition-all"
            />
          </div>
          <button
            onClick={handleSendEmail}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-aga-red to-aga-gold text-white font-bold rounded-xl shadow-lg hover:shadow-aga-red/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Mulai Diskusi
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 border-t border-slate-100">
          <Link
            to="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 font-bold hover:bg-white hover:shadow-md transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali ke Beranda
          </Link>

          <a
            href="https://instagram.com/anggiprayoga9"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 border border-aga-red/20 text-aga-red font-bold rounded-xl hover:bg-aga-red/5 transition-all text-center"
          >
            Instagram Me
          </a>
        </div>
      </motion.div>
    </div>
  );
}
