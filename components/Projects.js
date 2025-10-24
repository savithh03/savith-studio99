'use client';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "Once UI — Customizable Design System",
    excerpt: "A flexible UI system built with Next.js and Figma.",
    image: "/placeholder2.jpg"
  },
  {
    title: "Brand System for Nova",
    excerpt: "Complete identity, motion, and marketing assets.",
    image: "/placeholder3.jpg"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="mt-16">
      <h3 className="text-3xl font-bold text-white mb-6">Featured Projects</h3>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.a key={i} href="#" whileHover={{ scale: 1.01 }} className="card rounded-2xl overflow-hidden p-6">
            <div className="h-44 w-full rounded-lg overflow-hidden bg-neutral-900 mb-4" style={{backgroundImage: `url(${p.image})`, backgroundSize: 'cover', backgroundPosition: 'center'}}/>
            <h4 className="text-xl font-semibold text-white">{p.title}</h4>
            <p className="mt-2 text-neutral-300">{p.excerpt}</p>
            <div className="mt-3 text-sm text-blue-300">Read case study →</div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
