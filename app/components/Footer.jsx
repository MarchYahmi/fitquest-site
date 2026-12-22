'use client';

import { config } from '../lib/config';

export default function Footer({ t }) {
  return (
    <footer className="on-ink bg-ink text-chalk border-t border-chalk/20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-3 text-sm">
        <p className="stretch-wide font-extrabold">FitQuest</p>
        <p className="text-chalk/60">{t.footer.tagline}</p>
        <a
          href={`mailto:${config.contactEmail}`}
          className="underline underline-offset-4 hover:text-chalk/70"
        >
          {config.contactEmail}
        </a>
      </div>
      <p className="max-w-7xl mx-auto px-5 md:px-8 pb-8 text-xs text-chalk/40">{t.footer.copyright}</p>
    </footer>
  );
}
