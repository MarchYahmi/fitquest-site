'use client';

import { config } from '../lib/config';
import FilterBar from './FilterBar';

export default function Hero({ t, lang, filters, setFilters, count }) {
  return (
    <section id="top" className="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-12 md:pb-16">
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-end">
        <div className="md:col-span-7">
          <h1 className="stretch-wide text-[2.3rem] sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1] tracking-tight">
            {t.hero.title}
            <br />
            {t.hero.titleHighlight}
          </h1>
          <p className="mt-6 text-lg max-w-[44ch] leading-snug">{t.hero.subtitle}</p>
        </div>

        <div className="md:col-span-5">
          <div className="photo aspect-[16/9] md:aspect-[4/3]">
            <img
              src={config.heroImage}
              alt=""
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <FilterBar t={t} lang={lang} filters={filters} setFilters={setFilters} />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <a href="#retreats" className="font-semibold underline underline-offset-4 decoration-2">
            {t.hero.seeAll} ({count})
          </a>
          <p className="text-ink/60 max-w-[60ch]">{t.hero.betaNote}</p>
        </div>
      </div>
    </section>
  );
}
