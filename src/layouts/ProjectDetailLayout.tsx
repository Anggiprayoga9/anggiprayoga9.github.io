import { motion } from "framer-motion";
import type { ProjectData } from "../utils/types";
import { ExternalLink, Github } from "lucide-react";
import { ProjectImageSlider } from "../components/PortofolioImageSlider";
import { useState } from "react";
import { Link } from "react-router-dom";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

interface ProjectDetailLayoutProps {
  projectData: ProjectData;
}

export const ProjectDetailLayout: React.FC<ProjectDetailLayoutProps> = ({
  projectData,
}) => {
  const {
    title,
    category,
    description,
    color,
    // liveUrl,
    githubUrl,
    screenshots,
    tags,
    highlights,
  } = projectData;

  const [email, setEmail] = useState("");

  const screenshotLimit = category === "UI/UX" ? screenshots.length : 2;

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
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen"
    >
      <div className="relative py-28 px-6 overflow-hidden min-h-screen bg-white">
        {/* Lighter grid for white background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_70%,transparent_110%)]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="relative max-w-7xl mx-auto z-10"
        >
          {/* === HEADER PROYEK === */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-10 max-w-4xl mx-auto"
          >
            <p className="text-sm font-bold uppercase tracking-wider text-aga-red">
              {category}
            </p>

            <div className="inline-block py-5">
              <motion.h1
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-3xl md:text-5xl font-extrabold mb-5 leading-[1.5]
              bg-gradient-to-r from-aga-red via-[#e34c4c] to-aga-gold
              bg-clip-text text-transparent
              animate-gradient whitespace-pre-line"
              >
                {title}
              </motion.h1>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent rounded-full"
              />
            </div>

            <p className="text-slate-600 text-lg leading-relaxed">
              {description}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                to="/coming-soon"
                state={{
                  title,
                  category,
                  color,
                }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-white hover:opacity-90 transition-all duration-300 shadow-lg font-bold bg-gradient-to-r from-aga-red to-aga-gold`}
              >
                <ExternalLink className="w-5 h-5" />
                <span>Live Demo (Soon)</span>
              </Link>

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors duration-300 font-medium"
                >
                  <Github className="w-5 h-5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* === TEKNOLOGI YANG DIGUNAKAN === */}
          <motion.div variants={itemVariants} className="mb-20 text-center">
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-[0.2em] text-slate-400 mb-10">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-8 py-4 bg-slate-900 rounded-full text-lg font-black text-white shadow-xl transition-all duration-500 hover:bg-aga-red hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-aga-red/30 uppercase tracking-widest cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* === SOROTAN UTAMA / METRIK === */}
          <div className="grid md:grid-cols-3 gap-1 mb-20 border border-slate-100 rounded-3xl overflow-hidden bg-slate-100">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-10 md:p-14 bg-white hover:bg-slate-900 group transition-all duration-500 flex flex-col justify-between min-h-[300px] cursor-default"
              >
                <div className="flex justify-between items-start mb-10">
                  <div className="w-14 h-14 bg-aga-red/5 group-hover:bg-white/10 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110">
                    <highlight.icon className="w-7 h-7 text-aga-red group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-5xl font-black text-slate-100 group-hover:text-white/50 transition-all duration-500">
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3 uppercase tracking-tighter group-hover:text-white transition-colors">
                    {highlight.title}
                  </h3>
                  <p className="text-slate-500 text-lg font-medium leading-relaxed group-hover:text-white/70 transition-colors">
                    {highlight.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* === GALERI GAMBAR PROYEK === */}
          <div className="mb-16">
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-extrabold text-slate-900 mb-12 text-center"
            >
              Tampilan Proyek
            </motion.h2>

            <div className="space-y-16">
              {screenshots.slice(0, screenshotLimit).map((screen, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex flex-col gap-10 p-8 rounded-3xl bg-slate-50/50 border border-slate-100 shadow-sm ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Deskripsi Screenshot */}
                  <div className="md:w-1/3 flex flex-col justify-center">
                    <span className="text-aga-red font-bold text-sm uppercase tracking-wider mb-2">
                      Tampilan {index + 1}
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-4">
                      {screen.alt}
                    </h3>
                    <p className="text-slate-600 text-justify leading-relaxed">
                      {screen.description}
                    </p>
                  </div>

                  {/* Gambar Screenshot */}
                  <div className="md:w-2/3 max-h-[600px] overflow-y-auto rounded-xl border border-white shadow-2xl transition-all duration-300 hover:shadow-aga-red/10">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div variants={itemVariants}>
            <ProjectImageSlider images={screenshots} />
          </motion.div>

          {/* === CTA Penutup === */}
          <motion.div
            variants={itemVariants}
            className="text-center p-12 bg-[#1a1a1a] border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden mt-20"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--aga-red)_0.5px,transparent_0.5px)] bg-[size:24px_24px]" />

            <div className="relative z-10">
              <p className="text-2xl font-bold text-white mb-8">
                Ingin proyek Anda selanjutnya terlihat seperti ini?
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder="Masukkan email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="
                    w-full px-6 py-4 rounded-xl
                    bg-white/5 border border-white/10
                    text-white placeholder-slate-500
                    focus:outline-none focus:ring-2 focus:ring-aga-red/50
                    transition-all
                  "
                />

                <button
                  onClick={handleSendEmail}
                  className={`
                    w-full sm:max-w-fit
                    px-8 py-4 text-lg rounded-xl text-white font-bold
                    transition-all duration-300
                    hover:scale-105 active:scale-95
                    bg-gradient-to-r from-aga-red to-aga-gold shadow-lg
                  `}
                >
                  Mulai Diskusi Proyek
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};
