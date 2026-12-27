// All homepage copy lives here, English and French side by side.
const content = {
  en: {
    nav: { work: 'Work', about: 'About', background: 'Background', contact: 'Say hi' },
    hero: {
      line: 'I build the software small businesses actually run on.',
      sub: "By day I lead AI work at a private company. On the side I build tools for businesses that run on appointments, custom orders and service calls.",
      cta: 'See the work',
      cv: 'View CV',
    },
    workTitle: 'Work',
    demoData: 'Demo data',
    projects: {
      dini: {
        name: 'DiNiTracker',
        type: 'In daily use at DiNi Wigs',
        desc: 'DiNi Wigs makes, customizes and repairs wigs across three locations in the US and Israel. I replaced their aging system with one I designed and built from scratch. It follows every order from consultation, through each production room, to payment and pickup.',
        points: [
          ['Production tracking', 'Every wig has a room, a task and a due date, so staff can see where an order is without calling around.'],
          ['Payments', 'Clover terminals, saved cards and pay-by-text links, tied to the order they belong to.'],
          ['Appointments', 'Day, week and month calendars by stylist and location, with a waitlist and customer messaging.'],
        ],
        gallery: 'View screenshots',
        site: 'Visit diniwigs.com',
      },
      hvac: {
        name: 'KNE HVAC',
        type: "Live on KNE's business line",
        desc: 'An AI voice agent answers the phone for a heating and cooling company in the South Carolina Lowcountry. It recognizes returning customers, books appointments and transfers emergencies to the on-call technician. Behind it is a full CRM I built for the same business.',
        points: [
          ['Voice agent', 'Checks real availability, books the visit and logs the call with its transcript.'],
          ['Field service', 'Jobs, equipment history, maintenance reports, and technician suggestions based on distance and availability.'],
          ['Quote to paid', 'Customers accept quotes online, and Stripe invoices update the job when they pay.'],
          ['In progress', 'A technician mobile app with AI photo diagnosis.'],
        ],
        site: 'Visit knehvac.com',
      },
    },
    quotesTitle: 'What people say',
    aboutTitle: 'About',
    about: [
      "I'm Gab, a full-stack engineer living in the South Carolina Lowcountry. I like the unglamorous software: the screen someone at the front desk has open all day.",
      "I started in enterprise consulting at Capgemini, then went independent and learned how much a small business can do with one system that fits the way it already works.",
      "My day job is in AI and most of it is under NDA, so what you see here is my independent work.",
    ],
    toolsTitle: 'What I work with',
    tools: [
      ['Frontend', 'React, TypeScript, React Native, Expo'],
      ['Backend', 'Node.js, Express, C# / ASP.NET, Python'],
      ['Data and cloud', 'SQL Server, Postgres, MySQL, Azure, AWS'],
      ['AI and integrations', 'OpenAI, VAPI voice, Stripe, Clover, Shopify'],
    ],
    backgroundTitle: 'Background',
    background: [
      ['2026 — Present', 'AI lead', 'Private company', 'Full-time role. Details are under NDA.'],
      ['2024 — Present', 'Independent engineer', 'DiNi Wigs, KNE HVAC', 'Design, build and run the systems above.'],
      ['2024', 'Data engineer, contract', 'OscarSoles', 'Connected GOAT, Shopify and Poizon into one inventory pipeline.'],
      ['2022 — 2024', 'Technology analyst', 'Capgemini', 'Cloud infrastructure for BNY Mellon and data pipelines and reporting for Vanguard, as part of client teams.'],
    ],
    certs: 'AWS Solutions Architect Associate, AWS Cloud Practitioner, Daml Fundamentals. B.S. in Computer Science and Technology, University of South Carolina.',
    contact: {
      title: 'Say hi',
      intro: "I'm not job hunting. But if you run a shop on appointments or custom orders and half of it lives in spreadsheets and sticky notes, I'd love to hear how it works. Those conversations shape what I build next.",
      name: 'Name', email: 'Email', message: 'Message', send: 'Send', sending: 'Sending',
      ok: 'Got it, thanks. I read everything that comes in.',
      fail: "That didn't send. Please email me instead:",
    },
    close: 'Close', prev: 'Previous screenshot', next: 'Next screenshot', switchTo: 'Passer en français',
  },
  fr: {
    nav: { work: 'Projets', about: 'À propos', background: 'Parcours', contact: 'Écrivez-moi' },
    hero: {
      line: 'Je crée les logiciels qui font tourner les petites entreprises.',
      sub: "Le jour, je dirige des projets d'IA dans une entreprise privée. À côté, je crée des outils pour les entreprises qui vivent de rendez-vous, de commandes sur mesure et d'interventions.",
      cta: 'Voir les projets',
      cv: 'Voir le CV',
    },
    workTitle: 'Projets',
    demoData: 'Données de démonstration',
    projects: {
      dini: {
        name: 'DiNiTracker',
        type: 'Utilisé chaque jour chez DiNi Wigs',
        desc: "DiNi Wigs fabrique, personnalise et répare des perruques sur trois sites, aux États-Unis et en Israël. J'ai remplacé leur ancien système par un nouveau, conçu et développé de zéro. Il suit chaque commande, de la consultation au paiement et au retrait, en passant par chaque atelier.",
        points: [
          ['Suivi de production', "Chaque perruque a un atelier, une tâche et une échéance : l'équipe sait où en est une commande sans passer d'appels."],
          ['Paiements', 'Terminaux Clover, cartes enregistrées et liens de paiement par SMS, rattachés à la bonne commande.'],
          ['Rendez-vous', "Calendriers par jour, semaine et mois, par styliste et par site, avec liste d'attente et messagerie client."],
        ],
        gallery: "Voir les captures d'écran",
        site: 'Visiter diniwigs.com',
      },
      hvac: {
        name: 'KNE HVAC',
        type: "En service sur la ligne de l'entreprise",
        desc: "Un agent vocal IA répond au téléphone d'une entreprise de chauffage et climatisation en Caroline du Sud. Il reconnaît les clients, prend les rendez-vous et transfère les urgences au technicien d'astreinte. Derrière, un CRM complet que j'ai développé pour la même entreprise.",
        points: [
          ['Agent vocal', "Vérifie les disponibilités réelles, réserve la visite et enregistre l'appel avec sa transcription."],
          ['Interventions', "Travaux, historique des équipements, rapports d'entretien et suggestions de techniciens selon la distance et la disponibilité."],
          ['Du devis au paiement', 'Le client accepte son devis en ligne, et la facture Stripe met à jour le dossier une fois payée.'],
          ['En cours', 'Une application mobile pour techniciens avec diagnostic photo par IA.'],
        ],
        site: 'Visiter knehvac.com',
      },
    },
    quotesTitle: 'Témoignages',
    aboutTitle: 'À propos',
    about: [
      "Je suis Gab, ingénieure full-stack installée en Caroline du Sud. J'aime les logiciels sans glamour : l'écran que quelqu'un garde ouvert toute la journée à l'accueil.",
      "J'ai commencé dans le conseil chez Capgemini, puis je me suis lancée en indépendante. J'y ai appris tout ce qu'une petite entreprise peut faire avec un système adapté à sa façon de travailler.",
      "Mon poste actuel est dans l'IA et presque tout est couvert par un accord de confidentialité. Ce que vous voyez ici est mon travail indépendant.",
    ],
    toolsTitle: 'Mes outils',
    tools: [
      ['Frontend', 'React, TypeScript, React Native, Expo'],
      ['Backend', 'Node.js, Express, C# / ASP.NET, Python'],
      ['Données et cloud', 'SQL Server, Postgres, MySQL, Azure, AWS'],
      ['IA et intégrations', 'OpenAI, VAPI (voix), Stripe, Clover, Shopify'],
    ],
    backgroundTitle: 'Parcours',
    background: [
      ["2026 — Aujourd'hui", 'Responsable IA', 'Entreprise privée', 'Poste à temps plein, sous accord de confidentialité.'],
      ["2024 — Aujourd'hui", 'Ingénieure indépendante', 'DiNi Wigs, KNE HVAC', 'Conception, développement et exploitation des systèmes ci-dessus.'],
      ['2024', 'Ingénieure de données, contrat', 'OscarSoles', "Connexion de GOAT, Shopify et Poizon dans un seul flux d'inventaire."],
      ['2022 — 2024', 'Analyste technologique', 'Capgemini', 'Infrastructure cloud pour BNY Mellon, flux de données et reporting pour Vanguard, au sein des équipes clients.'],
    ],
    certs: 'AWS Solutions Architect Associate, AWS Cloud Practitioner, Daml Fundamentals. Licence en informatique (B.S.), University of South Carolina.',
    contact: {
      title: 'Écrivez-moi',
      intro: "Je ne cherche pas d'emploi. Mais si votre entreprise vit de rendez-vous ou de commandes sur mesure et que la moitié tient dans des tableurs et des post-it, racontez-moi comment ça marche. Ces échanges orientent ce que je crée ensuite.",
      name: 'Nom', email: 'E-mail', message: 'Message', send: 'Envoyer', sending: 'Envoi en cours',
      ok: 'Bien reçu, merci. Je lis tous les messages.',
      fail: "L'envoi a échoué. Écrivez-moi plutôt à :",
    },
    close: 'Fermer', prev: 'Capture précédente', next: 'Capture suivante', switchTo: 'Switch to English',
  },
};

export default content;
