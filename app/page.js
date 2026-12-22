'use client';

import { useEffect, useMemo, useState } from 'react';

// Data
import { retreats } from './data/retreats';
import { translations } from './data/translations';

// Components
import { Navbar, Hero, RetreatRow, PartnerForm, Footer } from './components';

const EMPTY_FILTERS = { sport: '', country: '', query: '' };

const norm = (s) =>
  (s || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

function searchText(r) {
  return norm(
    [
      r.title.fr, r.title.en,
      r.location.fr, r.location.en,
      r.organizer,
      r.dates?.fr, r.dates?.en,
    ].join(' ')
  );
}

export default function FitQuestLanding() {
  const [lang, setLang] = useState('fr');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const filtered = useMemo(() => {
    const q = norm(filters.query.trim());
    return retreats.filter((r) => {
      if (filters.sport && !r.sports.includes(filters.sport)) return false;
      if (filters.country && r.country !== filters.country) return false;
      if (q && !searchText(r).includes(q)) return false;
      return true;
    });
  }, [filters]);

  const hasFilters = filters.sport || filters.country || filters.query;

  return (
    <div className="min-h-screen">
      <Navbar t={t} lang={lang} setLang={setLang} />

      <main>
        <Hero t={t} lang={lang} filters={filters} setFilters={setFilters} count={filtered.length} />

        {/* Départs */}
        <section id="retreats" className="max-w-7xl mx-auto px-5 md:px-8 pb-20 scroll-mt-4">
          <div className="flex flex-wrap items-end justify-between gap-3 pt-2">
            <h2 className="stretch-wide text-2xl md:text-3xl font-extrabold tracking-tight">
              {t.retreats.title}
            </h2>
            <div className="flex items-center gap-4 text-sm">
              <span aria-live="polite" className="tnum">
                {filtered.length} {filtered.length > 1 ? t.retreats.results : t.retreats.result}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className="underline underline-offset-4 font-semibold"
                >
                  {t.retreats.reset}
                </button>
              )}
            </div>
          </div>
          <p className="mt-3 mb-8 text-sm text-ink/70 max-w-[70ch]">{t.retreats.disclaimer}</p>

          {filtered.length > 0 ? (
            <>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
                {filtered.map((retreat) => (
                  <RetreatRow key={retreat.id} retreat={retreat} lang={lang} t={t} />
                ))}
              </ul>
            </>
          ) : (
            <p className="py-16 text-lg">{t.retreats.noResults}</p>
          )}
        </section>

        {/* Fonctionnement */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">
          <h2 className="stretch-wide text-2xl md:text-3xl font-extrabold tracking-tight mb-8">
            {t.why.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {t.why.items.map((item) => (
              <div key={item.title} className="border-t-2 border-ink pt-4">
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="leading-snug text-ink/80 max-w-[40ch]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <PartnerForm t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}
