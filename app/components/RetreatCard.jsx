'use client';

import { flags } from '../data/retreats';

const CURRENCY = { EUR: '€', USD: '$' };

function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-');
  return lang === 'fr' ? `${d}/${m}/${y}` : `${y}-${m}-${d}`;
}

export default function RetreatCard({ retreat, lang, t }) {
  const symbol = CURRENCY[retreat.currency] || '€';
  const perWeek = retreat.priceUnit === 'week';

  return (
    <a
      href={retreat.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="group flex flex-col bg-white/5 rounded-2xl overflow-hidden hover:bg-white/10 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={retreat.image}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {retreat.sports.slice(0, 3).map((s) => (
            <span key={s} className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full">
              {s}
            </span>
          ))}
          {retreat.level && <span className="text-xs text-white/40">{retreat.level[lang]}</span>}
        </div>

        <h3 className="text-lg font-medium mb-1">{retreat.title[lang]}</h3>
        <p className="text-white/40 text-xs mb-2">{retreat.organizer}</p>
        <p className="text-white/50 text-sm mb-1">
          {flags[retreat.country]} {retreat.location[lang]}
          {retreat.duration ? ` · ${retreat.duration[lang]}` : ''}
        </p>
        <p className="text-white/50 text-sm mb-3">
          {retreat.dates ? retreat.dates[lang] : t.retreats.datesOnSite}
        </p>

        <div className="mt-auto">
          <p className="text-orange-500 font-medium">
            {retreat.price !== null ? (
              <>
                {t.retreats.from} {retreat.price}{symbol}{' '}
                <span className="text-white/40 font-normal text-sm">
                  {perWeek ? t.retreats.perWeek : t.retreats.perPerson}
                </span>
              </>
            ) : (
              <span className="text-white/50 font-normal text-sm">{t.retreats.priceOnSite}</span>
            )}
          </p>
          <p className="mt-3 text-sm text-white/70 group-hover:text-white transition">
            {t.retreats.viewOffer} ↗
          </p>
          <p className="mt-2 text-[11px] text-white/25">
            {t.retreats.verified} {formatDate(retreat.verifiedAt, lang)}
          </p>
        </div>
      </div>
    </a>
  );
}
