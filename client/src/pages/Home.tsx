// Civic Editorial reminder: lead with a wide editorial split, route-line motif, warm ivory surfaces, and a single clear next-step CTA.
import { ArrowRight, Compass, FileText, GraduationCap, Map, MapPin, MessageCircle, MoveUpRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

const WHATSAPP_URL = "https://wa.me/923015265110";

const focusCards = [
  { number: "01", icon: Compass, title: "Find internships", body: "See what’s open, what’s remote, and what to send before you apply.", href: "/internships", accent: "bg-[#e4f2ea]" },
  { number: "02", icon: GraduationCap, title: "Unlock scholarships", body: "Sort merit, need-based, HEC, and Women in STEM routes with less guesswork.", href: "/scholarships", accent: "bg-[#f6ecd3]" },
  { number: "03", icon: Map, title: "Map your career", body: "Turn a broad ambition into a sequence of practical moves you can start this week.", href: "/roadmap", accent: "bg-[#e3ece8]" },
];

function RouteKicker() {
  return <div className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full border border-[#059669] text-[0.68rem] font-bold text-[#059669]">01</span><span className="route-line w-20" /><span className="eyebrow text-[#60716c]">The next step starts here</span></div>;
}

export default function Home() {
  return (
    <div>
      <section className="paper-grain overflow-hidden border-b border-[#dfe7df] bg-[#f4f7ef]">
        <div className="container grid min-h-[640px] items-center gap-12 py-16 lg:grid-cols-[.86fr_1.14fr] lg:gap-8 lg:py-20">
          <div className="relative z-10 max-w-xl">
            <RouteKicker />
            <h1 className="reveal reveal-delay-1 mt-8 font-display text-[clamp(3.5rem,7vw,6.8rem)] font-semibold leading-[.92] tracking-[-0.065em] text-[#1f2a2a]">Your next opportunity has a <span className="text-[#059669]">route.</span></h1>
            <p className="reveal reveal-delay-2 mt-7 max-w-lg text-[1.05rem] leading-8 text-[#5a6c68]">Raah e Mustaqbil brings internships, scholarships, and practical career direction into one clearer place — made for students and early professionals across Pakistan.</p>
            <div className="reveal reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/roadmap" className="btn-press inline-flex items-center justify-center gap-3 rounded-sm bg-[#059669] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_22px_rgba(5,150,105,.2)] hover:bg-[#047857]">Find my next step <ArrowRight className="size-4" /></Link>
              <Link href="/internships" className="btn-press inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-sm font-bold text-[#334943] hover:bg-white hover:text-[#059669]">Explore opportunities <MoveUpRight className="size-4" /></Link>
            </div>
            <div className="mt-12 flex items-center gap-4 border-l-2 border-[#059669] pl-4 text-sm leading-6 text-[#60716c]">
              <span className="font-display text-2xl text-[#1f2a2a]">01—04</span>
              <span>From “I’m not sure”<br />to “I know what to do next.”</span>
            </div>
          </div>
          <div className="relative lg:-mr-24">
            <div className="absolute -left-7 top-8 hidden h-[78%] w-px bg-[#b7d7c7] lg:block" />
            <div className="absolute -left-10 top-[23%] hidden size-2 rounded-full bg-[#059669] lg:block" />
            <div className="absolute -left-10 top-[67%] hidden size-2 rounded-full bg-[#059669] lg:block" />
            <div className="overflow-hidden rounded-sm border border-[#cadccf] bg-[#e4f2ea] shadow-[0_22px_58px_rgba(31,42,42,.12)]">
              <img src="/manus-storage/raah-hero_620b45ea.png" alt="A student standing on a bright path toward new opportunities in Pakistan" className="aspect-[16/10] w-full object-cover" />
            </div>
            <div className="absolute -bottom-7 left-5 flex max-w-[270px] items-start gap-3 border border-[#cfdfd3] bg-[#fbf9f4] p-4 shadow-[0_14px_30px_rgba(31,42,42,.1)] sm:left-10">
              <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[#059669] text-white"><Sparkles className="size-3.5" /></span>
              <div><p className="eyebrow text-[#059669]">Raah note</p><p className="mt-1 text-sm font-semibold leading-5 text-[#334943]">A little direction can change the whole view.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[#059669]">Start where you are</p>
            <h2 className="mt-5 max-w-sm font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#1f2a2a] sm:text-5xl">Good direction is practical.</h2>
            <p className="mt-6 max-w-sm text-base leading-7 text-[#687771]">Not a perfect five-year plan. Just the right information, in the right order, when you need it.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {focusCards.map((card) => {
              const Icon = card.icon;
              return <Link key={card.number} href={card.href} className={`hover-lift group flex min-h-[270px] flex-col justify-between border border-[#d6e2d9] ${card.accent} p-6`}>
                <div className="flex items-center justify-between"><span className="font-display text-2xl text-[#527069]">{card.number}</span><Icon className="size-5 text-[#059669]" /></div>
                <div><h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#1f2a2a]">{card.title}</h3><p className="mt-3 text-sm leading-6 text-[#5a6c68]">{card.body}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#059669]">Open guide <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" /></span></div>
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#dfe7df] bg-[#1f2a2a] text-[#f8fbf5]">
        <div className="container grid gap-12 py-20 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-24">
          <div>
            <p className="eyebrow text-[#9dd9c0]">How we help</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl">Less scrolling. More moving forward.</h2>
          </div>
          <div className="grid gap-7 sm:grid-cols-2">
            <div className="border-l border-[#5d8175] pl-5"><FileText className="size-5 text-[#9dd9c0]" /><h3 className="mt-5 font-display text-xl">Make it specific</h3><p className="mt-2 text-sm leading-6 text-[#c5d7cc]">Know what to look for, which documents matter, and how to introduce yourself.</p></div>
            <div className="border-l border-[#5d8175] pl-5"><MapPin className="size-5 text-[#9dd9c0]" /><h3 className="mt-5 font-display text-xl">Make it local</h3><p className="mt-2 text-sm leading-6 text-[#c5d7cc]">Find routes that make sense for Pakistan — on-site in major cities or fully remote.</p></div>
            <div className="border-l border-[#5d8175] pl-5 sm:col-span-2"><MessageCircle className="size-5 text-[#9dd9c0]" /><h3 className="mt-5 font-display text-xl">Keep a human option</h3><p className="mt-2 max-w-lg text-sm leading-6 text-[#c5d7cc]">Use Ask Raah for quick answers, then reach the team on WhatsApp or email when the decision needs a person.</p></div>
          </div>
        </div>
      </section>

      <section className="container py-24 lg:py-32">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_.8fr]">
          <div><p className="eyebrow text-[#059669]">Stay in the loop</p><h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.05em] text-[#1f2a2a] sm:text-5xl">When the path feels wide, start with one good question.</h2></div>
          <div className="lg:justify-self-end"><Link href="/contact" className="btn-press inline-flex items-center gap-3 rounded-sm border border-[#b9d1c2] bg-white px-5 py-3.5 text-sm font-bold text-[#1f2a2a] hover:border-[#059669] hover:text-[#059669]">Talk to the team <ArrowRight className="size-4" /></Link></div>
        </div>
      </section>
    </div>
  );
}
