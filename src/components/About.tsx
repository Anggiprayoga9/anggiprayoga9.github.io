import { AnimatePresence, motion } from "motion/react";
import {
  Sparkles,
  Code2,
  ArrowRight,
  Home,
  Download,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import AboutImage from "../assets/images/aga.png";
import AboutMe from "../assets/images/anggiprayoga.jpg";
import { useState } from "react";

export function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-white py-20">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_70%,transparent_110%)]" />

      {/* Glows */}
      <motion.div
        className="absolute top-32 left-20 w-96 h-96 bg-aga-red/5 rounded-full blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-20 w-96 h-96 bg-aga-gold/5 rounded-full blur-[120px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-15">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT — TEXT */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-aga-red/5 border border-aga-red/10 rounded-full"
            >
              <Sparkles className="w-4 h-4 text-aga-red" />
              <span className="text-aga-red font-medium">About Me</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-aga-red via-[#e34c4c] to-aga-gold"
            >
              Crafting Digital Experiences
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-slate-600 max-w-xl mb-10 text-justify"
            >
              AGADEV adalah digital studio yang berfokus pada pembuatan website
              modern, scalable, dan high-performance. Kami menggabungkan design
              aesthetic, clean code, dan teknologi terbaru untuk menghasilkan
              produk digital yang berdampak nyata.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/"
                className="group px-6 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2 text-slate-700 font-medium"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </Link>

              <a
                href="https://www.instagram.com/anggiprayoga9"
                target="_blank"
                className="group px-6 py-3 bg-gradient-to-r from-aga-red to-aga-gold rounded-lg hover:shadow-[0_0_30px_rgba(255,95,95,0.3)] transition-all flex items-center gap-2 text-white font-medium"
              >
                Contact Me
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-aga-red/10 to-aga-gold/10 blur-2xl rounded-2xl" />

            <img
              src={AboutImage}
              alt="AGADEv Team"
              className="relative rounded-2xl shadow-2xl object-cover w-full max-w-4/4 mx-auto border-4 border-white"
            />
          </motion.div>
        </div>

        {/* BIOGRAPHY */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-32 max-w-5xl mx-auto"
        >
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* LEFT — PROFILE INFO */}
            <div className="md:col-span-1 text-center md:text-left">
              <img
                src={AboutMe}
                alt="Anggi Prayoga"
                className="w-full h-auto mx-auto md:mx-0 rounded-2xl object-cover border-2 border-slate-100 shadow-lg mb-4"
              />

              <h3 className="text-xl font-bold text-slate-900">
                Anggi Prayoga
              </h3>

              <p className="text-sm text-aga-red font-semibold mt-1">
                Frontend Developer
              </p>

              <p className="text-sm text-slate-500 mt-4 leading-relaxed">
                Based in Indonesia 🇮🇩 <br />
                Freelance & Remote Ready
              </p>

              <a
                href="/cv/CV_Anggi_Prayoga.pdf"
                download
                className="group px-6 py-3 mt-3 bg-white border border-slate-100 rounded-lg
             hover:bg-slate-50 hover:shadow-sm
             transition-all flex items-center gap-2 text-slate-700 font-medium"
              >
                <Download className="w-4 h-4 text-aga-red" />
                Download CV
              </a>

              {/* SKILLS TAGS */}
              <div className="flex flex-wrap gap-2 py-5">
                {[
                  "React",
                  "Next.js",
                  "Tailwind CSS",
                  "Laravel",
                  "Flutter",
                  "REST API",
                  "UI/UX",
                  "Skill Forklift",
                  "Skill Towing",
                  "Microsoft Office",
                  "Canva",
                  "Figma",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs rounded-full bg-slate-50 border border-slate-100 text-slate-600 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT — BIO TEXT */}
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold leading-[1.5] mb-4 bg-clip-text text-transparent bg-gradient-to-r from-aga-red to-aga-gold">
                Biografi
              </h2>

              <p className="text-slate-600 leading-relaxed mb-4 text-justify">
                Perkenalkan saya Anggi Prayoga lahir di Tasikmalaya tahun 1997
                dan saat ini saya adalah seorang Freelancer Frontend Developer
                dengan fokus pada pengembangan website modern yang cepat,
                scalable, dan maintainable. Berpengalaman menggunakan React,
                Tailwind, Laravel, dan Flutter untuk membangun produk digital
                end-to-end.
              </p>

              <p className="text-slate-600 leading-relaxed mb-6 text-justify">
                Sebelum saya menjadi seorang Freelancer Frontend Developer saya
                pernah bekerja di PT. Toyota Motor Manufacturing Indonesia Plant
                1 KIIC sebagai Operator Warehouse dari tahun 2016-2018. Kemudian
                lanjut bekerja di PT. TD Automotive Compressor Indonesia sebagai
                Operator Produksi di bagian Assembly dari tahun 2018-2020.
                Bertepatan dengan hadirnya covid-19 di Indonesia dan kontrak
                kerja saya berakhir, saya memutuskan untuk melanjutkan jenjang
                pendidikan saya di Politeknik LP3I pada program studi D3
                Manajemen Informatika. Disamping itu saya juga bekerja paruh
                waktu sebagai Crew Event Wedding di Wedding Organizer dari tahun
                2021-2022.
              </p>
              <AnimatePresence initial={false}>
                {showMore && (
                  <motion.div
                    key="more"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-600 leading-relaxed mb-6 text-justify">
                      Setelah lulus D3 pada akhir tahun 2023 kemudian saya
                      melanjutkan ke jenjang S1 di Universitas Siber Asia pada
                      program studi Informatika di tahun 2024 dan lulus pada
                      Agustus 2025. Bersamaan dengan perkuliahan di tahun 2024,
                      saya juga bekerja sebagai Freelancer Frontend Developer di
                      CV. Elogi Global Internation sampai tahun 2025. Saya sudah
                      cukup terbiasa berinteraksi antar divisi dan lintas fungsi
                      di setiap perusahaan dimana saya pernah bekerja, tujuannya
                      untuk menghasilkan dan mencapai target yang di perlukan di
                      perusahaan tersebut. Terbiasa bekerja secara tim maupun
                      individu, cepat beradaptasi dan terbiasa mengharuskan
                      seseorang berada dalam situasi yang menuntut untuk
                      berpikir kritis.
                    </p>

                    <p className="text-slate-600 leading-relaxed mb-6 text-justify">
                      Selain pada pengalaman kerja diatas, saya juga memiliki
                      pengalaman berorganisasi semasa sekolah sebagai pengurus
                      OSIS di Sekolah Menengah Pertama divisi PMR (Palang Merah
                      Remaja) dan sekarang masih aktif menjadi pengurus Karang
                      Taruna di tingkat Kepunduhan dan Desa di kampung saya.
                    </p>

                    <p className="text-slate-600 leading-relaxed mb-6 text-justify">
                      Untuk mengisi waktu luang saya atau hobi yang saya lakukan
                      umumnya berakitan dengan olahraga seperti Sepakbola atau
                      Futsal, Voli ataupun mendaki gunung. Selain itu saya
                      senang bermain game dna juga memotret menggunakan kamera
                      ataupun ponsel, mungkin jika ingin melihat hasilnya bisa
                      anda cari di instagram dengan username @anggiprayoga9.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* BUTTON */}
              <button
                onClick={() => setShowMore((prev) => !prev)}
                className="flex items-center gap-2 text-aga-red hover:text-aga-red/80
      transition-colors font-semibold"
              >
                {showMore ? "Tutup" : "Lihat selengkapnya"}
                {showMore ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </motion.section>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          {[
            {
              title: "Modern Stack",
              desc: "React, Next.js, Tailwind, Laravel, Flutter",
            },
            {
              title: "Design Driven",
              desc: "UI/UX yang fokus pada experience dan conversion",
            },
            {
              title: "Performance",
              desc: "Optimized, fast loading, SEO ready",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="p-6 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-md transition-all"
            >
              <Code2 className="w-8 h-8 text-aga-red mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* EXPERIENCE */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 max-w-5xl mx-auto"
        >
          <h2
            className="text-2xl md:text-3xl font-extrabold mb-10 text-left
    bg-clip-text text-transparent bg-gradient-to-r from-aga-red to-aga-gold"
          >
            Work Experience
          </h2>

          <div className="relative border-l-2 border-slate-100 pl-8 space-y-10">
            {[
              {
                role: "Frontend Developer (Freelance)",
                company: "AGADEV Studio",
                time: "2024 - Present",
                desc: "Membangun website company profile, dashboard admin, dan aplikasi web menggunakan React, Tailwind, Laravel, dan REST API.",
              },
              {
                role: "Crew Wedding Organizer",
                company: "Kawanina Project",
                time: "2021 - 2022",
                desc: "Meeting vendor, melakukan perencanaan pernikahan customer, konsultasi dengan customer, konsultasi dengan pihak lain, mempersiapkan acara pernikahan, membantu mengarahkan customer atau orang-orang ketika pernikahan berlangsung, dan lain-lain.",
              },
              {
                role: "Operator Produksi (Assembly)",
                company: "PT. TD Automotive Compressor Indonesia",
                time: "2018 - 2020",
                desc: "Menggabungkan berbagai komponen, suku cadang, atau barang setengah jadi sesuai dengan urutan, instruksi, atau gambar teknik (blueprint/skematik) yang disediakan. Memastikan setiap langkah perakitan dilakukan sesuai dengan Standar Operasional Prosedur (SOP) untuk menjamin konsistensi dan kualitas produk, dan lain-lain.",
              },
              {
                role: "Opeartor Warehouse",
                company:
                  "PT. Toyota Motor Manufacturing Indonesia Plant 1 KIIC",
                time: "2016 - 2018",
                desc: "Support operasional produksi, mengirim barang ke area produksi dengan forklift atau towing, loading & unloading material dari vendor, pengolahan data dan sistem administrasi, inventory controll, dan lain-lain.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {/* Dot */}
                <span
                  className="absolute -left-[41px] top-1/2 -translate-y-1/2
                  w-4 h-4 rounded-full border-4 border-white
                  bg-gradient-to-r from-aga-red to-aga-gold shadow-md"
                />

                <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.role}
                  </h3>
                  <p className="text-sm text-aga-red font-semibold mb-2">
                    {item.company} • {item.time}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed text-justify">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
