import '@fontsource-variable/archivo/standard.css'
import './globals.css'

export const metadata = {
  title: 'FitQuest - Annuaire des retraites sportives en Europe',
  description: "L'annuaire des retraites sportives intensives en Europe : CrossFit, Hyrox, trail, bootcamp, yoga. Comparez les séjours et réservez directement chez l'organisateur.",
  keywords: 'retraite sportive, séjour sportif, stage CrossFit, camp Hyrox, stage trail, bootcamp, sports retreat, fitness retreat Europe',
  openGraph: {
    title: 'FitQuest - Annuaire des retraites sportives en Europe',
    description: 'CrossFit, Hyrox, trail, bootcamp, yoga : comparez les retraites sportives en Europe.',
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  )
}
