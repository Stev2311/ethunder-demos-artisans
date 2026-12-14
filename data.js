/* Contenu et palettes par métier. bg1 = Clarté (clair), bg2 = Prestige (couleur profonde), bg3 = Nuit */
const NICHES = [
  {
    id: "plombier", metier: "Plombier chauffagiste", court: "Plombiers chauffagistes",
    nom: "Martin Plomberie", ville: "Lyon", base: "Lyon 7e",
    towns: ["Lyon", "Villeurbanne", "Vénissieux", "Oullins", "Bron", "Caluire", "Écully", "Saint-Fons"],
    c: { p: "#0f3d5c", a: "#c8743a", bg1: "#f2f5f7", bg2: "#0e2f47", bg3: "#08131c", ink: "#0d1b26" },
    titres: ["Une fuite ? On arrive dans l'heure.", "La plomberie, faite avec soin.", "Eau chaude, chauffage, sérénité."],
    lead: "Dépannage, salle de bain et chauffe-eau à Lyon et alentours. Un devis clair avant chaque intervention, un chantier rendu propre.",
    chips: ["Dépannage 7j/7", "Devis gratuit"],
    badges: [["7", "j/7", "Dépannage urgent"], ["1", " h", "Délai visé en ville"], ["0", " €", "Devis et déplacement"]],
    services: [
      ["Dépannage et fuites", "Recherche de fuite, débouchage, robinetterie : on intervient vite, même le week-end.", "M8 30c0-8 8-12 8-20 0 8 8 12 8 20a8 8 0 0 1-16 0zM26 26c0-5 5-8 5-13 0 5 5 8 5 13a5 5 0 0 1-10 0z"],
      ["Chauffe-eau", "Remplacement et entretien de chauffe-eau électriques, thermodynamiques et chaudières.", "M12 6h22v34H12zM18 14h10M23 22v10"],
      ["Salle de bain", "Douche à l'italienne, baignoire, meuble vasque : de la pose aux finitions.", "M6 22h34v6a10 10 0 0 1-10 10H16A10 10 0 0 1 6 28zM12 22V10a4 4 0 0 1 8 0"],
      ["Chauffage", "Radiateurs, plancher chauffant et désembouage pour un logement chaud sans gaspiller.", "M8 12h4v26H8zM18 12h4v26h-4zM28 12h4v26h-4zM6 38h32"]
    ],
    besoins: ["Fuite ou dépannage", "Chauffe-eau", "Salle de bain", "Chauffage", "Autre"]
  },
  {
    id: "electricien", metier: "Électricien", court: "Électriciens",
    nom: "Dubois Électricité", ville: "Nantes", base: "Nantes Est",
    towns: ["Nantes", "Rezé", "Saint-Herblain", "Orvault", "Carquefou", "Vertou", "Bouguenais", "Sainte-Luce"],
    c: { p: "#1b2552", a: "#f5b800", bg1: "#f4f4f6", bg2: "#141c40", bg3: "#090b17", ink: "#11152a" },
    titres: ["Le courant passe. Durablement.", "Une installation sûre, à vos normes.", "L'électricité, en toute confiance."],
    lead: "Mise aux normes, rénovation électrique, dépannage et bornes de recharge à Nantes et dans toute l'agglomération.",
    chips: ["Norme NF C 15-100", "Devis sous 24 h"],
    badges: [["24", " h", "Délai de devis"], ["100", " %", "Installations aux normes"], ["0", " €", "Diagnostic sur devis signé"]],
    services: [
      ["Dépannage", "Panne de courant, disjoncteur qui saute, prise qui chauffe : on trouve la cause et on sécurise.", "M26 4 10 26h12l-4 16 18-24H24z"],
      ["Mise aux normes", "Tableau électrique, terre, différentiels : une installation conforme et assurée.", "M8 6h30v34H8zM14 14h6v8h-6zM26 14h6v8h-6zM14 28h18"],
      ["Rénovation complète", "Câblage neuf, prises, éclairage et domotique pour une maison prête pour vingt ans.", "M23 6a11 11 0 0 1 6 20v6H17v-6a11 11 0 0 1 6-20zM18 38h10"],
      ["Bornes de recharge", "Installation de bornes pour véhicule électrique, en maison ou en copropriété.", "M10 8h18v32H10zM28 16h4a4 4 0 0 1 4 4v10a3 3 0 0 0 6 0V14M16 18l-2 6h6l-2 6"]
    ],
    besoins: ["Panne ou dépannage", "Mise aux normes", "Rénovation", "Borne de recharge", "Autre"]
  },
  {
    id: "macon", metier: "Maçon", court: "Maçons",
    nom: "Ferreira Maçonnerie", ville: "Toulouse", base: "Toulouse Nord",
    towns: ["Toulouse", "Blagnac", "Colomiers", "Balma", "L'Union", "Tournefeuille", "Muret", "Castanet"],
    c: { p: "#b5583a", a: "#e9a23b", bg1: "#f5f1ec", bg2: "#3a2118", bg3: "#140c08", ink: "#24150f" },
    titres: ["On bâtit du solide, rang après rang.", "Votre maison, construite pour durer.", "Construire, agrandir, transmettre."],
    lead: "Construction de maison, extension, murs, dalles et rénovation de façade à Toulouse et dans toute la Haute-Garonne.",
    chips: ["Garantie décennale", "Visite de chantier offerte"],
    badges: [["10", " ans", "Garantie décennale"], ["48", " h", "Délai de devis"], ["0", " €", "Visite de chantier"]],
    services: [
      ["Maison neuve", "Fondations, élévation des murs, planchers : le gros œuvre de votre maison, de A à Z.", "M6 22 23 8l17 14M10 20v20h26V20M19 40V28h8v12"],
      ["Extension", "Agrandir sans déménager : pièce en plus, garage, étage, démarches en mairie comprises.", "M6 40V18h20v22M26 26h14v14H26M12 26h8v8h-8z"],
      ["Murs et clôtures", "Murs de clôture, murets et soutènements en parpaing, brique ou pierre.", "M6 14h34M6 24h34M6 34h34M6 14v26h34V14M17 14v10M29 14v10M12 24v10M23 24v10M35 24v10"],
      ["Dalles et terrasses", "Dalle béton, chape, terrasse et allée, coulées et finies dans les règles.", "M4 32l10-10h28l-10 10zM4 32v6h28v-6M32 38l10-10v-6"]
    ],
    besoins: ["Maison neuve", "Extension", "Mur ou clôture", "Dalle ou terrasse", "Autre"]
  },
  {
    id: "peintre", metier: "Peintre en bâtiment", court: "Peintres",
    nom: "Atelier Leroy Peinture", ville: "Lille", base: "Lille centre",
    towns: ["Lille", "Roubaix", "Tourcoing", "Villeneuve-d'Ascq", "Marcq-en-Barœul", "Lambersart", "La Madeleine", "Wasquehal"],
    c: { p: "#1f4d43", a: "#ff7a59", bg1: "#f3f2ef", bg2: "#173b33", bg3: "#0a1613", ink: "#14241f" },
    titres: ["Des murs qui changent tout.", "Peinture nette, finitions soignées.", "La couleur, posée avec soin."],
    lead: "Peinture intérieure et extérieure, papier peint et ravalement de façade à Lille et dans toute la métropole.",
    chips: ["Chantier protégé", "Conseil couleurs offert"],
    badges: [["72", " h", "Délai de devis"], ["2", " couches", "Sur chaque mur"], ["0", " €", "Conseil couleurs"]],
    services: [
      ["Peinture intérieure", "Murs, plafonds, boiseries : préparation des supports et deux couches, sans traces.", "M8 8h26v10H8zM34 13h4v12H21v6M19 31h4v10h-4z"],
      ["Façades", "Ravalement, nettoyage et peinture de façade pour protéger et embellir la maison.", "M6 40V16l17-10 17 10v24zM14 22h6v6h-6zM26 22h6v6h-6zM18 40v-8h10v8"],
      ["Papier peint et enduits", "Papier peint, toile de verre, enduits décoratifs et béton ciré.", "M10 6h20v34H10zM30 10h6v26h-6M16 14v18"],
      ["Sols et finitions", "Peinture de sols, vernis, lasures et petites réparations avant mise en peinture.", "M6 34h34M10 34V20h26v14M16 20v-6h14v6"]
    ],
    besoins: ["Peinture intérieure", "Façade", "Papier peint", "Sols", "Autre"]
  },
  {
    id: "menuisier", metier: "Menuisier", court: "Menuisiers",
    nom: "Bois & Fils Menuiserie", ville: "Bordeaux", base: "Bordeaux Bastide",
    towns: ["Bordeaux", "Mérignac", "Pessac", "Talence", "Bègles", "Le Bouscat", "Cenon", "Lormont"],
    c: { p: "#2d4a3e", a: "#d9a25f", bg1: "#f3f2ee", bg2: "#1f3329", bg3: "#0c1410", ink: "#17231d" },
    titres: ["Le bois, taillé sur mesure.", "Menuiserie fine, pensée pour durer.", "Fait main, fait pour vous."],
    lead: "Fenêtres, portes, escaliers, placards et agencements sur mesure à Bordeaux et dans toute la Gironde.",
    chips: ["Fabriqué à l'atelier", "Prise de cotes offerte"],
    badges: [["72", " h", "Délai de devis"], ["100", " %", "Sur mesure"], ["0", " €", "Prise de cotes"]],
    services: [
      ["Fenêtres et portes", "Pose et remplacement de fenêtres, portes d'entrée et volets, en bois, alu ou PVC.", "M10 6h26v34H10zM23 6v34M10 23h26"],
      ["Escaliers", "Escaliers droits, quart tournant ou suspendus, dessinés pour votre espace.", "M6 40h8v-8h8v-8h8v-8h8V8h2"],
      ["Placards et dressings", "Rangements sur mesure qui utilisent chaque centimètre, sous-pente comprise.", "M8 6h30v34H8zM23 6v34M19 22v4M27 22v4"],
      ["Agencement", "Cuisines, bibliothèques et parquets posés avec des finitions d'ébéniste.", "M6 18h34M6 30h34M6 6h34v34H6zM18 6v34"]
    ],
    besoins: ["Fenêtre ou porte", "Escalier", "Placard ou dressing", "Agencement", "Autre"]
  }
];
