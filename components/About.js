'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="mt-16 mb-12">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        <motion.div whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -20 }} className="md:col-span-1 flex justify-center">
          <div className="w-44 h-44 rounded-full overflow-hidden border-2 border-white/8">
            <Image src="/profile.jpg" alt="Profile" width={176} height={176} />
          </div>
        </motion.div>

        <motion.div whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: 20 }} className="md:col-span-2">
          <h2 className="text-3xl font-bold text-white mb-3">Savith Samarahewa</h2>
          <p className="text-neutral-300 max-w-2xl">
            I’m a design engineer and graphic designer passionate about transforming complex challenges into simple, elegant design solutions. My work spans brand design, interactive experiences, and product UI systems.
          </p>

          <div className="mt-4 flex gap-3">
            <button className="px-3 py-1 rounded-full bg-neutral-800 text-sm">English</button>
            <button className="px-3 py-1 rounded-full bg-neutral-800 text-sm">Bahasa</button>
          </div>

          <div className="mt-5 flex gap-3 text-sm">
            <a className="px-3 py-2 rounded-2xl card">GitHub</a>
            <a className="px-3 py-2 rounded-2xl card">LinkedIn</a>
            <a className="px-3 py-2 rounded-2xl card">Behance</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
