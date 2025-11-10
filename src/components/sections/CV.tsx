import CornerBrackets from "@/components/ui/CornerBrackets";

export default function CVSection() {
  return (
    <section id="cv" className="section py-10">
      <h2 className="font-display text-4xl mb-2 tracking-[0.08em]">CV & Achievements</h2>
      <p className="text-[var(--muted)] mb-6">A journey through research & innovation</p>
      <div className="glass rounded-2xl p-6 min-h-64 grid place-items-center text-[var(--muted)] relative">
        <CornerBrackets className="text-[var(--accent)]" />
        Timeline placeholder
      </div>
      <div className="mt-6">
        <a className="inline-block rounded-lg border border-white/20 px-4 py-2 neon-ring" href="#">Download Full CV (PDF)</a>
      </div>
    </section>
  );
}
