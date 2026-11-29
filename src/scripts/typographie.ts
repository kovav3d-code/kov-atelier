// Typographie française : espace insécable fine avant ? ! ; : et dans les guillemets « », pour qu'un signe
// ne se retrouve jamais seul en début de ligne. Appliqué une fois au chargement, sur le texte visible uniquement.
export function typographie(): void {
  const ignorer = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|NOSCRIPT)$/;
  const marche = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && !ignorer.test(n.parentElement.tagName) && /[  ][?!;:»]|« /.test(n.nodeValue || '')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const noeuds: Text[] = [];
  while (marche.nextNode()) noeuds.push(marche.currentNode as Text);
  for (const n of noeuds) {
    n.nodeValue = (n.nodeValue || '')
      .replace(/([^\s\d])[  ]([?!;:»])(?=\s|$|[.,)])/g, '$1 $2')
      .replace(/« /g, '« ');
  }
}
