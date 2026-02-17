import { motion } from "motion/react";

export function TechStack() {
  const techs = [
    { name: "HTML5", icon: "fa-brands fa-html5" },
    { name: "CSS3", icon: "fa-brands fa-css3-alt" },
    { name: "React", icon: "fa-brands fa-react" },
    { name: "Laravel", icon: "fa-brands fa-laravel" },
    { name: "Flutter", icon: "fa-brands fa-flutter" },
    { name: "Figma", icon: "fa-brands fa-figma" },
  ];

  // Double the array for seamless loop
  const duplicatedTechs = [...techs, ...techs, ...techs, ...techs];

  return (
    <div className="py-12 px-6 bg-white overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        <div className="relative flex overflow-hidden group">
          {/* Masking for soft edges */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-16 md:gap-24 items-center whitespace-nowrap px-10"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {duplicatedTechs.map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-3 w-24 md:w-32 group/icon"
              >
                <i
                  className={`${tech.icon} text-4xl md:text-5xl text-slate-300 group-hover/icon:text-slate-900 transition-all duration-300`}
                />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover/icon:text-slate-900 transition-all duration-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
