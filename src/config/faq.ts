/**
 * Questions fréquentes — SOURCE UNIQUE (page Comment ça marche + bloc de l'accueil).
 * Règle : uniquement des informations déjà confirmées sur le site (process, tarifs de départ,
 * formats, minimum de commande) ou des faits généraux sur l'impression 3D. Aucun délai,
 * garantie, chiffre client ou engagement non validé par Valéry.
 * `accueil: true` : question reprise sur la page d'accueil (les freins les plus fréquents).
 */
import { FICHIERS } from './devis';
import { SITE } from './site';

const formats = FICHIERS.extensions.filter((e) => e !== 'stp' && e !== 'jpeg').map((e) => e.toUpperCase()).join(', ');

export type Question = { q: string; r: string; accueil?: boolean };

export const FAQ: Question[] = [
  {
    q: 'Je n’ai ni plan ni fichier 3D, juste un croquis. Est-ce suffisant ?',
    r: 'Oui. Un croquis sur papier, quelques photos avec des mesures, la pièce d’origine ou une simple description suffisent pour démarrer. Traduire ce croquis en modèle 3D, c’est justement le travail de l’atelier.',
    accueil: true,
  },
  {
    q: 'Ma pièce est cassée, voire en morceaux. Est-ce perdu ?',
    r: 'Pas forcément : gardez les morceaux. Même cassée, la pièce d’origine sert de référence pour relever les cotes. La faisabilité dépend des contraintes que la pièce subit (efforts, chaleur, frottement) ; elle est étudiée avant tout devis, et la pièce peut être reproduite à l’identique ou améliorée.',
    accueil: true,
  },
  {
    q: 'Je n’ai aucune idée du prix. Comment éviter la mauvaise surprise ?',
    r: 'Les tarifs de départ sont affichés sur la page Services. Le prix final dépend de la pièce, de la quantité, de la matière et du délai, et il est fixé dans un devis détaillé avant toute fabrication. Si vous ne connaissez pas votre budget, choisissez « Je ne sais pas encore » dans le formulaire.',
    accueil: true,
  },
  {
    q: 'Je n’ai besoin que d’une seule pièce. Ça vaut la peine de vous contacter ?',
    r: 'Oui. Le pignon, le boîtier et le contenant présentés sur l’accueil sont des pièces uniques. La seule condition est la commande minimum de 30 € hors livraison.',
    accueil: true,
  },
  {
    q: 'Une pièce imprimée est-elle assez solide pour un usage réel ?',
    r: 'Cela dépend de la matière et de ce que la pièce doit supporter. Indiquez dans votre demande où elle travaille : efforts, chaleur, extérieur, frottement, contact avec d’autres pièces. La matière est choisie en fonction, et la faisabilité est étudiée avant le devis.',
    accueil: true,
  },
  {
    q: 'Comment être sûr que la pièce s’adaptera ?',
    r: 'Les cotes sont relevées sur la pièce d’origine ou d’après vos mesures, et le modèle 3D vous est montré avant fabrication. Rien n’est imprimé tant que vous ne l’avez pas validé.',
  },
  {
    q: 'Mon projet est confidentiel. Puis-je vous faire signer un accord ?',
    r: 'Oui. Un accord de confidentialité peut être signé à votre demande, avant que vous n’envoyiez vos plans ou vos fichiers.',
    accueil: true,
  },
  {
    q: 'Et pour 20 ou 200 exemplaires d’une même pièce ?',
    r: 'L’impression 3D convient aux petites séries : il n’y a pas de moule à payer. Le prix dépend de la quantité ; le tarif indicatif démarre à 5 € la pièce en série. Pour de très grands volumes, le moulage par injection devient en général plus économique.',
  },
  {
    q: 'Je dois faire fabriquer un moule. Pourquoi passer d’abord par un prototype ?',
    r: 'Un moule coûte cher et se modifie difficilement. Un prototype imprimé permet de vérifier la forme, l’encombrement et l’assemblage, puis de corriger le modèle avant de lancer l’outillage.',
  },
  {
    q: 'Mon délai est très serré. Que faire ?',
    r: 'Comptez une semaine minimum pour la conception et l’impression d’une pièce. Pour un modèle 3D seul, sans impression, l’option urgence permet de descendre à un jour minimum. Précisez votre délai dès la demande ou appelez directement l’atelier : il fait partie de l’étude et du prix.',
  },
  {
    q: 'J’ai déjà une imprimante 3D ou un prestataire. Puis-je recevoir seulement le fichier ?',
    r: 'Oui : commandez la conception seule. Vous recevez alors le fichier 3D (STL, 3MF, ou STEP pour les pièces techniques selon ce qui est convenu).',
  },
  {
    q: 'Si je commande la pièce fabriquée, est-ce que je reçois aussi le fichier ?',
    r: 'Non. Le fichier source n’est remis que lorsque vous commandez la conception seule. Si vous commandez la pièce fabriquée et livrée, le fichier reste à l’atelier.',
  },
  {
    q: 'Pourquoi ne pas passer par une plateforme d’impression en ligne ?',
    r: 'Une plateforme imprime le fichier que vous lui envoyez. S’il n’y a pas encore de fichier, s’il faut relever des cotes, corriger une pièce ou choisir la bonne matière, c’est le rôle de l’atelier : conception, validation du modèle avec vous, puis fabrication.',
  },
  {
    q: 'Pour un buste, comment être sûr de la ressemblance ?',
    r: 'Le modèle sculpté vous est montré avant impression : vous le validez avant que quoi que ce soit soit fabriqué.',
  },
  {
    q: 'Résine ou filament : quelle différence ?',
    r: 'La résine donne des détails très fins et des surfaces lisses : figurines, bustes, maquettes, petites pièces précises. Le filament convient aux pièces plus grandes et plus robustes : supports, boîtiers, gabarits, prototypes fonctionnels. L’atelier choisit selon l’usage de la pièce.',
  },
  {
    q: 'Quels fichiers puis-je envoyer ?',
    r: `Les formats acceptés dans la demande de devis sont : ${formats}. Jusqu’à ${FICHIERS.maxNombre} fichiers, ${FICHIERS.maxParFichier / 1024 / 1024} Mo maximum chacun.`,
  },
  {
    q: 'Livrez-vous hors de Moselle ?',
    r: `Oui. L’atelier est à ${SITE.ville}, à côté du Luxembourg, et expédie les pièces partout en France, au Luxembourg et dans le monde entier.`,
  },
];
