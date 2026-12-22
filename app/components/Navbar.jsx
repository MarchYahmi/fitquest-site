'use client';

export default function Navbar({ t, lang, setLang }) {
  const langBtn = (code) => (
    <button
      key={code}
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      className={`px-1 ${lang === code ? 'font-bold underline underline-offset-4 decoration-2' : 'text-ink/50 hover:text-ink'}`}
    >
      {code.toUpperCase()}
    </button>
  );

  return (
    <header className="border-b-2 border-ink">
      <nav className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between gap-4">
        <a href="#top" className="stretch-wide text-xl font-extrabold tracking-tight">
          {t.nav.logo}
        </a>

        <div className="flex items-center gap-5 text-sm">
          <div className="flex items-center" role="group" aria-label="Language">
            {langBtn('fr')}
            <span className="text-ink/30">/</span>
            {langBtn('en')}
          </div>
          <a
            href="#partner"
            className="hidden sm:block border-2 border-ink px-4 py-2 font-semibold hover:bg-ink hover:text-chalk"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </header>
  );
}
