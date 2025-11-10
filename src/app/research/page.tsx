import { projects } from "@/data/projects";

export const metadata = { title: "Research & Projects" };

export default function ResearchPage() {
  const tags = ["All", "Planetary AI", "Robotics", "Astrophysics", "Simulations"] as const;
  return (
    <section className="py-6">
      <h1 className="font-display text-4xl mb-4 tracking-[0.08em]">Research & Projects</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((t) => (
          <button key={t} className="glass px-3 py-1 rounded-full text-sm hover:text-white">
            {t}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article key={p.slug} className="glass p-4 rounded-xl card-tilt">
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
