// Civic Editorial reminder: opportunities are presented as calm field notes with clear location/type metadata and an obvious application route.
import { useMemo, useState } from "react";
import { ArrowRight, BriefcaseBusiness, Check, Clock3, MapPin, MessageCircle, Search, Wifi } from "lucide-react";
import { Link } from "wouter";
import PageIntro from "@/components/PageIntro";
import { OpportunityVisual } from "@/components/RouteVisuals";

const WHATSAPP_URL = "https://wa.me/923015265110";

type Opportunity = { title: string; company: string; type: "Remote" | "On-site"; city: string; track: string; duration: string; description: string };
const opportunities: Opportunity[] = [
  { title: "Social media & content intern", company: "Raah partner opportunity", type: "Remote", city: "Pakistan-wide", track: "Marketing", duration: "8–12 weeks", description: "Support a small team with content research, short-form writing, and a simple weekly publishing rhythm." },
  { title: "Community operations intern", company: "Raah partner opportunity", type: "On-site", city: "Lahore", track: "Operations", duration: "10–12 weeks", description: "Learn the systems behind a growing community: coordination, member support, and event logistics." },
  { title: "Junior data & research intern", company: "Raah partner opportunity", type: "Remote", city: "Pakistan-wide", track: "Technology", duration: "8–10 weeks", description: "Turn messy information into clean research notes, simple dashboards, and decisions a team can act on." },
  { title: "Design support intern", company: "Raah partner opportunity", type: "On-site", city: "Karachi", track: "Design", duration: "10–12 weeks", description: "Build visual confidence through real briefs, feedback loops, and a portfolio-ready body of work." },
];

export default function Internships() {
  const [filter, setFilter] = useState<"All" | "Remote" | "On-site">("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => opportunities.filter((item) => (filter === "All" || item.type === filter) && `${item.title} ${item.track} ${item.city}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);

  return <div>
    <PageIntro index="02" eyebrow="Internships" title="Start with a role that gives you proof." body="The right internship is not just a line on your CV. It is a place to practise, get feedback, and leave with something you can show." visual={<OpportunityVisual />} />
    <section className="container py-16 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[.68fr_1.32fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-[#059669]">How to use this page</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#1f2a2a]">Look for a learning loop, not a fancy title.</h2>
          <ol className="mt-8 space-y-5 border-l border-[#b8d9c7] pl-5">
            {[["01", "Choose a track", "Start with the kind of work you want to practise."], ["02", "Read the signal", "Check the location, duration, and what you will actually do."], ["03", "Send a clear intro", "CV plus a few honest lines about why the role fits." ]].map(([number, title, body]) => <li key={number} className="relative"><span className="absolute -left-[1.68rem] top-0 grid size-5 place-items-center rounded-full bg-[#059669] text-[0.58rem] font-bold text-white">{number}</span><p className="text-sm font-bold text-[#334943]">{title}</p><p className="mt-1 text-sm leading-6 text-[#697a74]">{body}</p></li>)}
          </ol>
          <div className="mt-10 border border-[#d6e2d9] bg-[#f4f7ef] p-5"><p className="eyebrow text-[#059669]">Need a steer?</p><p className="mt-2 text-sm leading-6 text-[#5f706a]">Ask Raah for a quick answer, or send your question directly to the team.</p><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#059669]">WhatsApp the team <ArrowRight className="size-4" /></a></div>
        </aside>
        <div>
          <div className="flex flex-col gap-4 border-y border-[#dfe7df] py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1"><Search className="absolute left-3 top-3.5 size-4 text-[#81918a]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by track or city" className="w-full rounded-sm border border-[#cfe0d5] bg-white py-3 pl-10 pr-3 text-sm text-[#1f2a2a] placeholder:text-[#8b9b94] focus:border-[#059669] focus:outline-none" /></div>
            <div className="flex gap-1" role="group" aria-label="Filter internship type">{(["All", "Remote", "On-site"] as const).map((item) => <button type="button" key={item} onClick={() => setFilter(item)} className={`rounded-sm px-3 py-2 text-xs font-bold transition-colors ${filter === item ? "bg-[#1f2a2a] text-white" : "text-[#60716c] hover:bg-[#e4f2ea] hover:text-[#1f2a2a]"}`}>{item}</button>)}</div>
          </div>
          <div className="mt-6 space-y-4">
            {filtered.map((item) => <article key={item.title} className="hover-lift border border-[#d6e2d9] bg-white p-6 sm:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between"><div><div className="flex flex-wrap items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.13em] text-[#6e7e78]"><span className="inline-flex items-center gap-1.5 text-[#059669]"><BriefcaseBusiness className="size-3.5" /> {item.track}</span><span className="text-[#bfcec3]">/</span><span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5" /> {item.duration}</span></div><h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.035em] text-[#1f2a2a]">{item.title}</h3><p className="mt-1 text-sm font-semibold text-[#71817a]">{item.company}</p></div><span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${item.type === "Remote" ? "bg-[#e4f2ea] text-[#047857]" : "bg-[#f6ecd3] text-[#83641f]"}`}>{item.type === "Remote" ? <Wifi className="size-3.5" /> : <MapPin className="size-3.5" />}{item.type}</span></div>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5f706a]">{item.description}</p><div className="mt-6 flex flex-col gap-4 border-t border-[#e8eee8] pt-5 sm:flex-row sm:items-center sm:justify-between"><span className="inline-flex items-center gap-2 text-xs font-semibold text-[#71817a]"><MapPin className="size-3.5 text-[#059669]" /> {item.city}</span><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-press inline-flex items-center justify-center gap-2 rounded-sm bg-[#059669] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#047857]"><MessageCircle className="size-4" /> Apply Now</a></div>
            </article>)}
            {filtered.length === 0 && <div className="border border-dashed border-[#b8d9c7] p-10 text-center"><p className="font-display text-2xl text-[#1f2a2a]">No matching route yet.</p><p className="mt-2 text-sm text-[#687771]">Try another track or send the team a note about what you are looking for.</p></div>}
          </div>
          <div className="mt-7 flex items-start gap-3 border-l-2 border-[#059669] bg-[#f4f7ef] p-5"><Check className="mt-0.5 size-4 shrink-0 text-[#059669]" /><p className="text-sm leading-6 text-[#5f706a]"><strong className="text-[#334943]">How to apply:</strong> send your updated CV and a brief introduction to <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold text-[#059669]">WhatsApp (+92 301 5265 110)</a> or <a href="mailto:javeriaghauri2@gmail.com" className="font-bold text-[#059669]">javeriaghauri2@gmail.com</a>.</p></div>
        </div>
      </div>
    </section>
  </div>;
}
