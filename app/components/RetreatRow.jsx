'use client';

import { flags } from '../data/retreats';

const CURRENCY = { EUR: '€', USD: '$' };

const fmtPrice = (n) => new Intl.NumberFormat('fr-FR').format(n);

function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-');
  return lang === 'fr' ? `${d}/${m}/${y}` : `${y}-${m}-${d}`;
}

export default function RetreatRow({ retreat, lang, t }) {
  const symbol = CURRENCY[retreat.currency] || '€';
  const perWeek = retreat.priceUnit === 'week';

  return (
    <li className="border-b border-ink">
      <a
        href={retreat.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-4 px-1 md:px-3 md:grid-cols-[7rem_14rem_minmax(0,1fr)_12rem_5.5rem_9rem] md:gap-x-6 md:items-center hover:bg-ink hover:text-chalk"
      >
        <div className="photo row-span-5 md:row-span-1 h-[5.5rem] md:h-20">
          <img
            src={retreat.image}
            alt=""
            loading="lazy"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>

        <div className="col-start-2 md:col-start-auto">
          {retreat.dates ? (
            <p className="stretch-narrow tnum text-lg md:text-xl font-bold leading-tight">
              {retreat.dates[lang]}
            </p>
          ) : (
            <p className="text-sm opacity-60 leading-snug">{t.retreats.datesOnSite}</p>
          )}
          <p className="text-xs opacity-60 mt-0.5">
            {t.retreats.verified} {formatDate(retreat.verifiedAt, lang)}
          </p>
        </div>

        <div className="col-start-2 md:col-start-auto min-w-0">
          <h3 className="font-bold leading-snug">
            {retreat.title[lang]}
            <span className="sr-only"> ({t.retreats.opensNew})</span>
          </h3>
          <p className="text-sm opacity-70">
            {retreat.organizer}. {retreat.sports.join(', ')}
          </p>
        </div>

        <p className="col-start-2 md:col-start-auto text-sm">
          <span aria-hidden="true">{flags[retreat.country]} </span>
          {retreat.location[lang]}
        </p>

        <p className={`col-start-2 md:col-start-auto text-sm ${retreat.duration ? '' : 'hidden md:block'}`}>
          {retreat.duration ? retreat.duration[lang] : <span className="opacity-40">–</span>}
        </p>

        <p className="col-start-2 md:col-start-auto md:text-right">
          {retreat.price !== null ? (
            <>
              <span className="text-sm opacity-60">{t.retreats.from} </span>
              <span className="tnum font-bold">{fmtPrice(retreat.price)} {symbol}</span>
              <span className="block text-xs opacity-60">
                {perWeek ? t.retreats.perWeek : t.retreats.perPerson}
              </span>
            </>
          ) : (
            <span className="text-sm opacity-60">{t.retreats.priceOnSite}</span>
          )}
        </p>
      </a>
    </li>
  );
}
