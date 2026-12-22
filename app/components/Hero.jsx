'use client';

import { config } from '../lib/config';
import { destinations, sports, retreats } from '../data/retreats';

export default function Hero({ t, lang, filters, setFilters, count }) {
  const set = (key, value) => setFilters({ ...filters, [key]: value });
  const available = sports.filter((s) => retreats.some((r) => r.sports.includes(s)));

  const field =
    'w-full bg-transparent text-base font-semibold outline-none appearance-none cursor-pointer';

  return (
    <section id="top" className="px-3 md:px-5">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-[#4d6b5a] text-white min-h-[40rem] md:min-h-[44rem] flex flex-col justify-end">
        <img
          src={config.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-ink/70"
        />

        <div className="relative px-5 md:px-12 pb-8 md:pb-12">
          <h1 className="stretch-wide text-[2.1rem] sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1] tracking-tight max-w-[18ch]">
            {t.hero.title} {t.hero.titleHighlight}
          </h1>
          <p className="mt-5 text-lg md:text-xl max-w-[46ch] leading-snug">{t.hero.subtitle}</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById('retreats')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-8 md:mt-10 max-w-4xl rounded-3xl bg-chalk text-ink p-2 shadow-2xl flex flex-col md:flex-row md:items-stretch"
          >
            <label className="flex-1 px-5 py-3 flex flex-col gap-0.5">
              <span className="text-xs font-semibold text-ink/60">{t.hero.sportLabel}</span>
              <select
                className={field}
                value={filters.sport}
                onChange={(e) => set('sport', e.target.value)}
              >
                <option value="">{t.hero.allSports}</option>
                {available.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <span aria-hidden="true" className="hidden md:block w-px bg-concrete my-3" />
            <label className="flex-1 px-5 py-3 flex flex-col gap-0.5 border-t border-concrete md:border-t-0">
              <span className="text-xs font-semibold text-ink/60">{t.hero.countryLabel}</span>
              <select
                className={field}
                value={filters.country}
                onChange={(e) => set('country', e.target.value)}
              >
                <option value="">{t.hero.searchDestination}</option>
                {destinations.map((d) => (
                  <option key={d.value} value={d.value}>{d.flag} {d.label[lang]}</option>
                ))}
              </select>
            </label>
            <span aria-hidden="true" className="hidden md:block w-px bg-concrete my-3" />
            <label className="flex-1 px-5 py-3 flex flex-col gap-0.5 border-t border-concrete md:border-t-0">
              <span className="text-xs font-semibold text-ink/60">{t.hero.whenLabel}</span>
              <input
                type="search"
                className={`${field} placeholder-ink/50`}
                value={filters.query}
                onChange={(e) => set('query', e.target.value)}
                placeholder={t.hero.searchWhen}
              />
            </label>
            <button
              type="submit"
              className="m-1 rounded-2xl bg-signal text-white font-bold px-8 py-4 md:py-0 hover:bg-ink"
            >
              {t.hero.seeAll} ({count})
            </button>
          </form>
        </div>
      </div>
      <p className="px-2 md:px-7 pt-4 pb-10 text-sm text-ink/60 max-w-[70ch]">{t.hero.betaNote}</p>
    </section>
  );
}
