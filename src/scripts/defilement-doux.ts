// Défilement doux de toute la page à la molette et au pavé tactile, sur le principe de Lenis :
// le défilement reste celui du navigateur (les éléments collants, les ancres et la barre de défilement marchent),
// seule la molette est amortie. Rien ne change au doigt sur téléphone ni pour les animations réduites.
// Écrit sur place (environ 2 Ko) car les paquets npm ne pouvaient pas être installés depuis l'atelier.

export function defilementDoux(): void {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const racine = document.documentElement;
  let cible = scrollY, actuel = scrollY, enCours = false, avant = 0, notreDefilement = false;
  (window as unknown as { __defilementDoux?: boolean }).__defilementDoux = true;

  const max = () => racine.scrollHeight - innerHeight;
  // la molette sur un élément qui défile lui-même (carrousel, visionneuse, liste) garde son comportement normal
  const defileSeul = (el: Element | null, dy: number): boolean => {
    for (; el && el !== document.body && el !== racine; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true;
      }
    }
    return false;
  };
  const verrouille = () => getComputedStyle(document.body).overflow === 'hidden' || getComputedStyle(racine).overflow === 'hidden';

  function pas(maintenant: number) {
    const dt = Math.min(64, maintenant - avant); avant = maintenant;
    actuel += (cible - actuel) * (1 - Math.pow(1 - 0.1, dt / 16.7));
    if (Math.abs(cible - actuel) < 0.5) actuel = cible;
    notreDefilement = true;
    window.scrollTo({ top: actuel, behavior: 'instant' as ScrollBehavior });
    if (actuel !== cible) requestAnimationFrame(pas); else enCours = false;
  }

  addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.defaultPrevented || verrouille()) return;            // zoom, fenêtre ouverte : comportement normal
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;                    // défilement horizontal : normal
    if (defileSeul(e.target as Element, e.deltaY)) return;
    e.preventDefault();
    const pas_ = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    if (!enCours) { cible = actuel = scrollY; }
    cible = Math.max(0, Math.min(max(), cible + e.deltaY * pas_));
    if (!enCours) { enCours = true; avant = performance.now(); requestAnimationFrame(pas); }
  }, { passive: false });

  // clavier, barre de défilement, ancres : on suit la position réelle
  addEventListener('scroll', () => {
    if (notreDefilement) { notreDefilement = false; return; }
    if (!enCours) cible = actuel = scrollY;
  }, { passive: true });
}
