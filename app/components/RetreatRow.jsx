'use client';

import { flags } from '../data/retreats';

const CURRENCY = { EUR: '€', USD: '$' };
const fmtPrice = (n) => new Intl.NumberFormat('fr-FR').format(n);

function formatDate(iso, lang) {
  const [y, m, d] = iso.split('-');
  return lang === 'fr' ? `${d}/${m}/${y}` : `${y}-${m}-${d}`;
}

export default function RetreatCard({ retreat, lang, t }) {
  const symbol = CURRENCY[retreat.currency] || '€';
  const perWeek = retreat.priceUnit === 'week';

  return (
    <li>
      <a
        href={retreat.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="group flex flex-col gap-3 h-full"
      >
        <div className="photo aspect-[4/3]">
          <img
            src={retreat.image}
            alt=""
            loading="lazy"
            className="transition-transform duration-300 group-hover:scale-[1.03]"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <span className="absolute top-3 left-3 rounded-full bg-chalk text-ink text-xs font-semibold px-3 py-1.5">
            {retreat.sports[0]}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="stretch-wide text-lg font-bold leading-snug group-hover:underline underline-offset-4">
            {retreat.title[lang]}
            <span className="sr-only"> ({t.retreats.opensNew})</span>
          </h3>
          <p className="text-[0.95rem] text-ink/70">
            <span aria-hidden="true">{flags[retreat.country]} </span>
            {retreat.location[lang]}
            {retreat.duration ? ` · ${retreat.duration[lang]}` : ''}
          </p>
          <p className="text-[0.95rem] text-ink/70">
            {retreat.dates ? retreat.dates[lang] : t.retreats.datesOnSite}
          </p>
          <p className="text-[0.95rem]">
            {retreat.price !== null ? (
              <>
                <span className="text-ink/60">{t.retreats.from} </span>
                <span className="tnum font-bold">{fmtPrice(retreat.price)} {symbol}</span>
                <span className="text-ink/60"> {perWeek ? t.retreats.perWeek : t.retreats.perPerson}</span>
              </>
            ) : (
              <span className="text-ink/60">{t.retreats.priceOnSite}</span>
            )}
          </p>
          <p className="text-xs text-ink/50">
            {retreat.organizer} · {t.retreats.verified} {formatDate(retreat.verifiedAt, lang)}
          </p>
        </div>
      </a>
    </li>
  );
}
