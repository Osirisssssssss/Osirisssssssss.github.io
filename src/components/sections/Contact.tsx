"use client";
import { useState } from "react";
import CornerBrackets from "@/components/ui/CornerBrackets";

export default function ContactSection() {
  const [status, setStatus] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending…");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      setStatus(json.message ?? "Sent!");
      form.reset();
    } catch (err) {
      setStatus("Failed to send. Try again later.");
    }
  }
  return (
    <section id="contact" className="section py-10">
      <h2 className="font-display text-4xl mb-2 tracking-[0.08em]">Contact / Collaborate</h2>
      <p className="text-[var(--muted)] mb-6">Connecting for Research & Innovation</p>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={onSubmit} className="glass rounded-2xl p-6 grid gap-3 relative">
          <CornerBrackets className="text-[var(--accent)]" />
          <input name="name" placeholder="Your Name" className="glass px-3 py-2 rounded-md" required />
          <input type="email" name="email" placeholder="Your Email" className="glass px-3 py-2 rounded-md" required />
          <input name="subject" placeholder="Subject" className="glass px-3 py-2 rounded-md" />
          <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />
          <textarea name="message" placeholder="Message" className="glass px-3 py-2 rounded-md min-h-32" required />
          <button className="justify-self-start rounded-lg border border-white/20 px-4 py-2 neon-ring">Send Message</button>
          {status && <p className="text-sm text-[var(--muted)]">{status}</p>}
        </form>
        <aside className="glass rounded-2xl p-6 relative">
          <CornerBrackets className="text-[var(--accent-2)]" />
          <h3 className="font-display text-xl mb-3">Connect & Follow</h3>
          <ul className="grid gap-2">
            <li className="glass p-3 rounded-lg text-sm">
              <strong className="text-white">Email:</strong><br />
              <a className="text-[var(--accent)] hover:underline" href="mailto:Yugansh.kanoje@sscnagpur.ac.in">
                Yugansh.kanoje@sscnagpur.ac.in
              </a>
            </li>
            <li className="glass p-3 rounded-lg text-sm">
              <strong className="text-white">GitHub:</strong><br />
              <a className="text-[var(--accent)] hover:underline" href="https://github.com/Osirisssssssss" target="_blank" rel="noreferrer">
                @Osirisssssssss
              </a>
            </li>
            <li className="glass p-3 rounded-lg text-sm">
              <strong className="text-white">LinkedIn:</strong><br />
              <a className="text-[var(--accent)] hover:underline" href="https://www.linkedin.com/in/yugansh-kanoje" target="_blank" rel="noreferrer">
                Yugansh Kanoje
              </a>
            </li>
            <li className="glass p-3 rounded-lg text-sm">
              <strong className="text-white">Linktree:</strong><br />
              <a className="text-[var(--accent)] hover:underline" href="https://linktr.ee/yugansh_kan" target="_blank" rel="noreferrer">
                yugansh_kan
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
