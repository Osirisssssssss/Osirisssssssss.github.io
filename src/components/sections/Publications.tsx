"use client";
import { publications } from "@/data/publications";
import CornerBrackets from "@/components/ui/CornerBrackets";
import Image from "next/image";

export default function PublicationsSection() {
  const tabs = ["All", "Journal Articles", "Conference", "Preprints"] as const;
  return (
    <section id="publications" className="section py-10">
      <h2 className="font-display text-4xl mb-4 tracking-[0.08em]">Publications</h2>
      <p className="text-[var(--muted)] mb-6">Advancing Knowledge in Planetary AI & Robotics</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button key={t} className="glass px-3 py-1 rounded-full text-sm hover:text-white transition-all hover:border-[var(--accent-2)]">
            {t}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {publications.map((pub) => (
          <article key={pub.id} className="glass p-4 rounded-xl hover:border-[var(--accent-2)]/40 transition-all relative">
            <CornerBrackets className="text-white/20" />
            <div className="flex items-start gap-3">
              {pub.title === "Space as I saw it" ? (
                <div className="w-16 h-24 rounded-md overflow-hidden flex-shrink-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
                  <Image
                    src="/assets/images/space-as-i-saw-it.jpg"
                    alt="Space as I saw it book cover"
                    width={64}
                    height={96}
                    className="object-cover w-full h-full"
                    onError={(e) => {
                      // Fallback to gradient background if image fails to load
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              ) : (
                <div className="size-16 rounded-md bg-white/5" />
              )}
              <div>
                <h3 className="font-display text-lg">{pub.title}</h3>
                <p className="text-xs text-[var(--muted)]">{pub.authors} · {pub.venue} · {pub.year}</p>
                {pub.title === "Space as I saw it" && (
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm underline underline-offset-4 hover:text-white transition"
                  >
                    View on Amazon
                  </a>
                )}
              </div>
            </div>
            {pub.title !== "Space as I saw it" && (
              <div className="mt-3 flex gap-2">
                <a href="#" className="text-sm underline underline-offset-4">Download PDF</a>
                <a href="#" className="text-sm underline underline-offset-4">BibTeX</a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
