'use client';

import { destinations, sports, retreats } from '../data/retreats';

export default function FilterBar({ t, lang, filters, setFilters }) {
  const set = (key, value) => setFilters({ ...filters, [key]: value });

  return (
    <div className="border-t-2 border-ink pt-5">
      <div role="group" aria-label={t.sports.title} className="flex flex-wrap gap-2">
        {sports.map((sport) => {
          const count = retreats.filter((r) => r.sports.includes(sport)).length;
          const active = filters.sport === sport;
          return (
            <button
              key={sport}
              type="button"
              disabled={count === 0}
              aria-pressed={active}
              onClick={() => set('sport', active ? '' : sport)}
              className={`border-2 px-3 py-1.5 text-sm font-semibold ${
                active
                  ? 'bg-ink text-chalk border-ink'
                  : 'border-ink hover:bg-ink hover:text-chalk'
              } disabled:border-concrete disabled:text-ink/30 disabled:hover:bg-transparent disabled:hover:text-ink/30 disabled:cursor-not-allowed`}
            >
              {sport} <span className="tnum font-normal opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <select
          aria-label={t.hero.searchDestination}
          value={filters.country}
          onChange={(e) => set('country', e.target.value)}
          className="border-2 border-ink bg-transparent px-3 py-2 text-sm font-medium sm:w-56"
        >
          <option value="">{t.hero.searchDestination}</option>
          {destinations.map((d) => (
            <option key={d.value} value={d.value}>
              {d.flag} {d.label[lang]}
            </option>
          ))}
        </select>
        <input
          type="search"
          aria-label={t.hero.searchWhen}
          value={filters.query}
          onChange={(e) => set('query', e.target.value)}
          placeholder={t.hero.searchWhen}
          className="border-2 border-ink bg-transparent px-3 py-2 text-sm placeholder-ink/50 sm:flex-1"
        />
      </div>
    </div>
  );
}
