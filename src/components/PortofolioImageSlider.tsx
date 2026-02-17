import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface SliderImage {
  src: string;
  alt: string;
}

interface ProjectImageSliderProps {
  images: SliderImage[];
}

export const ProjectImageSlider: React.FC<ProjectImageSliderProps> = ({
  images,
}) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full max-w-3xl mx-auto mb-20">
      <h2 className="text-3xl font-bold text-white text-center mb-8">
        Preview Tampilan Lengkap
      </h2>

      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 shadow-2xl">
        <div className="max-h-[400px] overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index].src}
              alt={images[index].alt}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full h-auto object-cover "
            />
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 transition"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 transition"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full transition ${
              i === index ? "bg-cyan-400 w-6" : "bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
