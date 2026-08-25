// Civic Editorial reminder: scholarship guidance is a quiet decision aid—gold marks recognition, emerald marks action, and every card explains the fit.
import { ArrowRight, BadgeCheck, BookOpenCheck, FileCheck2, GraduationCap, HeartHandshake, Landmark, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import PageIntro from "@/components/PageIntro";
import { ScholarshipVisual } from "@/components/RouteVisuals";

const WHATSAPP_URL = "https://wa.me/923015265110";

const tracks = [
  { icon: BadgeCheck, label: "Merit-based", body: "For strong academic performance and achievement. Many programs look for a CGPA around 3.0–3.5, but always check the specific brief." },
  { icon: HeartHandshake, label: "Need-based", body: "For students whose financial background is the central part of eligibility. Documentation and household context matter." },
  { icon: Landmark, label: "HEC pathways", body: "Government-supported routes and university-linked opportunities. Start early: eligibility and documentation can take time." },
  { icon: BookOpenCheck, label: "Women in STEM", body: "Routes that support women pursuing science, technology, engineering, and mathematics — from study to early career." },
];

export default function Scholarships() {
  return <div>
    <PageIntro index="03" eyebrow="Scholarships" title="Funding should not be a mystery." body="We help you understand which scholarship route fits your story, what to prepare, and where to look for the latest deadlines." visual={<ScholarshipVisual />} />
    <section className="container py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[.76fr_1.24fr]">
        <div><p className="eyebrow text-[#059669]">Four routes to explore</p><h2 className="mt-5 max-w-sm font-display text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-[#1f2a2a]">Fit comes before forms.</h2><p className="mt-6 max-w-sm text-base leading-7 text-[#687771]">A scholarship is a match between your circumstances and a program’s purpose. Start there, then work backwards to the documents.</p></div>
        <div className="grid gap-px border border-[#d6e2d9] bg-[#d6e2d9] sm:grid-cols-2">{tracks.map((track, index) => { const Icon = track.icon; return <article key={track.label} className="bg-[#fbf9f4] p-6 sm:p-7"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center bg-[#e4f2ea] text-[#059669]"><Icon className="size-5" /></span><span className="font-display text-2xl text-[#b5c8bc]">0{index + 1}</span></div><h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.03em] text-[#1f2a2a]">{track.label}</h3><p className="mt-3 text-sm leading-6 text-[#687771]">{track.body}</p></article>; })}</div>
      </div>
    </section>
    <section className="border-y border-[#dfe7df] bg-[#f4f7ef]">
      <div className="container grid gap-12 py-16 lg:grid-cols-[.78fr_1.22fr] lg:py-24">
        <div><p className="eyebrow text-[#059669]">Before you apply</p><h2 className="mt-5 max-w-sm font-display text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-[#1f2a2a]">Make the paperwork tell a clear story.</h2><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#059669]">Ask about your route <ArrowRight className="size-4" /></a></div>
        <div className="space-y-4">{[[FileCheck2, "Build your core folder", "Keep your transcript, CNIC/B-form, income documents, CV, and a short personal statement in one easy-to-find place."], [GraduationCap, "Check the academic line", "Minimum CGPA varies by program. Most merit-based opportunities sit somewhere between 3.0 and 3.5; need-based programs weigh context differently."], [MessageCircle, "Confirm current deadlines", "We can help you understand the route, but confirm each opening’s current deadline and document list before submitting."]].map(([Icon, title, body]) => { const Component = Icon as typeof FileCheck2; return <div key={title as string} className="flex gap-5 border-b border-[#cfdfd3] pb-5 last:border-0"><span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-[#1f2a2a] text-[#9dd9c0]"><Component className="size-4" /></span><div><h3 className="font-display text-xl text-[#1f2a2a]">{title as string}</h3><p className="mt-2 text-sm leading-6 text-[#687771]">{body as string}</p></div></div>; })}</div>
      </div>
    </section>
    <section className="container py-20 lg:py-28"><div className="flex flex-col gap-7 border-l-2 border-[#059669] pl-6 lg:flex-row lg:items-center lg:justify-between lg:pl-8"><div><p className="eyebrow text-[#059669]">Keep going</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-[#1f2a2a]">Ready to map the rest of the journey?</h2></div><Link href="/roadmap" className="inline-flex items-center gap-2 text-sm font-bold text-[#059669]">Open the career roadmap <ArrowRight className="size-4" /></Link></div></section>
  </div>;
}
