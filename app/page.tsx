import type { Metadata } from 'next';
import Hero from '../components/home/Hero';
import SeccionUltimasRecetas from '../components/home/SeccionUltimasRecetas';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Inicio() {
  return (
    <main>
      <Hero />
      <SeccionUltimasRecetas />
    </main>
  );
}
