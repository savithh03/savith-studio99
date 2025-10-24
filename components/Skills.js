'use client';

export default function Skills() {
  const skills = ["Figma", "Adobe Photoshop", "Illustrator", "After Effects", "Blender", "Next.js"];
  return (
    <section id="skills" className="mt-16">
      <h3 className="text-3xl font-bold text-white mb-6">Technical Skills</h3>
      <div className="grid sm:grid-cols-3 gap-4">
        {skills.map((s, i) => (
          <div key={i} className="card rounded-xl p-4 flex items-center justify-between">
            <div className="text-white font-medium">{s}</div>
            <div className="text-sm text-neutral-400">Expert</div>
          </div>
        ))}
      </div>
    </section>
  );
}
