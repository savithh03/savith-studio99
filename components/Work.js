'use client';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: "FLY",
    role: "Senior Design Engineer",
    duration: "2022 - Present",
    bullets: [
      "Redesigned UI/UX for the platform, increasing engagement by 20% and improving load times by 30%.",
      "Integrated AI-driven workflows to speed up design iterations by 50%."
    ]
  },
  {
    company: "Studio Nova",
    role: "Lead Graphic Designer",
    duration: "2019 - 2022",
    bullets: [
      "Built brand systems and marketing assets for startups.",
      "Led a small team producing motion graphics and campaigns."
    ]
  }
];

export default function Work() {
  return (
    <section id="work" className="mt-16">
      <h3 className="text-3xl font-bold text-white mb-6">Work Experience</h3>
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div key={idx} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 10 }} className="card rounded-2xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-lg font-semibold text-white">{exp.company}</h4>
                <div className="text-sm text-neutral-300">{exp.role}</div>
              </div>
              <div className="text-sm text-neutral-400">{exp.duration}</div>
            </div>
            <ul className="mt-3 text-neutral-300 list-disc pl-5 space-y-1">
              {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
