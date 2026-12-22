'use client';

import { destinations, sports } from '../data/retreats';

export default function SearchBar({ t, lang, filters, setFilters }) {
  const update = (key) => (e) => setFilters({ ...filters, [key]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const el = document.getElementById('retreats');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-3xl mx-auto bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-2 mb-6"
    >
      <div className="flex flex-col md:flex-row gap-2">
        <div className="flex-1 relative">
          <select
            aria-label={t.hero.searchSport}
            value={filters.sport}
            onChange={update('sport')}
            className="w-full px-4 py-3 bg-transparent text-white/70 text-sm appearance-none cursor-pointer focus:outline-none"
          >
            <option value="" className="bg-neutral-900">{t.hero.searchSport}</option>
            {sports.map((s) => (
              <option key={s} value={s} className="bg-neutral-900">{s}</option>
            ))}
          </select>
        </div>
        <div className="hidden md:block w-px bg-white/10"></div>
        <div className="flex-1">
          <select
            aria-label={t.hero.searchDestination}
            value={filters.country}
            onChange={update('country')}
            className="w-full px-4 py-3 bg-transparent text-white/70 text-sm appearance-none cursor-pointer focus:outline-none"
          >
            <option value="" className="bg-neutral-900">{t.hero.searchDestination}</option>
            {destinations.map((dest) => (
              <option key={dest.value} value={dest.value} className="bg-neutral-900">
                {dest.label[lang]} {dest.flag}
              </option>
            ))}
          </select>
        </div>
        <div className="hidden md:block w-px bg-white/10"></div>
        <div className="flex-1">
          <input
            type="text"
            aria-label={t.hero.searchWhen}
            value={filters.query}
            onChange={update('query')}
            placeholder={t.hero.searchWhen}
            className="w-full px-4 py-3 bg-transparent text-white placeholder-white/40 text-sm focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-orange-500 text-white font-medium rounded-xl hover:bg-orange-400 transition"
        >
          {t.hero.searchButton}
        </button>
      </div>
    </form>
  );
}
