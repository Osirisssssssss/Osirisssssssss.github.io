import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message, company } = await req.json();
    if (company) {
      // honeypot filled -> likely bot
      return NextResponse.json({ message: "Ignored" }, { status: 200 });
    }
    if (!name || !email || !message) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }
    // TODO: integrate email provider (Resend/Sendgrid) or store
    console.log("CONTACT", { name, email, subject, message });
    return NextResponse.json({ message: "Thanks! I will get back to you soon." });
  } catch (e) {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}
