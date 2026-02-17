import { motion } from "motion/react";
import { Layers, Code, Users, TrendingUp } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Layers,
      title: "Teknologi Modern",
      description:
        "Kami menggunakan framework dan teknologi terbaru seperti React, Next.js, serta tools modern untuk membangun website yang siap digunakan dalam jangka panjang.",
      hoverColor: "hover:bg-aga-red",
    },
    {
      icon: Code,
      title: "Kode Bersih & Terstruktur",
      description:
        "Developer kami menulis kode yang mudah dirawat, scalable, dan mengikuti standar serta best practice industri.",
      hoverColor: "hover:bg-[#1a1a1a]",
    },
    {
      icon: Users,
      title: "Proses Kolaboratif",
      description:
        "Bekerja sama secara aktif dengan klien selama proses pengembangan melalui update rutin, sesi feedback, dan komunikasi yang transparan.",
      hoverColor: "hover:bg-aga-gold",
    },
    {
      icon: TrendingUp,
      title: "Berorientasi Pertumbuhan",
      description:
        "Setiap website yang kami bangun dirancang untuk mendukung pertumbuhan bisnis, dengan fokus pada konversi dan pengalaman pengguna.",
      hoverColor: "hover:bg-[#1a1a1a]",
    },
  ];

  return (
    <div id="features" className="relative py-14 bg-white overflow-hidden">
      {/* Header Section - Kept within container for alignment */}
      {/* <div className="max-w-7xl mx-auto px-6 mb-24 ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <span className="inline-block mb-4 text-sm font-black uppercase tracking-[0.3em] text-aga-red">
            Kelebihan Kami
          </span>
          <h2 className="mb-8 text-5xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.95] uppercase">
            Why Choose <br />
            <span className="bg-gradient-to-r from-aga-red to-aga-gold bg-clip-text text-transparent">
              Agadev Experience
            </span>
          </h2>
          <p className="text-slate-500 text-lg md:text-2xl max-w-3xl leading-relaxed font-medium">
            Kami menggabungkan keahlian teknis dan kreativitas untuk
            menghadirkan solusi digital berkualitas yang melampaui ekspektasi.
          </p>
        </motion.div>
      </div> */}

      {/* Flush Grid Content - Edge to Edge */}
      <div className="w-full border-t border-slate-100">
        <div className="grid md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative p-10 md:p-16 border-b border-slate-100 md:even:border-l flex flex-col justify-evenly min-h-[300px] md:min-h-[390px] transition-all duration-500 cursor-pointer ${feature.hoverColor}`}
            >
              {/* Header inside item */}
              <div className="flex justify-between items-start gap-8">
                <h3 className="text-3xl md:text-5xl font-black uppercase leading-[0.9] tracking-tighter text-slate-900 group-hover:text-white transition-colors duration-300">
                  {feature.title.split(" ").map((word, i) => (
                    <span key={i} className="block">
                      {word}
                    </span>
                  ))}
                </h3>

                <div className="flex-shrink-0 p-4 md:p-6 border border-slate-200 rounded-2xl md:rounded-[2rem] group-hover:border-white/30 transition-all duration-300">
                  <feature.icon className="w-6 h-6 md:w-10 md:h-10 text-aga-red group-hover:text-white transition-colors duration-300" />
                </div>
              </div>

              {/* Footer inside item */}
              <div className="mt-8 md:mt-12">
                <p className="text-slate-500 group-hover:text-white/80 text-base md:text-lg font-medium leading-relaxed max-w-lg transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
