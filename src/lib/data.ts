export const siteConfig = {
  name: "Amelot 1",
  title: "Le Conseil Syndical de Amelot 1",
  tagline: "Une copropriété est un petit village...",
  subtagline: "Apprenons à nous connaître et à échanger les informations importantes qui nous permettront de mieux vivre ensemble...",
  description:
    "Ce blog a pour vocation de faire le lien entre le conseil syndical et les habitants de l'immeuble, qu'ils soient copropriétaires ou locataires. Vous retrouverez ici les dernières informations concernant la vie de la copropriété.",
  contactEmail: "info@amelot1.fr",
  address: "14-18 Rue Amelot, 75011 Paris",
  copyright: "© 2021 Le conseil syndical de Amelot1",
};

export const members = [
  { name: "Michel Levenok", email: "levenok@amelot1.fr", role: "Président" },
  { name: "Arlen Nichanian", email: "arlen.nichanian1@gmail.com", role: "Titulaire" },
  { name: "Aida Vasquez", email: "aidabcv@gmail.com", role: "Titulaire" },
  { name: "Daniel Valiant", email: "daniel.valiant@free.fr", role: "Titulaire" },
  { name: "Dominique Briet", email: "dbriet@yahoo.fr", role: "Titulaire" },
  { name: "Annie Lefranc", email: "annie.lefranc@gmail.com", role: "Titulaire" },
  { name: "Philippe Mugnier-Été", email: "filimug@gmail.com", role: "Titulaire" },
  { name: "Pierre-Maxime Henot", email: "pmhenot@gmail.com", role: "Suppléant" },
  { name: "Francis Pichet", email: "francis.pichet@live.fr", role: "Suppléant" },
  { name: "Philippe Belloir", email: "belloir.philippe@orange.fr", role: "Suppléant" },
  { name: "Jean Pierre Thebault", email: "aurjptebo@yahoo.fr", role: "Suppléant" },
  { name: "Christina Pinelo", email: "pinelo.cristina@live.com", role: "Gardienne" },
];

export type Category =
  | "Travaux"
  | "Municipalité"
  | "Études"
  | "Archive"
  | "Communications du syndic"
  | "On en parle";

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  categories: Category[];
  tags: string[];
  content: string;
  image?: string;
  downloads?: { label: string; url: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "rapport-intervention-2024",
    title: "Rapport d'intervention du 8 avril 2024",
    date: "2026-03-31",
    author: "Virginie",
    excerpt:
      "Présences d'épaufrures bétons sur l'ensemble de la résidence. La façade avant au-dessus du jardin est la plus touchée.",
    categories: ["Archive", "Études", "Travaux"],
    tags: ["façade", "Travaux"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop",
    downloads: [{ label: "Compte rendu sondage (PDF)", url: "#" }],
    content: `Constats d'intervention : présences d'épaufrures bétons sur l'ensemble de la résidence, la façade avant au-dessus du jardin est la plus touchée. Les épaufrures sont de tailles faibles à modérées et ne présentent pas de danger pour la stabilité des ouvrages comme les balcons.

Causes des désordres

Ces épaufrures sont dû à la corrosion des armatures métalliques contenue dans le béton. La corrosion entraine un gonflement de l'acier ce qui engendre l'éclatement des bétons. L'oxydation de ces aciers est dû à des défauts d'étanchéité :
- Peinture de façade vieillissante
- Fissuration causant des infiltrations
- Défaut d'étanchéité sur les balcons
- Épaisseur de recouvrement des aciers pas assez importante

Travaux à envisager

Afin d'éviter la propagation des désordres, une réfection en mesure conservatoire rapide est conseillée. En effet, l'intervention a permis de régler le problème de sécurité lié à la chute de morceaux de béton.

En revanche, malgré l'application d'un primaire antirouille sur les aciers, les bétons ne sont plus protégés par un revêtement de façade (peinture), et l'humidité va pouvoir progressivement pénétrer dans les premiers centimètres des bétons mis à nu.

À court et moyen terme, il est recommandé de :
- Vérifier et, si nécessaire, reprendre les traitements d'imperméabilisation des balcons
- Rafraîchir les revêtements de façade sur les zones en béton pour protéger contre les infiltrations d'humidité`,
  },
  {
    id: "toits-espace-utile",
    title: "« Les toits sont un espace utile dont on ne peut plus se priver »",
    date: "2025-10-01",
    author: "Virginie",
    excerpt:
      "Emmanuel Grégoire veut créer un réseau de toits partagés à Paris. Avec 32 millions de m² de toitures, le potentiel est énorme.",
    categories: ["Municipalité", "On en parle"],
    tags: ["Municipalité", "toit-terrasse"],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
    content: `Source : Le Grand Parisien, 23 septembre 2025 — Par Alexis Bisson

MUNICIPALES 2026 — Aires de jeux, de pique-nique… S'il est élu maire de la capitale, Emmanuel Grégoire (PS) veut aménager les toitures. Avec une surface de 32 millions de mètres carrés, le potentiel est énorme.

Dans une campagne municipale, il convient parfois de prendre un peu de hauteur. En ce chaud vendredi après-midi de septembre, le candidat (PS) Emmanuel Grégoire a donné rendez-vous à son équipe sur les toits de la Ferme de quartier de la Salamandre, dans le XXe. Ici sur les toitures des immeubles poussent depuis 2022 tomates, carottes, pommes de terre ou encore haricots verts à destination des habitants du quartier.

Solaire, végétalisation, agriculture

Il faut dire que le terrain de jeu est immense : selon l'Atelier parisien d'urbanisme (Apur), la plus grande ville de France compte quelque 32 millions de mètres carrés de toits, soit 128 000 toitures « renseignées ». Un espace très largement sous-exploité, estime l'Apur : les toits de Paris comptent 3 500 toitures végétalisées de plus de 100 m² et 654 toitures dotées d'une installation solaire de production d'énergie.

L'Apur a par ailleurs dénombré 24 000 toitures comportant une surface plate d'au moins 50 m² dont 2 100 avec au moins 200 m² de surface « plate » qui présentent un très fort potentiel pour accueillir des projets d'installations solaires, de végétalisation ou d'agriculture urbaine.

Des rooftops publics

« Avec cette activation des toits, nous ferons en sorte que ces 32 millions de mètres carrés soient pleinement utiles », insiste Emmanuel Grégoire. Utiles en production d'agriculture urbaine, en production énergétique, mais aussi comme espace partagé, accessibles. Le candidat imagine ainsi des lieux où se développeraient des activités sociales et ludiques, pour les familles, des rooftops publics où on puisse aller pique-niquer, avec des aires de jeux, des activités associatives, sportives…

Adieu le zinc ?

Dans sa reconquête des toits, le candidat socialiste veut aussi s'attaquer à ce qui a fait leur renommée : le zinc. « Un matériau qui a fait l'esthétique de Paris, mais il est aujourd'hui l'un des moins adaptés ». Non seulement il offre de faibles performances en matière d'isolation, mais il accentue les effets des vagues de chaleur, de plus en plus fréquentes dans la capitale.`,
  },
  {
    id: "fete-des-voisins-2024",
    title: "Fête des voisins",
    date: "2024-06-05",
    author: "Virginie",
    excerpt:
      "Retour sur notre moment de convivialité annuel. Merci à tous les participants pour ce bel échange entre voisins.",
    categories: ["On en parle"],
    tags: ["fête des voisins", "Voisins"],
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop",
    content: `La fête des voisins s'est tenue le 5 juin 2024 au sein de notre résidence. Ce moment de convivialité a réuni copropriétaires et locataires dans une ambiance chaleureuse et festive.

Au programme de cette belle soirée : partage de mets et boissons apportés par chacun, musique, jeux et surtout de nombreuses discussions entre voisins qui, parfois, se croisent sans vraiment se connaître.

Cet événement annuel est l'occasion parfaite de renforcer les liens au sein de notre communauté et de rappeler que vivre en copropriété, c'est avant tout vivre ensemble. L'esprit de « petit village » est bien présent.

Merci à tous les participants pour leur bonne humeur et leur implication. Nous espérons vous retrouver encore plus nombreux l'année prochaine !`,
  },
  {
    id: "dpe-dtg-telecharger",
    title: "DPE & DTG à télécharger",
    date: "2024-05-27",
    author: "Virginie",
    excerpt:
      "Les documents relatifs au Diagnostic de Performance Énergétique et au Diagnostic Technique Global sont disponibles au téléchargement.",
    categories: ["On en parle", "Travaux"],
    tags: ["DPE", "DTG", "énergie"],
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop",
    downloads: [
      { label: "DPE Collectif (PDF)", url: "https://amelot1.fr/docs/DPE.pdf" },
      { label: "Diagnostic Technique Global (PDF)", url: "https://amelot1.fr/docs/DTG.pdf" },
    ],
    content: `Télécharger DPE et DTG

Le Diagnostic de Performance Énergétique (DPE) collectif et le Diagnostic Technique Global (DTG) de notre résidence sont désormais disponibles au téléchargement.

Ces documents sont essentiels pour comprendre :
- La performance énergétique de l'immeuble
- Les travaux à envisager pour améliorer l'efficacité énergétique
- L'état général du bâtiment et les interventions nécessaires à moyen et long terme

Nous vous invitons à prendre connaissance de ces rapports afin d'être pleinement informés lors des prochaines assemblées générales où ces sujets seront abordés.

Pour toute question concernant ces documents, n'hésitez pas à contacter le conseil syndical à l'adresse info@amelot1.fr.`,
  },
  {
    id: "info-kgs-prestige",
    title: "Info de KGS Prestige",
    date: "2024-05-27",
    author: "Virginie",
    excerpt:
      "Réfection des dispositifs d'accès de la résidence. Mise en service le mardi 11 juin 2024. Récupérez vos badges auprès de la gardienne.",
    categories: ["Communications du syndic", "On en parle"],
    tags: ["Portail"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop",
    content: `TRÈS IMPORTANT : 14-18 RUE AMELOT — 75011 PARIS

RÉFECTION DES DISPOSITIFS D'ACCÈS DE LA RÉSIDENCE

Madame, Mademoiselle, Monsieur,

Nous vous informons que le dispositif d'accès à la résidence sera mis en service le MARDI 11 JUIN 2024.

Il est donc indispensable que les badges soient récupérés avant l'intervention auprès de la gardienne, Madame PINELO.

Par ailleurs, dans le cadre de ce chantier, les ascenseurs seront mis à l'arrêt de 10h30 à 13h00.

Nous remercions les copropriétaires bailleurs de bien vouloir informer RAPIDEMENT leurs locataires de ce changement.

Nous vous prions de croire, Madame, Mademoiselle, Monsieur, à nos plus sincères salutations.

Paris, le 23 Mai 2024
Alain SAAL`,
  },
  {
    id: "intervention-cordistes-2024",
    title: "Intervention des cordistes",
    date: "2024-04-02",
    author: "Virginie",
    excerpt:
      "Purge en façade par des cordistes. Travaux de sécurisation et d'entretien de la façade de la résidence.",
    categories: ["Travaux"],
    tags: ["Passage", "Travaux"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop",
    content: `Purge en façade par des cordistes

Dans le cadre de la maintenance et de la sécurisation de notre résidence, une équipe de cordistes est intervenue les 29 mars 2024 pour procéder à la purge de la façade.

Cette intervention consistait à :
- Inspecter l'ensemble de la façade depuis les hauteurs
- Retirer les éléments de béton instables ou détachés
- Identifier les zones nécessitant des travaux de réfection plus importants

Les cordistes, spécialistes des travaux en hauteur, ont pu accéder à des zones difficiles d'accès sans nécessiter d'échafaudage complet, ce qui a permis une intervention plus rapide et moins coûteuse.

Cette intervention s'inscrit dans le cadre du programme de maintenance préventive de notre copropriété et fait suite aux recommandations du rapport d'audit de la façade.`,
  },
  {
    id: "dark-stores-gouvernement",
    title: "Objet: Les Echos First – dark stores",
    date: "2022-09-09",
    author: "Virginie",
    excerpt:
      "Le gouvernement encadre sévèrement les implantations des « dark stores ». Les maires obtiennent le pouvoir de réglementation.",
    categories: ["Archive"],
    tags: ["Autorisation", "Gorillas", "Passage"],
    image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?q=80&w=2070&auto=format&fit=crop",
    content: `Le gouvernement encadre sévèrement les implantations des « dark stores »

L'exécutif a décidé de lever le flou autour du statut des locaux utilisés par les acteurs de la livraison de courses ultra rapide. Il s'agit bien d'entrepôts et non de commerces, même s'ils sont dotés d'un point de retrait des colis.

Le pouvoir aux maires

Les dark stores (entrepôts des services de livraison rapide comme Getir, Gorillas, Flink, etc.) sont désormais classifiés comme entrepôts et non comme commerces de détail. Les maires obtiennent ainsi le pouvoir de réglementer leur implantation via les Plans Locaux d'Urbanisme (PLU).

Un secteur déjà fragile

La livraison ultra-rapide reste marginale en France, générant environ 224 millions d'euros par an, l'équivalent d'un grand hypermarché. Le secteur est principalement parisien mais s'étend progressivement à Lyon, Nantes et Bordeaux.`,
  },
  {
    id: "circulation-jours-marche",
    title: "Circulation interdite les jours de marché",
    date: "2022-08-27",
    author: "Virginie",
    excerpt:
      "À titre expérimental, la circulation boulevard Richard Lenoir sera interdite les jours de marché et le sens rue Amelot inversé.",
    categories: ["Archive", "Municipalité"],
    tags: ["Circulation"],
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2070&auto=format&fit=crop",
    content: `Circulation interdite les jours de marché

À titre expérimental, la circulation boulevard Richard Lenoir sera dorénavant interdite à partir de la rue Saint Sabin les jours de marché et le sens de circulation rue Amelot inversé entre la rue du Chemin Vert et le boulevard Richard Lenoir.

Qu'en pensez-vous ? Avez-vous l'impression que la rue est plus calme ? Ou au contraire plus encombrée ?

Commentaire de Levenok (27/08/2022) :
Depuis fin août, je n'ai pas vu ou entendu d'embouteillage dans la rue Amelot en face du 14 et 18. Peut-être est-ce grâce à l'inversion de sens de cette portion de route, car les chauffeurs ne peuvent plus la prendre pour éviter la circulation, entre autres lors des jours de marché.`,
  },
  {
    id: "rapport-airpur",
    title: "Rapport d'intervention d'AirPur",
    date: "2022-06-13",
    author: "Virginie",
    excerpt:
      "Rapport d'inspection de ventilation AirPur. Plusieurs hottes mal connectées aux systèmes de ventilation ont été identifiées.",
    categories: ["Études", "On en parle"],
    tags: ["hotte", "ventilation"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop",
    content: `Rapport d'intervention d'AirPur — Ventilation et hottes

Suite à l'inspection réalisée par AirPur, voici les principales conclusions concernant les systèmes de ventilation de notre résidence :

Constats

- Plusieurs hottes sont mal connectées aux systèmes de ventilation
- Des grilles de ventilation sont condamnées par des meubles ou des faux plafonds
- L'évacuation vers un conduit collectif VMC est interdite (risque de déséquilibre et de propagation de gaz toxiques)

Réglementation applicable

- L'évacuation vers l'extérieur ou via des conduits naturels individuels est autorisée sous conditions spécifiques
- L'évacuation vers un réseau de VMC collectif est formellement interdite (décret du 24 mars 1982)
- Les hottes à recyclage (avec filtre à charbon) sont autorisées si la réglementation est respectée

Recommandations

Chaque copropriétaire est invité à vérifier que :
1. Sa hotte est correctement raccordée au bon type de conduit
2. Les grilles de ventilation de son appartement ne sont pas obstruées
3. Toute modification du système de ventilation est soumise à autorisation préalable`,
  },
  {
    id: "casino-gorillas",
    title: "Casino s'allie à l'allemand Gorillas",
    date: "2022-05-23",
    author: "Virginie",
    excerpt:
      "Le groupe Casino donne accès aux produits Monoprix sur la plateforme Gorillas pour des livraisons en quelques minutes.",
    categories: ["Archive"],
    tags: ["Gorillas", "Passage"],
    image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?q=80&w=2070&auto=format&fit=crop",
    content: `Casino s'allie à l'allemand Gorillas

Le groupe Casino donne accès aux produits de marques nationales et de marque Monoprix aux clients de la plateforme Gorillas qui seront livrés en quelques minutes, à Paris, Lille, Bordeaux, Lyon et Nice.

— Pierre Guionin, directeur général de Gorillas France

Cette alliance entre Casino et Gorillas s'inscrit dans le développement du marché de la livraison ultra-rapide de courses à domicile. Le dark store situé dans notre quartier (rue Amelot) est directement concerné par ce partenariat commercial.`,
  },
  {
    id: "audit-immeuble",
    title: "Audit de l'immeuble",
    date: "2022-05-20",
    author: "Virginie",
    excerpt:
      "Retrouvez tous les documents concernant les études en cours par l'architecte de l'immeuble, Eric LOCICERO.",
    categories: ["Études"],
    tags: ["Autorisation", "Etanchéité", "Travaux"],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
    content: `Audit de l'immeuble

Retrouvez tous les documents concernant les études en cours par l'architecte de l'immeuble, Eric LOCICERO, sur locicero.amelot1.fr.

Vous y trouverez en particulier :
- Les diagnostics d'étanchéité
- Le cahier des charges destiné aux copropriétaires souhaitant réaliser des travaux

Ces documents constituent la base de référence pour tous les travaux envisagés dans les années à venir. Il est important que chaque copropriétaire en prenne connaissance, notamment avant toute assemblée générale traitant de ces sujets.

Pour tout renseignement complémentaire, contactez le conseil syndical à info@amelot1.fr.`,
  },
  {
    id: "le-portail",
    title: "Le portail",
    date: "2021-09-17",
    author: "Virginie",
    excerpt:
      "L'installation du portail de la résidence. Travaux réalisés en avril et juillet 2021 pour améliorer la sécurité de l'accès.",
    categories: ["Travaux"],
    tags: ["Passage", "Portail", "Travaux"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop",
    content: `L'installation du portail

Dans le cadre de l'amélioration de la sécurité de notre résidence, un nouveau portail a été installé à l'entrée du 14-18 Rue Amelot.

Les travaux se sont déroulés en deux phases :
- Phase 1 (16 avril 2021) : Installation de la structure et des mécanismes du portail
- Phase 2 (27 juillet 2021) : Finalisation et mise en service définitive

Ce portail motorisé permet de contrôler efficacement les accès à la résidence tout en facilitant la vie quotidienne des résidents grâce à un système de badges électroniques.

Les badges sont disponibles auprès de la gardienne, Madame PINELO.`,
  },
  {
    id: "punaises-de-lit",
    title: "Punaises de lit",
    date: "2021-09-17",
    author: "Virginie",
    excerpt:
      "En notre qualité de syndic, nous vous informons de la présence de punaises de lit dans certains appartements et des mesures à prendre.",
    categories: ["Communications du syndic"],
    tags: ["Syndic", "Voisins"],
    image: "https://images.unsplash.com/photo-1631216516957-39b7e8a1e0b3?q=80&w=2070&auto=format&fit=crop",
    content: `Punaises de lit — Information et procédure de traitement

En notre qualité de syndic de votre ensemble immobilier, nous vous informons que nous avons été alertés de la présence de punaises de lit dans certains appartements.

Comment sont-elles introduites ?

Les punaises de lit sont fréquemment amenées de l'extérieur par le biais de vêtements, bagages, livres et autres objets. Elles se nourrissent du sang des résidents pendant le sommeil et se multiplient rapidement.

Procédure de traitement

1. Acheter le produit P20 anti-punaises de lit dans des magasins spécialisés
2. Appliquer le produit sur les canapés, cadres de lit, matelas, sols, fenêtres, plinthes ; fermer portes et fenêtres pendant 4 heures
3. Ventiler soigneusement et laver tous les textiles à 60°C
4. Jeter les sacs d'aspirateur dans des sacs plastique fermés hermétiquement
5. Répéter le traitement 15 jours plus tard pour éliminer les larves
6. Traiter également le contenu des caves si nécessaire

En cas d'urgence, les résidents doivent contacter les propriétaires ou des sociétés spécialisées.`,
  },
];

export const categories: Category[] = [
  "Travaux",
  "Municipalité",
  "Études",
  "Archive",
  "Communications du syndic",
  "On en parle",
];

export const tags = [
  "Autorisation", "Circulation", "DPE", "DTG", "Etanchéité", "façade",
  "fête des voisins", "Gorillas", "hotte", "Municipalité", "Passage",
  "Portail", "Syndic", "toit-terrasse", "Travaux", "ventilation", "Voisins", "énergie",
];

export const archiveMonths = [
  "Mars 2026", "Octobre 2025", "Juin 2024", "Mai 2024", "Avril 2024",
  "Septembre 2022", "Août 2022", "Juin 2022", "Mai 2022", "Septembre 2021",
];
