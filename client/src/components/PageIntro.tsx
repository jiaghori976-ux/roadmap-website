// Civic Editorial reminder: page intros use an asymmetric label/headline/supporting note composition with a visible route system and a distinct editorial visual per destination.
import { ReactNode } from "react";

export default function PageIntro({ index, eyebrow, title, body, image, imageAlt, visual, children }: { index: string; eyebrow: string; title: string; body: string; image?: string; imageAlt?: string; visual?: ReactNode; children?: ReactNode }) {
  return (
    <section className="paper-grain border-b border-[#dfe7df] bg-[#f4f7ef]">
      <div className={`container grid items-end gap-10 py-16 lg:py-24 ${image || visual ? "lg:grid-cols-[1fr_.75fr]" : "lg:grid-cols-[1.15fr_.85fr]"}`}>
        <div className="max-w-3xl">
          <div className="flex items-center gap-3"><span className="font-display text-xl text-[#059669]">{index}</span><span className="route-line w-20" /><span className="eyebrow text-[#60716c]">{eyebrow}</span></div>
          <h1 className="mt-7 max-w-3xl font-display text-[clamp(3.2rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-[#1f2a2a]">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5a6c68]">{body}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
        {(visual || image) && <div className="relative lg:justify-self-end lg:max-w-[470px]"><div className="absolute -left-5 top-8 h-[65%] w-px bg-[#b7d7c7]" />{visual ?? <div className="overflow-hidden border border-[#cadccf] bg-[#e4f2ea] shadow-[0_18px_45px_rgba(31,42,42,.1)]"><img src={image} alt={imageAlt ?? ""} className="aspect-[4/3] w-full object-cover" /></div>}</div>}
      </div>
    </section>
  );
}
