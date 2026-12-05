import { site } from "@/data/site";
import { shell, sectionY } from "@/lib/layout";
import { SectionRule } from "@/components/motion/SectionRule";

export function Portfolio() {
  const copy = site.portfolio;

  return (
    <section id={copy.id} className={sectionY} aria-labelledby="portfolio-title">
      <div className={shell}>
        <SectionRule />
        <p className="eyebrow">{copy.eyebrow}</p>
        <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
          <h2
            id="portfolio-title"
            className="font-display text-[clamp(2.5rem,6vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ink lg:col-span-7"
          >
            {copy.title}
          </h2>
          <p className="max-w-md text-base leading-relaxed text-ink lg:col-span-5">{copy.body}</p>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {copy.links.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                aria-label={`${item.cta} (${site.ui.opensInNewTab})`}
                className="flex h-full flex-col justify-between border border-line bg-logo/50 p-6 transition-colors hover:border-gold sm:p-8"
              >
                <div>
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-gold-dark">{item.kicker}</p>
                  <p className="mt-3 font-display text-4xl tracking-[-0.03em] text-ink">{item.title}</p>
                  <p className="mt-3 max-w-sm leading-relaxed text-brown">{item.note}</p>
                </div>
                <span className="btn btn-primary press mt-8 w-fit">{item.cta}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
