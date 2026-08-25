// Civic Editorial reminder: navigation is a calm civic wayfinding rail—opaque ivory surface, emerald route-mark, direct labels, and low-friction contact actions.
import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import ChatWidget from "./ChatWidget";

const WHATSAPP_URL = "https://wa.me/923015265110";
const EMAIL_URL = "mailto:javeriaghauri2@gmail.com";

const navigation = [
  { href: "/internships", label: "Internships" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/roadmap", label: "Career roadmap" },
];

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${compact ? "" : "min-w-fit"}`} aria-label="Raah e Mustaqbil home">
      <span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-[#059669] shadow-[0_8px_18px_rgba(5,150,105,.18)] transition-transform duration-200 group-hover:-rotate-3">
        <img src="/manus-storage/raah-mark_d6a3a430.png" alt="" className="absolute inset-0 size-full object-cover opacity-20 mix-blend-screen" />
        <svg viewBox="0 0 48 48" className="relative size-9" aria-hidden="true" fill="none">
          <path d="M13 36V12h13.5c6.1 0 9.5 3.2 9.5 8s-3.4 8-9.5 8H13m13.5 0L36 36" stroke="#F8FBF5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 40h10" stroke="#D9A441" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="8" cy="40" r="2.4" fill="#D9A441" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="font-display block text-[1.3rem] font-semibold tracking-[-0.055em] text-[#1f2a2a]">Raah <em className="not-italic text-[#059669]">e</em> Mustaqbil</span>
          <span className="mt-1 block text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#5a6c68]">Career guidance Pakistan</span>
        </span>
      )}
    </Link>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#1f2a2a]">
      <div className="bg-[#1f2a2a] px-5 py-2 text-center text-[0.7rem] font-semibold tracking-[0.08em] text-[#eef6ef] sm:px-8">
        A clearer route to your next opportunity <span className="mx-2 text-[#9dd9c0]">/</span> Built for Pakistan’s students and early professionals
      </div>
      <header className="sticky top-0 z-40 border-b border-[#dfe7df] bg-[#fbf9f4]/95 backdrop-blur-md">
        <div className="container flex min-h-[78px] items-center justify-between gap-6">
          <BrandMark />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={`group relative py-3 text-sm font-semibold transition-colors duration-200 ${location === item.href ? "text-[#059669]" : "text-[#52635f] hover:text-[#059669]"}`}>
                {item.label}
                <span className={`absolute bottom-0 left-0 h-px bg-[#059669] transition-all duration-200 ${location === item.href ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 sm:flex">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-press inline-flex items-center gap-2 rounded-sm border border-[#cbdacf] px-4 py-2.5 text-sm font-bold text-[#1f2a2a] hover:border-[#059669] hover:text-[#059669]">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <Link href="/contact" className="btn-press inline-flex items-center gap-2 rounded-sm bg-[#059669] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(5,150,105,.18)] hover:bg-[#047857]">
              Talk to us <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)} className="grid size-11 place-items-center rounded-sm border border-[#cbdacf] text-[#1f2a2a] hover:border-[#059669] hover:text-[#059669] lg:hidden">
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#dfe7df] bg-[#fbf9f4] px-5 py-5 lg:hidden">
            <nav className="container flex flex-col gap-1" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className={`flex items-center justify-between border-b border-[#e5ece5] py-4 text-base font-bold ${location === item.href ? "text-[#059669]" : "text-[#344541]"}`}>
                  {item.label}<ArrowUpRight className="size-4" />
                </Link>
              ))}
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#cbdacf] px-4 py-3 text-sm font-bold"><MessageCircle className="size-4" /> WhatsApp</a>
                <Link href="/contact" onClick={() => setMenuOpen(false)} className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#059669] px-4 py-3 text-sm font-bold text-white">Talk to us <ArrowUpRight className="size-4" /></Link>
              </div>
            </nav>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-[#dfe7df] bg-[#f2f6ef]">
        <div className="container grid gap-10 py-14 md:grid-cols-[1.2fr_.8fr_.8fr] md:py-20">
          <div>
            <BrandMark />
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#5a6c68]">Practical guidance for finding opportunities, building proof, and making your next move with more confidence.</p>
          </div>
          <div>
            <p className="eyebrow text-[#059669]">Explore</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm font-semibold text-[#40524d]">
              <Link href="/internships" className="hover:text-[#059669]">Internships</Link>
              <Link href="/scholarships" className="hover:text-[#059669]">Scholarships</Link>
              <Link href="/roadmap" className="hover:text-[#059669]">Career roadmap</Link>
            </div>
          </div>
          <div>
            <p className="eyebrow text-[#059669]">Reach out</p>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm font-semibold text-[#40524d]">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[#059669]"><MessageCircle className="size-4" /> +92 301 5265 110</a>
              <a href={EMAIL_URL} className="inline-flex items-center gap-2 hover:text-[#059669]"><Mail className="size-4" /> javeriaghauri2@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="container flex flex-col gap-2 border-t border-[#dfe7df] py-5 text-xs text-[#6d7d77] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Raah e Mustaqbil. A better next step starts here.</span>
          <span className="font-semibold tracking-[0.1em]">PAKISTAN / CAREER GUIDANCE</span>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
