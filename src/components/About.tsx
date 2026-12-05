import { site } from "@/data/site";
import { shell, sectionY } from "@/lib/layout";
import { Reveal } from "@/components/motion/Reveal";
import { SectionRule } from "@/components/motion/SectionRule";

export function About() {
  const copy = site.about;
  return (
    <section id={copy.id} className={sectionY} aria-labelledby="about-title">
      <div className={shell}>
        <SectionRule />
        <p className="eyebrow">
          {copy.index} — {copy.eyebrow}
        </p>
        <Reveal>
          <h2
            id="about-title"
            className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.03em]"
          >
            {copy.title}
          </h2>
        </Reveal>
        <div className="mt-8 grid max-w-3xl gap-5">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <ul className="mt-10 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
          {copy.points.map((point) => (
            <li key={point.title}>
              <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-gold-dark">{point.title}</h3>
              <p className="mt-2 leading-relaxed text-ink">{point.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
