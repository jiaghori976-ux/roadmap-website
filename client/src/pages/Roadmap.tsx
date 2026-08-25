// Civic Editorial reminder: the roadmap is the site’s clearest route-line—numbered waypoints, short actions, and one-week momentum over vague promises.
import { ArrowRight, CheckCircle2, CircleDot, FileText, Search, Send, Target } from "lucide-react";
import { Link } from "wouter";
import PageIntro from "@/components/PageIntro";
import { RoadmapVisual } from "@/components/RouteVisuals";

const steps = [
  { number: "01", title: "Find your signal", icon: Search, body: "Name the work that keeps pulling your attention. Look for patterns in the subjects, problems, and communities you already care about.", action: "Write down three roles that interest you — not three job titles that sound impressive." },
  { number: "02", title: "Build small proof", icon: Target, body: "Turn curiosity into something visible: a project, a case study, a short analysis, a portfolio page, or a useful contribution to a real team.", action: "Choose one proof-of-work project you can finish in the next 14 days." },
  { number: "03", title: "Apply with context", icon: Send, body: "A clear introduction beats a generic paragraph. Connect your proof to the role, explain what you want to learn, and make the next step easy.", action: "Prepare one reusable CV and three lines you can adapt for each opportunity." },
  { number: "04", title: "Keep the loop open", icon: CheckCircle2, body: "Feedback, reflection, and a second attempt are part of the route. The first opportunity does not need to define the whole journey.", action: "After every conversation, write down one thing you learned and one move to make next." },
];

export default function Roadmap() {
  return <div>
    <PageIntro index="04" eyebrow="Career roadmap" title="A career gets clearer when you move through it." body="Use this as a starting sequence — not a rigid plan. The goal is to replace the pressure to know everything with one practical move at a time." visual={<RoadmapVisual />} />
    <section className="container py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[.55fr_1.45fr]">
        <div className="lg:sticky lg:top-28 lg:self-start"><p className="eyebrow text-[#059669]">The route</p><h2 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#1f2a2a]">Make momentum visible.</h2><p className="mt-6 text-base leading-7 text-[#687771]">You do not need a perfect answer before you begin. You need a sequence that helps you learn what fits.</p><div className="mt-10 hidden border-t border-[#cfdfd3] pt-5 lg:block"><span className="font-display text-3xl text-[#059669]">01—04</span><p className="mt-2 text-sm leading-6 text-[#687771]">Signal → proof → conversation → reflection</p></div></div>
        <div className="relative space-y-0 border-l border-[#b8d9c7] pl-8 sm:pl-12">{steps.map((step) => { const Icon = step.icon; return <article key={step.number} className="relative border-b border-[#dfe7df] pb-12 pt-1 first:pt-0 last:border-0 last:pb-0"><span className="absolute -left-[2.2rem] top-0 grid size-7 place-items-center rounded-full border-4 border-[#fbf9f4] bg-[#059669] text-[0.58rem] font-bold text-white sm:-left-[3.05rem]">{step.number}</span><div className="flex items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-[#059669]"><Icon className="size-5" /><span className="eyebrow">Waypoint {step.number}</span></div><h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-[#1f2a2a]">{step.title}</h3></div><FileText className="hidden size-5 text-[#b8c9bf] sm:block" /></div><p className="mt-4 max-w-2xl text-base leading-7 text-[#687771]">{step.body}</p><div className="mt-5 max-w-2xl border-l-2 border-[#d9a441] bg-[#fbf7e8] px-4 py-3"><p className="text-sm font-semibold leading-6 text-[#705b23]"><span className="mr-2 font-bold uppercase tracking-[0.1em] text-[0.64rem]">Try this</span>{step.action}</p></div></article>; })}</div>
      </div>
    </section>
    <section className="border-y border-[#dfe7df] bg-[#1f2a2a] text-white"><div className="container flex flex-col gap-7 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20"><div><p className="eyebrow text-[#9dd9c0]">Your next move</p><h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Choose one step you can finish before the week ends.</h2></div><Link href="/internships" className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-[#059669] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#047857]">See opportunities <ArrowRight className="size-4" /></Link></div></section>
  </div>;
}
