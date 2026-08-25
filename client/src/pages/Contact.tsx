// Civic Editorial reminder: contact is an open door—quiet layout, direct channels, and a form that hands the message to the user’s email client without pretending to be a backend.
import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import PageIntro from "@/components/PageIntro";

const WHATSAPP_URL = "https://wa.me/923015265110";
const EMAIL = "javeriaghauri2@gmail.com";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Raah e Mustaqbil enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nSent from the Raah e Mustaqbil contact page.`);
    setSent(true);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return <div>
    <PageIntro index="05" eyebrow="Contact us" title="Bring us the question you keep circling." body="Tell us what you are trying to figure out — internship applications, scholarship fit, or the next move in your career route. We’ll point you toward a practical starting place." />
    <section className="container py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[.78fr_1.22fr]">
        <div><p className="eyebrow text-[#059669]">Two direct routes</p><h2 className="mt-5 max-w-sm font-display text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-[#1f2a2a]">Choose the channel that feels easiest.</h2><p className="mt-6 max-w-sm text-base leading-7 text-[#687771]">Have your current stage and your specific question ready. It helps us give you a more useful steer.</p><div className="mt-10 space-y-4"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover-lift group flex items-center gap-4 border border-[#cfe0d5] bg-[#e4f2ea] p-5"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#059669] text-white"><MessageCircle className="size-5" /></span><span className="flex-1"><span className="eyebrow text-[#047857]">WhatsApp</span><span className="mt-1 block font-display text-xl text-[#1f2a2a]">+92 301 5265 110</span></span><ArrowUpRight className="size-5 text-[#059669] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" /></a><a href={`mailto:${EMAIL}`} className="hover-lift group flex items-center gap-4 border border-[#d6e2d9] bg-white p-5"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#1f2a2a] text-[#9dd9c0]"><Mail className="size-5" /></span><span className="flex-1"><span className="eyebrow text-[#60716c]">Email</span><span className="mt-1 block break-all font-display text-xl text-[#1f2a2a]">{EMAIL}</span></span><ArrowUpRight className="size-5 text-[#059669] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" /></a></div></div>
        <div className="border border-[#d6e2d9] bg-white p-6 sm:p-8 lg:p-10"><div className="flex items-start justify-between gap-5"><div><p className="eyebrow text-[#059669]">Send a note</p><h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-[#1f2a2a]">What are you working toward?</h2></div><Send className="mt-1 size-5 text-[#059669]" /></div><form onSubmit={handleSubmit} className="mt-8 space-y-5"><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-sm font-bold text-[#40524d]">Your name</span><input required name="name" type="text" placeholder="e.g. Ayesha Khan" className="w-full rounded-sm border border-[#cfe0d5] bg-[#fbf9f4] px-3 py-3 text-sm text-[#1f2a2a] placeholder:text-[#9aa9a2] focus:border-[#059669] focus:outline-none" /></label><label className="block"><span className="mb-2 block text-sm font-bold text-[#40524d]">Your email</span><input required name="email" type="email" placeholder="you@example.com" className="w-full rounded-sm border border-[#cfe0d5] bg-[#fbf9f4] px-3 py-3 text-sm text-[#1f2a2a] placeholder:text-[#9aa9a2] focus:border-[#059669] focus:outline-none" /></label></div><label className="block"><span className="mb-2 block text-sm font-bold text-[#40524d]">Your question</span><textarea required name="message" rows={6} placeholder="I’m studying… I’m interested in… I’m not sure how to…" className="w-full resize-y rounded-sm border border-[#cfe0d5] bg-[#fbf9f4] px-3 py-3 text-sm leading-6 text-[#1f2a2a] placeholder:text-[#9aa9a2] focus:border-[#059669] focus:outline-none" /></label><button type="submit" className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#059669] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#047857] sm:w-auto">Open email draft <ArrowUpRight className="size-4" /></button>{sent && <p className="text-sm font-semibold text-[#059669]">Your email draft is ready to send.</p>}</form><p className="mt-6 border-t border-[#e5ece5] pt-4 text-xs leading-5 text-[#80908a]">This form opens your email app with the team address and your message ready. It does not store your information on this site.</p></div>
      </div>
    </section>
  </div>;
}
