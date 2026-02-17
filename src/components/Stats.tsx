import { motion } from "motion/react";
import { useEffect, useState } from "react";

function AnimatedNumber({
  end,
  duration = 2,
}: {
  end: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}</span>;
}

export function Stats() {
  const stats = [
    { label: "Proyek Selesai", value: 30, suffix: "+" },
    { label: "Proyek Berjalan", value: 3, suffix: "+" },
    { label: "Klien Puas", value: 50, suffix: "+" },
    { label: "Tim Ahli", value: 10, suffix: "+" },
  ];

  return (
    <div className="relative py-10 bg-white border-y border-slate-50">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group text-center"
            >
              <div className="mb-4 text-slate-900 text-5xl md:text-6xl font-black tracking-tighter">
                <AnimatedNumber end={stat.value} />
                <span className="text-aga-red">{stat.suffix}</span>
              </div>
              <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                {stat.label}
              </div>

              {/* Subtle underline hover effect */}
              <div className="mt-4 mx-auto w-8 h-1 bg-slate-100 group-hover:bg-aga-gold transition-colors duration-300 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
