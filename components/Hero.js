'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="pt-28 pb-20">
      <div className="section-max px-6 text-center">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#1f2937]/50 text-sm text-neutral-200">Once UI | Featured work</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white drop-shadow-lg">
            Building bridges between <br /> design and code
          </h1>

          <p className="mt-6 text-lg text-neutral-300 max-w-2xl mx-auto">
            I’m Savith, a graphic designer who crafts intuitive user experiences and premium visual systems. I build digital products and brand systems.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="#about" className="px-6 py-3 rounded-2xl card font-medium">About me</a>
            <a href="#projects" className="px-6 py-3 rounded-2xl border border-white/10 text-sm">View Work</a>
          </div>
        </motion.div>
      </div>

      <div className="mt-12 section-max px-6">
        <div className="rounded-2xl overflow-hidden card shadow-xl" style={{ height: 380 }}>
          <div className="w-full h-full bg-[url('/placeholder1.jpg')] bg-cover bg-center"></div>
        </div>
      </div>
    </section>
  );
}
