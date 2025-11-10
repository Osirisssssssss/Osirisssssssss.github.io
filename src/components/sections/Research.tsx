"use client";
import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import CornerBrackets from "@/components/ui/CornerBrackets";

const TAGS = ["All", "Planetary Science", "Physics", "Remote Sensing", "AI & ML", "Simulations"] as const;

export default function ResearchSection() {
  const [active, setActive] = useState<(typeof TAGS)[number]>("All");
  const filtered = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter(
            (p) => p.category === active || p.tags.includes(active)
          ),
    [active]
  );
  return (
    <section id="research" className="section py-10">
      <h2 className="font-display text-4xl mb-4 tracking-[0.08em]">Research & Projects</h2>
      <p className="text-[var(--muted)] mb-6">Exploring the Planets and Intelligence</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {TAGS.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`px-3 py-1 rounded-full text-sm border transition-all ${
              active === t ? "border-[var(--accent)] text-white bg-[var(--accent)]/10" : "border-white/15 text-[var(--muted)] hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <article key={p.slug} className="glass p-4 rounded-xl card-tilt relative">
            <CornerBrackets className="text-white/30" />
            <div className="aspect-[16/9] rounded-md bg-white/5 mb-3" />
            <h3 className="font-display text-xl">{p.title}</h3>
            <p className="text-sm text-[var(--muted)] line-clamp-3">{p.shortDesc}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
              {p.tags.map((tag) => (
                <span key={tag} className="border border-white/10 rounded-full px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
