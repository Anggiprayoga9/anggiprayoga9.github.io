import { motion } from "motion/react";
import { Smartphone, Globe, Zap, Palette, Shield, Rocket } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "Pengembangan Website",
      description:
        "Website kustom yang dibangun dengan teknologi terkini untuk performa optimal dan pengalaman pengguna terbaik.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Smartphone,
      title: "Desain Mobile-First",
      description:
        "Desain responsif yang tampil menawan dan berfungsi sempurna di semua perangkat dan ukuran layar.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "Optimasi Performa",
      description:
        "Waktu muat super cepat dan interaksi yang halus untuk menjaga pengguna tetap nyaman dan terlibat.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Palette,
      title: "Desain UI/UX",
      description:
        "Antarmuka yang indah dan intuitif untuk meningkatkan kepuasan pengguna dan konversi bisnis Anda.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Shield,
      title: "Keamanan & Keandalan",
      description:
        "Sistem keamanan berstandar tinggi untuk melindungi data dan memastikan platform Anda selalu online.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Rocket,
      title: "SEO & Analitik",
      description:
        "Strategi berbasis data untuk meningkatkan visibilitas dan memantau performa secara real-time.",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <div id="services" className="relative py-32 px-6 bg-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-left mb-24"
        >
          <span className="inline-block mb-4 text-sm font-black uppercase tracking-[0.3em] text-aga-red">
            Solusi Bisnis
          </span>
          <h2 className="mb-8 text-5xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.95] uppercase">
            Run a better <br />
            <span className="bg-gradient-to-r from-aga-red to-aga-gold bg-clip-text text-transparent">
              Business with AGADEV
            </span>
          </h2>
          <p className="text-slate-500 text-lg md:text-2xl max-w-3xl leading-relaxed font-medium">
            Pendekatan AGADEV memberikan cakupan di seluruh fungsi bisnis inti
            dalam organisasi Anda. Kami memastikan departemen kritis yang
            mendukung perusahaan Anda berkembang.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-10 bg-white border-2 border-slate-100 rounded-[32px] hover:border-aga-red hover:shadow-2xl hover:shadow-aga-red/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Subtle background pattern on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-aga-red/[0.03] to-aga-gold/[0.03] opacity-0 group-hover:opacity-100 rounded-[32px] transition-opacity duration-500" />

              <div className="relative">
                <div
                  className={`inline-flex p-5 mb-8 bg-slate-50 group-hover:bg-white rounded-2xl group-hover:shadow-lg transition-all duration-500`}
                >
                  <service.icon className="w-10 h-10 text-aga-red" />
                </div>

                <h3 className="mb-4 text-2xl font-black tracking-tight text-slate-900 group-hover:text-aga-red transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-lg leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
