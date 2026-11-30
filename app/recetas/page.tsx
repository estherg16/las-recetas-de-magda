import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import client from '../../tina/__generated__/client';
import GaleriaRecetas from '../../components/recetas/GaleriaRecetas';

export const metadata: Metadata = {
  title: 'Todas las recetas | Las Recetas de Magda',
  description: 'Explora todas las recetas caseras de Magda.',
  alternates: { canonical: '/recetas' },
};

export default async function PaginaRecetas() {
  const respuesta = await client.queries.recetaConnection({
    first: 500, // Ampliamos el límite por defecto de 50 a 500 recetas
  });
  
  const todasLasRecetas = respuesta.data.recetaConnection.edges
    ?.map((borde) => borde?.node)
    .filter((nodo) => nodo) || [];

  const indiceRecetas = [...todasLasRecetas].sort((a, b) =>
    (a?.titulo || '').localeCompare(b?.titulo || '', 'es')
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 md:py-16">
      <Suspense fallback={<div className="text-center py-20 text-muted-foreground font-bold tracking-widest uppercase">Cargando recetas...</div>}>
        <GaleriaRecetas recetas={todasLasRecetas} />
      </Suspense>
      <nav aria-label="Índice alfabético de recetas" className="mt-16 border-t border-border/40 pt-10">
        <h2 className="mb-6 text-2xl font-bold text-primary">Todas las recetas, de la A a la Z</h2>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {indiceRecetas.map((receta) => (
            <li key={receta?._sys.filename}>
              <Link href={`/recetas/${receta?._sys.filename}`} className="text-primary hover:underline">
                {receta?.titulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
