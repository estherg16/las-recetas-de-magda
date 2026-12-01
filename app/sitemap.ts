import type { MetadataRoute } from 'next';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const URL_BASE = 'https://lasrecetasdemagda.netlify.app';

  const rutasEstaticas: MetadataRoute.Sitemap = [
    { url: URL_BASE },
    { url: `${URL_BASE}/recetas` },
    { url: `${URL_BASE}/sobre-mi` },
  ];

  const archivos = await readdir(join(process.cwd(), 'content', 'recetas'));
  const slugs = archivos
    .filter((archivo) => archivo.endsWith('.mdx'))
    .map((archivo) => archivo.slice(0, -4))
    .sort();

  const rutasDinamicas: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${URL_BASE}/recetas/${slug}`,
  }));

  return [...rutasEstaticas, ...rutasDinamicas];
}
