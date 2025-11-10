"use client";
import dynamic from "next/dynamic";
import CornerBrackets from "@/components/ui/CornerBrackets";

const Capsule3D = dynamic(() => import("../hero/Capsule3D"), { ssr: false });

export default function About() {
  return (
    <section className="grid md:grid-cols-2 gap-8">
      <div className="glass p-6 rounded-2xl min-h-64 order-2 md:order-1 relative">
        <CornerBrackets className="text-[var(--accent)]" />
        <div className="h-full rounded-xl border border-white/10 p-6">
          <h2 className="font-display text-3xl mb-3 tracking-[0.08em]">About Me</h2>
          <p className="text-[var(--muted)] leading-relaxed mb-4">
            A third-year B.Sc student with a keen interest in astrophysics, planetary science, and geology. 
            My work focuses on leveraging artificial intelligence to analyze planetary data, understand geological 
            processes, and develop innovative models for scientific demonstration and analysis.
          </p>
          <p className="text-sm text-[var(--muted)]">
            <strong className="text-white">Current Position:</strong><br />
            B.Sc IIIrd Year Student<br />
            Shivaji Science College
          </p>
        </div>
      </div>
      <div className="glass p-6 rounded-2xl order-1 md:order-2 relative">
        <CornerBrackets className="text-[var(--accent-2)]" />
        <div className="aspect-[1/1] rounded-xl border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,138,61,0.22)] to-[rgba(40,215,215,0.18)]" />
          <div className="absolute inset-0">
            <Capsule3D />
          </div>
        </div>
      </div>
    </section>
  );
}
