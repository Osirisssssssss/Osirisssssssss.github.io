"use client";
import Link from "next/link";
import CornerBrackets from "@/components/ui/CornerBrackets";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl h-[85vh] min-h-[600px] flex items-center justify-center">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,138,61,0.12)] via-[rgba(11,15,23,0.8)] to-[rgba(40,215,215,0.12)]" />
      
      {/* Additional depth gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(11,15,23,0.3)] to-[rgba(11,15,23,0.6)]" />
      
      {/* Border */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 pointer-events-none" />
      
      {/* Content overlay */}
      <div className="relative z-10 text-center space-y-6 px-6 max-w-4xl mx-auto">
        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-tight tracking-[0.08em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          YUGANSH
          <br />
          KANOJE
        </h1>
        <p className="text-lg md:text-xl text-white max-w-2xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          Physics | Geology | Artificial Intelligence | Remote Sensing
        </p>
        <Link
          href="#research"
          className="inline-block mt-8 rounded-xl border-2 border-[var(--accent)] bg-[var(--accent)] px-8 py-3 text-white font-medium hover:bg-[var(--accent)]/80 hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,138,61,0.5)]"
        >
          Explore Research
        </Link>
      </div>
      
      {/* Corner decorative elements */}
      <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-[var(--accent)]/40 rounded-tr-xl pointer-events-none" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-[var(--accent)]/40 rounded-bl-xl pointer-events-none" />
    </section>
  );
}
