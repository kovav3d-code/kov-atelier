// Avant la construction du site : télécharge les médias générés sur Higgsfield (hébergés sur leur CDN)
// pour les servir depuis kov-atelier.com (Safari refuse certaines vidéos servies depuis un autre domaine,
// et le site ne dépend plus de ce CDN). En cas d'échec, la construction continue avec un avertissement.
import { mkdir, writeFile, access } from 'node:fs/promises';

const MEDIAS = {
  'public/medias/distants/fragment-bronze.mp4':
    'https://d8j0ntlcm91z4.cloudfront.net/user_3LwXxOiw3C1vCvRzveuKGl2iQ7s/hf_20261130_213744_998f2f07-57d9-43d8-87d3-a36f540a11f4.mp4',
};

await mkdir('public/medias/distants', { recursive: true });
for (const [dest, url] of Object.entries(MEDIAS)) {
  try { await access(dest); continue; } catch {}
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    await writeFile(dest, Buffer.from(await r.arrayBuffer()));
    console.log(`média téléchargé : ${dest}`);
  } catch (e) {
    console.warn(`AVERTISSEMENT : ${dest} non téléchargé (${e.message})`);
  }
}
