import { useState, useRef } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router-dom";
import { portfolioData } from "../data/PortofolioData";

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth, scrollWidth } = scrollRef.current;
    const totalItems = portfolioData.length;

    // Safety for edge cases
    if (scrollWidth <= offsetWidth) return;

    const scrollPercentage = scrollLeft / (scrollWidth - offsetWidth);
    const index = Math.round(scrollPercentage * (totalItems - 1));

    if (index !== activeIndex && index >= 0 && index < totalItems) {
      setActiveIndex(index);
    }
  };

  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
    scrollRef.current.style.cursor = "grabbing";
    scrollRef.current.style.scrollSnapType = "none"; // Disable snapping while dragging
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Scroll speed
    scrollRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const stopDragging = () => {
    isDragging.current = false;
    if (!scrollRef.current) return;
    scrollRef.current.style.cursor = "grab";
    scrollRef.current.style.scrollSnapType = "x mandatory"; // Re-enable snapping
  };

  const scrollTo = (index: number) => {
    if (!scrollRef.current) return;
    const { offsetWidth, scrollWidth } = scrollRef.current;
    if (scrollWidth <= offsetWidth) return;

    const totalItems = portfolioData.length;
    const targetScroll =
      (index / (totalItems - 1)) * (scrollWidth - offsetWidth);

    scrollRef.current.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <div id="portofolio" className="relative py-32 bg-white overflow-hidden">
      {/* Header Container - Standard Width */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mb-6 text-4xl md:text-7xl font-black tracking-tighter text-slate-900 leading-[1] uppercase max-w-4xl">
            Explore our <br />
            Use Case Library.
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
            Deploy solusi digital dengan cepat dengan perpustakaan studi kasus
            kami. Tidak perlu lagi khawatir tentang di mana atau bagaimana
            memulai.
          </p>
        </motion.div>
      </div>

      {/* Full-Width Scroll Container */}
      <div className="relative group/container w-full">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="flex overflow-x-auto pb-12 gap-8 no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing w-full"
        >
          {/* Alignment Spacer for the first card to match container's left edge */}
          <div className="flex-shrink-0 w-6 md:w-[calc((100vw-1280px)/2+24px)]" />

          {portfolioData.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex-shrink-0 w-[85vw] md:w-[850px] h-[400px] md:h-[500px] bg-white border border-slate-100 rounded-[40px] md:rounded-[60px] overflow-hidden snap-center flex flex-col md:flex-row shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-700 group select-none"
            >
              {/* Content Side */}
              <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-evenly bg-aga-red/[0.03] group-hover:bg-aga-red/[0.06] transition-colors duration-500">
                <div className="space-y-4 md:space-y-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-aga-red animate-pulse" />
                    <span className="text-xs md:text-sm font-black uppercase tracking-[0.25em] text-aga-red">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900 leading-[1.1] uppercase line-clamp-3">
                    {project.title}
                  </h3>
                </div>

                <div className="space-y-5 md:space-y-10">
                  <p className="text-slate-500 text-base md:text-xl font-medium leading-relaxed max-w-md line-clamp-4 overflow-hidden">
                    {project.description}
                  </p>

                  <Link
                    to={`/portofolio/${project.slug}`}
                    className="inline-flex items-center justify-center px-8 md:px-12 py-4 md:py-6 bg-slate-900 text-white rounded-full font-black uppercase tracking-widest text-xs md:text-base hover:bg-aga-red transition-all duration-300 shadow-xl hover:shadow-aga-red/20 active:scale-95"
                  >
                    More details
                  </Link>
                </div>
              </div>

              {/* Image Side */}
              <div className="w-full md:w-1/2 h-64 md:h-full bg-slate-50 relative overflow-hidden pointer-events-none">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-aga-red/5" />
              </div>
            </motion.div>
          ))}

          {/* End Spacer */}
          <div className="flex-shrink-0 w-6 md:w-[calc((100vw-1280px)/2+24px)]" />
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {portfolioData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`transition-all duration-500 rounded-full h-2 ${
                idx === activeIndex
                  ? "w-12 bg-aga-red shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                  : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />
    </div>
  );
}
