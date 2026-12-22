'use client';

import { useMemo, useState } from 'react';

// Data
import { retreats, sports } from './data/retreats';
import { translations } from './data/translations';

// Components
import { Navbar, Hero, RetreatCard, PartnerForm, Footer } from './components';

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

  const toggleSport = (sport) =>
    setFilters((f) => ({ ...f, sport: f.sport === sport ? '' : sport }));

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      {/* Navigation */}
      <Navbar t={t} lang={lang} setLang={setLang} />

      {/* Hero Section */}
      <Hero t={t} lang={lang} filters={filters} setFilters={setFilters} />

      {/* Sports Filter */}
      <section className="py-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg text-white/40 mb-4">{t.sports.title}</h2>
          <div className="flex flex-wrap gap-3">
            {sports.map((sport) => {
              const active = filters.sport === sport;
              const count = retreats.filter((r) => r.sports.includes(sport)).length;
              return (
                <button
                  key={sport}
                  type="button"
                  onClick={() => toggleSport(sport)}
                  aria-pressed={active}
                  disabled={count === 0}
                  className={`px-5 py-2.5 border text-sm rounded-full transition ${
                    active
                      ? 'bg-white text-black border-white'
                      : 'border-white/10 text-white/70 hover:bg-white hover:text-black'
                  } ${count === 0 ? 'opacity-30 cursor-not-allowed hover:bg-transparent hover:text-white/70' : ''}`}
                >
                  {sport} <span className="text-xs opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Retreats directory */}
      <section id="retreats" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-3">
            <h2 className="text-2xl md:text-3xl font-light">{t.retreats.title}</h2>
            <div className="flex items-center gap-4 text-sm text-white/40">
              <span>
                {filtered.length} {filtered.length > 1 ? t.retreats.results : t.retreats.result}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => setFilters(EMPTY_FILTERS)}
                  className="underline hover:text-white transition"
                >
                  {t.retreats.reset}
                </button>
              )}
            </div>
          </div>
          <p className="text-white/30 text-sm mb-10 max-w-3xl">{t.retreats.disclaimer}</p>

          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((retreat) => (
                <RetreatCard key={retreat.id} retreat={retreat} lang={lang} t={t} />
              ))}
            </div>
          ) : (
            <p className="text-white/50 py-16 text-center">{t.retreats.noResults}</p>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-light mb-16">{t.why.title}</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {t.why.items.map((item, i) => (
              <div key={i}>
                <div className="text-4xl font-light text-black/10 mb-4">0{i + 1}</div>
                <h3 className="text-lg font-medium mb-2">{item.title}</h3>
                <p className="text-black/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Form */}
      <PartnerForm t={t} />

      {/* Footer */}
      <Footer t={t} />
    </div>
  );
}
