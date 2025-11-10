import { publications, type Publication } from "../../data/publications";

export const metadata = { title: "Publications" };

export default function PublicationsPage() {
  const tabs = ["All", "Journal Articles", "Conference", "Preprints"] as const;
  return (
    <section className="py-6">
      <h1 className="font-display text-4xl mb-4 tracking-[0.08em]">Publications</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button key={t} className="glass px-3 py-1 rounded-full text-sm hover:text-white">
            {t}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
  {publications.map((pub: Publication) => (
          <article key={pub.id} className="glass p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="size-16 rounded-md bg-white/5" />
              <div>
                <h3 className="font-display text-lg">{pub.title}</h3>
                <p className="text-xs text-[var(--muted)]">{pub.authors} · {pub.venue} · {pub.year}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <a href="#" className="text-sm underline underline-offset-4">Download PDF</a>
              <a href="#" className="text-sm underline underline-offset-4">BibTeX</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
