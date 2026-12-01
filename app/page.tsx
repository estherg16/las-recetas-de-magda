import type { Metadata } from 'next';
import Hero from '../components/home/Hero';
import SeccionUltimasRecetas from '../components/home/SeccionUltimasRecetas';

export const metadata: Metadata = {
  title: 'Las Recetas de Magda | Repostería y Cocina Casera',
  description:
    'Cuaderno abierto de recetas caseras, repostería tradicional, tartas y postres probados paso a paso.',
  alternates: { canonical: '/' },
  icons: {
    icon: '/images/logo-transparente.png',
    apple: '/images/logo-transparente.png',
  },
  openGraph: {
    title: 'Las Recetas de Magda',
    description:
      'Cuaderno abierto de recetas caseras, repostería tradicional, tartas y postres probados paso a paso.',
    url: 'https://lasrecetasdemagda.netlify.app',
    siteName: 'Las Recetas de Magda',
    images: ['https://lasrecetasdemagda.netlify.app/images/logo-transparente.png'],
    type: 'website',
  },
};

export default function Inicio() {
  const webSiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Las Recetas de Magda',
    alternateName: ['Las Recetas de Magda Blog', 'Recetario de Magda'],
    url: 'https://lasrecetasdemagda.netlify.app/',
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <Hero />
      <SeccionUltimasRecetas />
    </main>
  );
}