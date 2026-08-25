// Civic Editorial reminder: the assistant is a practical marginal note—plain-language answers, emerald signal color, and direct contact escalation.
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Bot, ChevronDown, MessageCircle, Send, X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/923015265110";
const EMAIL_URL = "mailto:javeriaghauri2@gmail.com";

type FAQ = { question: string; answer: ReactNode };

const faqs: FAQ[] = [
  { question: "How do I apply for an internship?", answer: "Browse the Internships section, choose a relevant opportunity, and tap Apply Now. Send your updated CV and a brief introduction to our WhatsApp or email so the team can guide you from there." },
  { question: "Are there remote internships available?", answer: "Yes. We feature both on-site opportunities in major cities such as Lahore, Karachi, and Islamabad, as well as fully remote internships." },
  { question: "What scholarships do you offer?", answer: "We guide students toward Merit-Based, Need-Based, HEC, and Women in STEM scholarships. Visit the Scholarships page for guidance on fit, documents, and current deadlines." },
  { question: "What is the minimum CGPA required?", answer: "It varies by program. Most merit-based scholarships ask for a CGPA between 3.0 and 3.5, while need-based scholarships focus more on financial background." },
  { question: "How can I contact the Raah e Mustaqbil team?", answer: <>Reach us on WhatsApp at <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold text-[#059669] underline decoration-[#9dd9c0] underline-offset-2">+92 301 5265 110</a> or email javeriaghauri2@gmail.com. If you share your question and current stage, the team can point you to the right next step.</> },
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const matches = useMemo(() => {
    if (!query.trim()) return faqs;
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return faqs.filter((faq) => words.some((word) => `${faq.question} ${faq.answer}`.toLowerCase().includes(word)));
  }, [query]);

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      {open && (
        <div className="mb-3 w-[min(370px,calc(100vw-2.5rem))] overflow-hidden rounded-sm border border-[#cfe0d5] bg-[#fbf9f4] shadow-[0_22px_65px_rgba(31,42,42,.18)]" role="dialog" aria-label="Raah guidance assistant">
          <div className="flex items-start justify-between bg-[#1f2a2a] px-5 py-4 text-[#f8fbf5]">
            <div>
              <div className="flex items-center gap-2"><Bot className="size-4 text-[#9dd9c0]" /><span className="eyebrow text-[#9dd9c0]">Raah assistant</span></div>
              <p className="mt-2 font-display text-xl leading-tight">What’s your next question?</p>
              <p className="mt-1 text-xs leading-5 text-[#c5d7cc]">Start with a quick answer. Escalate to the team whenever you need a human steer.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-sm p-1 text-[#c5d7cc] hover:bg-white/10 hover:text-white"><X className="size-4" /></button>
          </div>
          <div className="max-h-[390px] overflow-y-auto p-4">
            <div className="relative">
              <input value={query} onChange={(event) => { setQuery(event.target.value); setActive(null); setSubmitted(false); }} placeholder="Ask about internships or CGPA…" className="w-full rounded-sm border border-[#cfe0d5] bg-white px-3 py-3 pr-10 text-sm text-[#1f2a2a] placeholder:text-[#8b9b94] focus:border-[#059669] focus:outline-none" />
              <Send className="pointer-events-none absolute right-3 top-3.5 size-4 text-[#059669]" />
            </div>
            <div className="mt-4 space-y-2">
              {matches.map((faq) => {
                const index = faqs.indexOf(faq);
                return (
                  <div key={faq.question} className="border-b border-[#e5ece5] pb-2 last:border-0">
                    <button type="button" onClick={() => setActive(active === index ? null : index)} className="flex w-full items-start justify-between gap-3 py-2 text-left text-sm font-bold leading-5 text-[#334943] hover:text-[#059669]">
                      <span>{faq.question}</span><ChevronDown className={`mt-0.5 size-4 shrink-0 transition-transform duration-200 ${active === index ? "rotate-180 text-[#059669]" : "text-[#8b9b94]"}`} />
                    </button>
                    {active === index && <p className="pb-2 pr-6 text-sm leading-6 text-[#64736e]">{faq.answer}</p>}
                  </div>
                );
              })}
              {matches.length === 0 && <p className="py-4 text-sm leading-6 text-[#64736e]">That question is outside this quick guide. Send it to the team and they’ll help you find the right route.</p>}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#e5ece5] pt-4">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#059669] px-2 py-2.5 text-xs font-bold text-white hover:bg-[#047857]"><MessageCircle className="size-3.5" /> WhatsApp</a>
              <a href={EMAIL_URL} onClick={() => setSubmitted(true)} className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#cfe0d5] px-2 py-2.5 text-xs font-bold text-[#1f2a2a] hover:border-[#059669] hover:text-[#059669]">Email the team</a>
            </div>
            {submitted && <p className="mt-2 text-center text-[0.68rem] font-semibold text-[#059669]">Your email app should open with the team address ready.</p>}
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} className="btn-press group flex items-center gap-3 rounded-full bg-[#059669] py-3 pl-4 pr-3 text-sm font-bold text-white shadow-[0_14px_32px_rgba(5,150,105,.28)] hover:bg-[#047857]" aria-expanded={open}>
        <span>{open ? "Close guide" : "Ask Raah"}</span>
        <span className="grid size-8 place-items-center rounded-full bg-white/15">{open ? <X className="size-4" /> : <Bot className="size-4" />}</span>
      </button>
    </div>
  );
}
