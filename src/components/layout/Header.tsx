"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "#", label: "Home" },
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0f17]/80 backdrop-blur-md">
      <div className="container-page flex items-center justify-between py-3">
        <Link href="/" className="font-display tracking-[0.25em] text-xl">
          YK
        </Link>
        <nav className="hidden md:flex gap-6 text-sm">
          {links.map(({ href, label }) => {
            const active = href === "#" ? pathname === "/" : false;
            return (
              <Link
                key={href}
                href={href}
                className={`px-2 py-1 rounded-md transition-colors ${
                  active ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
