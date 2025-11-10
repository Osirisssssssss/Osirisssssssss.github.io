"use client";
import { useState } from "react";

export const metadata = { title: "Contact / Collaborate" };

export default function ContactPage() {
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
    <section className="py-6">
      <h1 className="font-display text-4xl mb-2 tracking-[0.08em]">Contact / Collaborate</h1>
      <p className="text-[var(--muted)] mb-6">Connecting for Research & Innovation</p>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={onSubmit} className="glass rounded-2xl p-6 grid gap-3">
          <input name="name" placeholder="Your Name" className="glass px-3 py-2 rounded-md" required />
          <input type="email" name="email" placeholder="Your Email" className="glass px-3 py-2 rounded-md" required />
          <input name="subject" placeholder="Subject" className="glass px-3 py-2 rounded-md" />
          <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />
          <textarea name="message" placeholder="Message" className="glass px-3 py-2 rounded-md min-h-32" required />
          <button className="justify-self-start rounded-lg border border-white/20 px-4 py-2 neon-ring">Send Message</button>
          {status && <p className="text-sm text-[var(--muted)]">{status}</p>}
        </form>
        <aside className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl mb-3">Connect & Follow</h2>
          <ul className="grid gap-2">
            <li className="glass p-3 rounded-lg">ORCID: <a className="underline" href="#">yugansh.kanoje/0000-0000</a></li>
            <li className="glass p-3 rounded-lg">Google Scholar: <a className="underline" href="#">Yugansh Kanoje</a></li>
            <li className="glass p-3 rounded-lg">GitHub: <a className="underline" href="#">@YuganshKanoje</a></li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
