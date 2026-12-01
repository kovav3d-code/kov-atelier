// Page Réalisations : modèles 3D (rotation 360° en boucle) et photos / vidéos prises à l'atelier.
import type { ImageMetadata } from 'astro';
import adaptateur from '../assets/realisations/adaptateur-crosse-pliante.jpg';
import aladdins from '../assets/realisations/aladdins-watches.jpg';
import busteExterieur from '../assets/realisations/buste-imprime-exterieur.jpg';
import busteStudio from '../assets/realisations/buste-imprime-studio.jpg';
import conteneurGris from '../assets/realisations/conteneur-gris.jpg';
import conteneurNoir from '../assets/realisations/conteneur-noir.jpg';
import echecsResine from '../assets/realisations/echecs-resine.jpg';
import echecsPlateau from '../assets/realisations/echecs-plateau.jpg';
import goldenReaper1 from '../assets/realisations/golden-reaper-1.jpg';
import goldenReaper2 from '../assets/realisations/golden-reaper-2.jpg';
import goldenReaper3 from '../assets/realisations/golden-reaper-3.jpg';
import goldenReaper4 from '../assets/realisations/golden-reaper-4.jpg';
import masqueAtelier from '../assets/realisations/masque-atelier.jpg';
import piecesResine from '../assets/realisations/pieces-resine.jpg';
import piecesResineMain from '../assets/realisations/pieces-resine-main.jpg';
import plaquesQr from '../assets/realisations/plaques-qr.jpg';
import trophee from '../assets/realisations/trophee-immo.jpg';
import pignonAvantApres from '../assets/realisations/pignon-avant-apres.jpg';
import mosqueeHassan from '../assets/realisations/maquette-mosquee-hassan-ii.jpg';
import mosqueeBrunei from '../assets/realisations/maquette-mosquee-brunei.jpg';
import potsOursin from '../assets/realisations/pots-oursin.jpg';
import potsOursinSuspendus from '../assets/realisations/pots-oursin-suspendus.jpg';
import sculptureAjouree from '../assets/realisations/sculpture-organique-ajouree.jpg';
import dioramaOrganique from '../assets/realisations/diorama-organique.jpg';
import plaqueRelief from '../assets/realisations/plaque-relief-resine.jpg';
import chatArticule from '../assets/realisations/chat-articule.jpg';
import supportPc from '../assets/realisations/support-ecran-pc-integre.jpg';
import supportBoitier from '../assets/realisations/support-ecran-boitier.jpg';
import supportDessus from '../assets/realisations/support-ecran-dessus.jpg';
import cambridgeAvant from '../assets/realisations/maquette-cambridge-avant.jpg';
import cambridgeArriere from '../assets/realisations/maquette-cambridge-arriere.jpg';

/**
 * Modèle 3D affiché en rotation continue.
 * - `fichier` : modèle allégé pour le web, dans public/modeles/ (.glb de préférence, ou .stl).
 * - `video`   : à défaut, une vidéo de rotation à 360° déjà rendue (public/videos/).
 */
export type Modele3D = {
  id: string;
  titre: string;
  legende?: string;
  alt: string;
  fichier?: string;
  couleur?: string; // couleur du matériau pour un .stl (sans couleur propre)
  categorie: 'Pièces techniques' | 'Sculptures et figurines' | 'Maquettes';
  video?: { mp4: string; poster: string };
  /** Rotation rendue en studio (fond dégradé, ombre au sol) : affichée en vignette, sans fusion avec le fond. */
  studio?: boolean;
};

export const MODELES: Modele3D[] = [
  { id: 'maquette-cambridge', titre: 'Maquette de la résidence Cambridge', legende: 'Maquette d’architecture en deux blocs assemblés', categorie: 'Maquettes', alt: 'Rotation à 360° de la maquette d’un immeuble de quatre étages avec balcons, façade avant puis façade arrière', video: { mp4: '/videos/modeles/maquette-cambridge-360.mp4?v=4', poster: '/videos/modeles/maquette-cambridge-360.jpg?v=4' }, studio: true },
  { id: 'contenant-filete', titre: 'Contenant fileté à anse', legende: 'Assemblage de cinq pièces : corps, socle à robinet, bouchon, anse et molette', categorie: 'Pièces techniques', alt: 'Rotation à 360° d’un contenant cylindrique avec bouchon à anse et molette latérale', video: { mp4: '/videos/modeles/contenant-filete-360.mp4?v=4', poster: '/videos/modeles/contenant-filete-360.jpg?v=4' }, studio: true },
  { id: 'pignon-aspirateur', titre: 'Pignon de remplacement pour aspirateur robot', legende: 'Pièce introuvable remodélisée', categorie: 'Pièces techniques', alt: 'Rotation à 360° d’un pignon denté avec moyeu central', video: { mp4: '/videos/modeles/pignon-aspirateur-360.mp4?v=4', poster: '/videos/modeles/pignon-aspirateur-360.jpg?v=4' }, studio: true },
  { id: 'boitier-ecran', titre: 'Support d’écran pour platine, PC intégré', legende: 'Boîtier sur mesure : ventilation, passages de câbles, gravure personnalisée', categorie: 'Pièces techniques', alt: 'Rotation à 360° du boîtier support d’écran : caisson rectangulaire ouvert avec découpes pour ventilateurs et connectique', video: { mp4: '/videos/modeles/boitier-ecran-360.mp4?v=4', poster: '/videos/modeles/boitier-ecran-360.jpg?v=4' }, studio: true },
  { id: 'piece-arbalete', titre: 'Pièce d’arbalète', legende: 'Conception sur mesure, version 3', categorie: 'Pièces techniques', alt: 'Rotation à 360° d’une pièce de carénage d’arbalète, coque à pans coupés avec ses points de fixation', video: { mp4: '/videos/modeles/piece-arbalete-360.mp4?v=4', poster: '/videos/modeles/piece-arbalete-360.jpg?v=4' }, studio: true },
  { id: 'angle-fenetre', titre: 'Angle de fenêtre', legende: 'Pièce de remplacement', categorie: 'Pièces techniques', alt: 'Rotation à 360° d’une pièce d’angle de fenêtre', video: { mp4: '/videos/modeles/angle-fenetre-360.mp4?v=4', poster: '/videos/modeles/angle-fenetre-360.jpg?v=4' }, studio: true },
  { id: 'engrenage-double', titre: 'Engrenage double de remplacement', legende: 'Pignon et couronne d’une seule pièce, version 2', categorie: 'Pièces techniques', alt: 'Rotation à 360° d’un engrenage double : une grande couronne dentée surmontée d’un petit pignon', video: { mp4: '/videos/modeles/engrenage-double-360.mp4?v=4', poster: '/videos/modeles/engrenage-double-360.jpg?v=4' }, studio: true },
  { id: 'creature-biomecanique', titre: 'Créature biomécanique', legende: 'Sculpture numérique (ZBrush)', categorie: 'Sculptures et figurines', alt: 'Rotation à 360° d’une créature biomécanique sculptée en 3D, cage thoracique apparente et longs membres recourbés', video: { mp4: '/videos/creature-360.mp4', poster: '/videos/creature-360-poster.jpg' }, },
  { id: 'chat-articule', titre: 'Chat articulé', legende: 'Figurine articulée, imprimée en filament', categorie: 'Sculptures et figurines', alt: 'Rotation à 360° d’un chat articulé au large sourire, assis, bras le long du corps', video: { mp4: '/videos/modeles/chat-articule-360.mp4?v=4', poster: '/videos/modeles/chat-articule-360.jpg?v=4' }, studio: true },
  { id: 'sculpture-cthulhu', titre: 'Cthulhu sur son socle', legende: 'Sculpture en cinq pièces à assembler, socle gravé', categorie: 'Sculptures et figurines', alt: 'Rotation à 360° de Cthulhu accroupi sur un socle gravé, ailes repliées dans le dos et tentacules sur le visage', video: { mp4: '/videos/modeles/sculpture-cthulhu-360.mp4?v=4', poster: '/videos/modeles/sculpture-cthulhu-360.jpg?v=4' }, studio: true },
  { id: 'masque-sculpte', titre: 'Masque sculpté sur mesure', legende: 'Sculpté sur le scan 3D d’un visage', categorie: 'Sculptures et figurines', alt: 'Rotation à 360° d’un masque couvrant le bas du visage, mâchoire aux crocs apparents', video: { mp4: '/videos/modeles/masque-sculpte-360.mp4?v=4', poster: '/videos/modeles/masque-sculpte-360.jpg?v=4' }, studio: true },
  { id: 'buste-portrait', titre: 'Buste portrait', legende: 'Sculpture numérique, impression résine', categorie: 'Sculptures et figurines', alt: 'Rotation à 360° d’un buste d’homme sculpté en 3D, barbe courte et chemise à col', video: { mp4: '/videos/modeles/buste-portrait-360.mp4?v=4', poster: '/videos/modeles/buste-portrait-360.jpg?v=4' }, studio: true },
];

export type MediaAtelier =
  | { type: 'photo'; src: ImageMetadata | string; alt: string; legende: string }
  | { type: 'video'; mp4: string; poster: string; alt: string; legende: string };

/** Photos et vidéos de pièces réelles : impressions, finitions, pièces montées. */
export const ATELIER: MediaAtelier[] = [
  { type: 'photo', src: pignonAvantApres, alt: 'Dans une main, le pignon d’origine usé et noirci à côté de la pièce de remplacement imprimée en gris', legende: 'Pignon d’aspirateur robot : l’original usé, la pièce refaite' },
  { type: 'photo', src: busteExterieur, alt: 'Buste imprimé en 3D d’un homme à lunettes et barbe courte, finition noir brillant, photographié en extérieur', legende: 'Buste portrait, finition noir brillant' },
  { type: 'photo', src: mosqueeHassan, alt: 'Maquette imprimée de la mosquée Hassan II de Casablanca, minaret détaillé et toits verts', legende: 'Maquette de la mosquée Hassan II' },
  { type: 'photo', src: potsOursin, alt: 'Deux pots en forme d’oursin imprimés en résine, l’un peint en bleu patiné avec une plante, l’autre brut tenu en main', legende: 'Pots oursins, brut et peint' },
  { type: 'video', mp4: '/videos/atelier/masque-imprime.mp4', poster: '/videos/atelier/masque-imprime.jpg', alt: 'Vidéo d’un masque imprimé en résine noire brillante, tenu en main et tourné pour montrer ses reliefs', legende: 'Masque imprimé, finition noir brillant' },
  { type: 'photo', src: sculptureAjouree, alt: 'Sculpture organique ajourée imprimée en résine grise, surfaces texturées et épines', legende: 'Sculpture organique ajourée, résine' },
  { type: 'photo', src: goldenReaper1, alt: 'Figurine ailée en résine translucide dans l’imprimante, sous le capot orange', legende: 'Golden Reaper : dans l’imprimante' },
  { type: 'photo', src: goldenReaper2, alt: 'Figurine ailée en résine translucide posée sur l’imprimante, à la lumière d’une fenêtre', legende: 'Golden Reaper, résine translucide' },
  { type: 'photo', src: goldenReaper3, alt: 'Gros plan sur le visage, l’armure et les ailes de la figurine en résine translucide', legende: 'Golden Reaper : détail du visage et de l’armure' },
  { type: 'photo', src: goldenReaper4, alt: 'Figurine en résine translucide sur son socle, éclairée par le bas', legende: 'Golden Reaper sur son socle' },
  { type: 'photo', src: echecsResine, alt: 'Pièces d’échecs imprimées en résine grise, détails des armures et des socles, sur un échiquier en verre', legende: 'Jeu d’échecs en résine' },
  { type: 'photo', src: adaptateur, alt: 'Crosse noire montée sur un adaptateur pliant imprimé en 3D, avec bouton de verrouillage strié et platine à deux trous', legende: 'Adaptateur de crosse pliante' },
  { type: 'photo', src: masqueAtelier, alt: 'Poste de travail de l’atelier, un masque en cours de sculpture sur tablette graphique, logiciel 3D sur un second écran', legende: 'À l’atelier : sculpture d’un masque' },
  { type: 'photo', src: piecesResineMain, alt: 'Pièce organique imprimée en résine tenue en main, détail des écailles et des pointes', legende: 'Pièce organique, détail des écailles' },
  { type: 'photo', src: trophee, alt: 'Trophée noir aux lignes d’immeubles stylisées, socle gravé au nom de l’agence', legende: 'Trophée sur mesure pour une agence' },
  { type: 'photo', src: conteneurGris, alt: 'Maquette de conteneur aménagé avec enseigne, version brute', legende: 'Maquette de conteneur, version brute' },
  { type: 'photo', src: conteneurNoir, alt: 'La même maquette de conteneur en version noire, enseigne en relief', legende: 'Maquette de conteneur, version finie' },
  { type: 'photo', src: supportPc, alt: 'Boîtier noir ouvert installé sous un support d’écran, avec deux ventilateurs, câbles et ordinateur intégrés, gravure « KODY »', legende: 'Support d’écran pour platine : l’ordinateur et la ventilation intégrés' },
  // Mise en situation générée (Higgsfield) d'après la vraie photo du boîtier ouvert
  { type: 'photo', src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3LwXxOiw3C1vCvRzveuKGl2iQ7s/hf_20261129_154306_5fd074f5-788b-40e6-a020-55dd7f6c71f1.png', alt: 'Le boîtier noir ouvert sur un bureau en bois : deux ventilateurs, mini-PC, connecteur métallique, câbles et gravure KODY, l’écran posé à côté', legende: 'Ce qui est intégré dans le boîtier (mise en situation)' },
  { type: 'photo', src: supportBoitier, alt: 'Boîtier noir imprimé, vide, avec ses découpes pour la connectique et ses aimants aux angles', legende: 'Le boîtier imprimé, avant montage' },
  { type: 'photo', src: supportDessus, alt: 'Boîtier vu de dessus avec deux découpes pour ventilateurs, ergots de fixation et nom gravé', legende: 'Vue de dessus : découpes de ventilation et nom gravé' },
  { type: 'photo', src: cambridgeAvant, alt: 'Maquette imprimée de la résidence Cambridge, façade avant, devant une photo du bâtiment réel affichée à l’écran', legende: 'Résidence Cambridge : la maquette face au bâtiment, côté entrée' },
  { type: 'photo', src: cambridgeArriere, alt: 'Maquette imprimée de la résidence Cambridge, façade arrière avec balcons et accès au parking, devant une photo du bâtiment réel', legende: 'Résidence Cambridge : façade arrière et accès au parking' },
  { type: 'photo', src: busteStudio, alt: 'Buste imprimé en 3D d’un homme barbu, finition noir brillant, vu de trois quarts sur fond clair', legende: 'Buste portrait, vue de trois quarts' },
  { type: 'photo', src: aladdins, alt: 'Présentoir à montres personnalisé surmonté d’une figurine, plaque gravée', legende: 'Présentoir à montres personnalisé' },
  { type: 'photo', src: echecsPlateau, alt: 'Jeu d’échecs complet en résine grise disposé sur un plateau en verre', legende: 'L’échiquier complet' },
  { type: 'photo', src: piecesResine, alt: 'Trois queues à écailles et pointes et un socle à gueule ouverte, imprimés en résine grise', legende: 'Pièces organiques en résine' },
  { type: 'photo', src: plaquesQr, alt: 'Deux plaques imprimées avec QR code en relief', legende: 'Plaques QR code en relief' },
  { type: 'video', mp4: '/videos/atelier/masque-sculpture-zbrush.mp4', poster: '/videos/atelier/masque-sculpture-zbrush.jpg', alt: 'Vidéo du masque en cours de sculpture dans ZBrush, ajusté sur le scan 3D d’un visage', legende: 'Le même masque, sculpté sur un scan de visage' },
  { type: 'photo', src: mosqueeBrunei, alt: 'Maquette imprimée de la mosquée Omar Ali Saifuddien, coupole dorée et barque royale', legende: 'Maquette de la mosquée Omar Ali Saifuddien' },
  { type: 'photo', src: chatArticule, alt: 'Chat articulé imprimé en filament aux reflets cuivrés, tenu en main', legende: 'Chat articulé, filament cuivré' },
  { type: 'photo', src: dioramaOrganique, alt: 'Socle de diorama organique imprimé en résine grise, épines et sphères', legende: 'Socle de diorama organique' },
  { type: 'photo', src: potsOursinSuspendus, alt: 'Deux pots oursins suspendus, rose et bleu, avec des plantes retombantes', legende: 'Pots oursins suspendus, en situation' },
  { type: 'photo', src: plaqueRelief, alt: 'Plaque sculptée en relief organique imprimée en résine grise, posée sur un tapis de découpe', legende: 'Plaque sculptée en relief, résine' },
];

/** Version mobile de « En vrai, à l'atelier » : les médias liés entre eux, regroupés par projet (repérés par leur légende). */
export const GROUPES_ATELIER: { titre: string; legendes: string[] }[] = [
  { titre: 'Pignon d’aspirateur robot', legendes: ['Pignon d’aspirateur robot : l’original usé, la pièce refaite'] },
  { titre: 'Buste portrait', legendes: ['Buste portrait, finition noir brillant', 'Buste portrait, vue de trois quarts'] },
  { titre: 'Masque sur mesure', legendes: ['Masque imprimé, finition noir brillant', 'À l’atelier : sculpture d’un masque', 'Le même masque, sculpté sur un scan de visage'] },
  { titre: 'Golden Reaper', legendes: ['Golden Reaper, résine translucide', 'Golden Reaper : dans l’imprimante', 'Golden Reaper : détail du visage et de l’armure', 'Golden Reaper sur son socle'] },
  { titre: 'Maquettes de mosquées', legendes: ['Maquette de la mosquée Hassan II', 'Maquette de la mosquée Omar Ali Saifuddien'] },
  { titre: 'Pots oursins', legendes: ['Pots oursins, brut et peint', 'Pots oursins suspendus, en situation'] },
  { titre: 'Jeu d’échecs', legendes: ['Jeu d’échecs en résine', 'L’échiquier complet'] },
  { titre: 'Sculptures organiques', legendes: ['Sculpture organique ajourée, résine', 'Pièce organique, détail des écailles', 'Pièces organiques en résine', 'Socle de diorama organique', 'Plaque sculptée en relief, résine'] },
  { titre: 'Support d’écran pour platine', legendes: ['Support d’écran pour platine : l’ordinateur et la ventilation intégrés', 'Ce qui est intégré dans le boîtier (mise en situation)', 'Le boîtier imprimé, avant montage', 'Vue de dessus : découpes de ventilation et nom gravé'] },
  { titre: 'Maquette de la résidence Cambridge', legendes: ['Résidence Cambridge : la maquette face au bâtiment, côté entrée', 'Résidence Cambridge : façade arrière et accès au parking'] },
  { titre: 'Maquette de conteneur', legendes: ['Maquette de conteneur, version brute', 'Maquette de conteneur, version finie'] },
  { titre: 'Objets personnalisés', legendes: ['Trophée sur mesure pour une agence', 'Présentoir à montres personnalisé', 'Plaques QR code en relief'] },
  { titre: 'Pièces techniques et figurines', legendes: ['Adaptateur de crosse pliante', 'Chat articulé, filament cuivré'] },
];
