function appAsset(id, file) {
  return "assets/apps/" + id + "/" + file;
}

const GIST_SOURCES = [
  { id: "esama", gistId: "0250417d63c891faf03a52909d6010e4", file: "e_sama_admin_sync.json" },
  { id: "velora", gistId: "b806e5a54d4cf1a24b23ce2bfc4c5116", file: "velora_admin_sync.json" }
];

const REMOTE_CONFIGS = [
  { id: "esama", url: "https://gist.githubusercontent.com/Sama-ndari/d37c77064385b9600f7c946830a7aa5f/raw/e_sama_config.json" },
  { id: "velora", url: "https://gist.githubusercontent.com/Sama-ndari/55d00b35530e4695d35cde0edcc6e5d5/raw/velora_config.json" }
];

const APPS = [
  {
    id: "esama",
    name: "ESama",
    tagline: "Trilingual Business Management & POS",
    tagline_fr: "Gestion Business Trilingue & POS",
    hook: "Run your shop from your phone",
    hook_fr: "Tenez votre commerce depuis le téléphone",
    offer: "License, 1-week free trial",
    offer_fr: "Licence, 1 semaine d’essai gratuit",
    door: appAsset("esama", "screenshots/esama-pos.webp"),
    doors: [appAsset("esama", "screenshots/esama-dashboard.webp"), appAsset("esama", "screenshots/esama-pos.webp"), appAsset("esama", "screenshots/esama-reports.webp")],
    developer: "Samandari",
    category: "Business",
    // Off the store grid while unpublished on Play Store; its detail, guide and
    // legal pages stay reachable by direct link (needed for Google OAuth review).
    unlisted: false,
    price: "license",
    hasGuide: true,
    version: "1.1.0",
    languages: ["English", "Fran\u00e7ais", "Kiswahili"],
    icon: appAsset("esama", "icon.webp"),
    screenshots: [
      appAsset("esama", "screenshots/esama-splash.webp"),
      appAsset("esama", "screenshots/esama-store-types.webp"),
      appAsset("esama", "screenshots/esama-dashboard.webp"),
      appAsset("esama", "screenshots/esama-widgets.webp"),
      appAsset("esama", "screenshots/esama-tools.webp"),
      appAsset("esama", "screenshots/esama-pos.webp"),
      appAsset("esama", "screenshots/esama-cart.webp"),
      appAsset("esama", "screenshots/esama-sale-recorded.webp"),
      appAsset("esama", "screenshots/esama-receipt.webp"),
      appAsset("esama", "screenshots/esama-inventory.webp"),
      appAsset("esama", "screenshots/esama-inventory-list.webp"),
      appAsset("esama", "screenshots/esama-expenses.webp"),
      appAsset("esama", "screenshots/esama-clients.webp"),
      appAsset("esama", "screenshots/esama-reports.webp"),
      appAsset("esama", "screenshots/esama-crm.webp"),
      appAsset("esama", "screenshots/esama-sales-history.webp"),
      appAsset("esama", "screenshots/esama-closure.webp"),
      appAsset("esama", "screenshots/esama-rental-dashboard.webp"),
      appAsset("esama", "screenshots/esama-rental-cart.webp"),
      appAsset("esama", "screenshots/esama-rental-catalogue.webp"),
      appAsset("esama", "screenshots/esama-rental-locations.webp"),
      appAsset("esama", "screenshots/esama-widgets-rental.webp"),
      appAsset("esama", "screenshots/esama-restaurant-menu.webp"),
      appAsset("esama", "screenshots/esama-restaurant-order.webp"),
      appAsset("esama", "screenshots/esama-restaurant-ingredients.webp"),
      appAsset("esama", "screenshots/esama-restaurant-menu-manage.webp"),
      appAsset("esama", "screenshots/esama-widgets-restaurant.webp"),
      appAsset("esama", "screenshots/esama-multistore.webp"),
      appAsset("esama", "screenshots/esama-cloud-backup.webp"),
      appAsset("esama", "screenshots/esama-settings.webp"),
      appAsset("esama", "screenshots/esama-notification-settings.webp"),
      appAsset("esama", "screenshots/esama-notifications.webp"),
      appAsset("esama", "screenshots/esama-bluetooth-printer.webp"),
      appAsset("esama", "screenshots/esama-license-activate.webp"),
      appAsset("esama", "screenshots/esama-license-buy.webp"),
      appAsset("esama", "screenshots/esama-about.webp"),
      appAsset("esama", "screenshots/esama-settings-delete.webp")
    ],
    videos: [
      {
        url: appAsset("esama", "videos/esama-promo.mp4"),
        poster: appAsset("esama", "videos/esama-promo-poster.webp"),
        portrait: true,
        title: "ESama is more than an app",
        title_fr: "ESama, plus qu'une appli"
      },
      {
        url: "https://player.vimeo.com/video/1176175794",
        title: "Manage stock without internet",
        title_fr: "Gérer son stock sans internet"
      },
      {
        url: "https://player.vimeo.com/video/1162754098",
        title: "How to add products",
        title_fr: "Enregistrement des produits"
      }
    ],
    downloadUrl: "https://play.google.com/store/apps/details?id=dev.samandari.esama",
    downloadSource: "playstore",
    trialBadge: "1 week",
    trialBadge_fr: "1 semaine",
    shortDesc: "Sales, stock, customer debts and profit, in three languages.",
    shortDesc_fr: "Ventes, stock, dettes des clients et bénéfices, en trois langues.",
    description: "Shop, pharmacy, depot, bar, restaurant or rental business: ESama tracks sales, expenses, stock and profit in real time. Everything works without internet, and Google Drive backup protects your data.",
    description_fr: "Boutique, pharmacie, dépôt, bar, restaurant ou location de matériel : ESama suit les ventes, les dépenses, le stock et le bénéfice en temps réel. Tout marche sans internet, et la sauvegarde Google Drive protège vos données.",
    features: [
      { title: "Sell", text: "Cash, mobile money, credit or split payment, with an invoice." },
      { title: "Track stock", text: "Scan items in and out, with retail, wholesale and purchase prices." },
      { title: "Collect debts", text: "WhatsApp reminders and a loyalty program." },
      { title: "Run several stores", text: "All your points of sale in one phone." },
      { title: "Read your numbers", text: "Sales, stock value and break-even, exported as PDF." },
      { title: "Work without internet", text: "Data stays encrypted on the phone." }
    ],
    features_fr: [
      { title: "Vendre", text: "Cash, mobile money, crédit ou paiement partagé, avec facture." },
      { title: "Suivre le stock", text: "Entrées et sorties par scan, prix détail, gros et achat." },
      { title: "Récupérer les dettes", text: "Rappels WhatsApp et programme de fidélité." },
      { title: "Gérer plusieurs magasins", text: "Tous vos points de vente dans un seul téléphone." },
      { title: "Lire ses chiffres", text: "Ventes, valeur du stock et point mort, exportés en PDF." },
      { title: "Travailler sans internet", text: "Les données restent chiffrées sur le téléphone." }
    ],
    tiers: [
      { name: "Standard", desc: "1 store, basic POS and inventory", desc_fr: "1 magasin, POS et inventaire de base" },
      { name: "Business", desc: "3 stores, PDF export, cloud backup, WhatsApp reminders", desc_fr: "3 magasins, export PDF, sauvegarde cloud, rappels WhatsApp" },
      { name: "Premium", desc: "Up to 10 stores, optional AI, all analytics, priority support", desc_fr: "Jusqu\u2019\u00e0 10 magasins, IA optionnelle, toutes les analyses, support prioritaire" }
    ],
    legal: {
      developer: "Samandari",
      email: "esamaburundi@gmail.com",
      instagram: "https://www.instagram.com/esama392/",
      facebook: "https://www.facebook.com/people/E-Sama/61595450701868/",
      effectiveDate: "2026-06-21",
      dataLocal: [
        "Sales, purchases, and inventory records",
        "Client and supplier information",
        "Expense and profit reports",
        "Rental and restaurant data (when enabled)",
        "Multi-store settings and app preferences",
        "Notification and printer settings"
      ],
      dataLocal_fr: [
        "Ventes, achats et registres d\u2019inventaire",
        "Informations clients et fournisseurs",
        "Rapports de d\u00e9penses et b\u00e9n\u00e9fices",
        "Donn\u00e9es location et restaurant (si activ\u00e9es)",
        "Param\u00e8tres multi-boutiques et pr\u00e9f\u00e9rences",
        "Notifications et imprimante"
      ],
      dataLocal_sw: [
        "Mauzo, manunuzi na rekodi za hesabu",
        "Taarifa za wateja na wasambazaji",
        "Ripoti za gharama na faida",
        "Data ya kukodisha na mgahawa (inapowezeshwa)",
        "Mipangilio ya maduka mengi na mapendeleo",
        "Arifa na mipangilio ya printa"
      ],
      dataCloud: [
        "Backup data synced to Google Drive (with explicit user consent)"
      ],
      dataCloud_fr: [
        "Donn\u00e9es de sauvegarde synchronis\u00e9es sur Google Drive (avec consentement explicite)"
      ],
      dataCloud_sw: [
        "Data ya hifadhi iliyolingana na Google Drive (kwa idhini ya mtumiaji)"
      ],
      thirdParty: [
        { name: "Google Drive API", purpose: "Cloud backup", purpose_fr: "Sauvegarde cloud", purpose_sw: "Hifadhi ya wingu" },
        { name: "Google Sign-In", purpose: "Authentication for cloud backup", purpose_fr: "Authentification pour la sauvegarde cloud", purpose_sw: "Uthibitishaji wa hifadhi ya wingu" },
        { name: "Creative Muse AI API", purpose: "Optional Premium message generation (short description only)", purpose_fr: "G\u00e9n\u00e9ration de messages Premium optionnelle (description courte uniquement)", purpose_sw: "Ujumbe wa Premium hiari (maelezo mafupi tu)" }
      ],
      noAnalytics: true,
      noAds: true,
      country: "Burundi",
      privacyExtra: [
        { title: "Device Identification", title_fr: "Identification de l\u2019appareil", title_sw: "Utambulisho wa Kifaa",
          desc: "We collect your device ID solely for license verification purposes. This ID is not linked to any personal information.",
          desc_fr: "Nous collectons l\u2019identifiant de votre appareil uniquement \u00e0 des fins de v\u00e9rification de licence. Cet identifiant n\u2019est li\u00e9 \u00e0 aucune information personnelle.",
          desc_sw: "Tunakusanya kitambulisho cha kifaa chako kwa madhumuni ya uthibitishaji wa leseni pekee. Kitambulisho hiki hakiunganishwi na taarifa yoyote ya kibinafsi." },
        { title: "Remote Configuration", title_fr: "Configuration \u00e0 distance", title_sw: "Usanidi wa Mbali",
          desc: "We use a remote configuration service to manage app updates, communicate important messages, and enforce license compliance.",
          desc_fr: "Nous utilisons un service de configuration \u00e0 distance pour g\u00e9rer les mises \u00e0 jour, communiquer des messages importants et assurer la conformit\u00e9 des licences.",
          desc_sw: "Tunatumia huduma ya usanidi wa mbali kusimamia masasisho ya programu, kuwasiliana ujumbe muhimu, na kuhakikisha utiifu wa leseni." },
        { title: "Storage Access", title_fr: "Acc\u00e8s au stockage", title_sw: "Ufikiaji wa Hifadhi",
          desc: "ESama requests storage access to export and import business data backups to a location you choose on your device. This allows you to transfer data between devices or recover data in case of device loss. No files outside the app\u2019s backup folder are accessed or modified.",
          desc_fr: "ESama demande l\u2019acc\u00e8s au stockage pour exporter et importer des sauvegardes de donn\u00e9es commerciales vers un emplacement que vous choisissez sur votre appareil. Cela vous permet de transf\u00e9rer des donn\u00e9es entre appareils ou de r\u00e9cup\u00e9rer des donn\u00e9es en cas de perte d\u2019appareil. Aucun fichier en dehors du dossier de sauvegarde n\u2019est consult\u00e9 ou modifi\u00e9.",
          desc_sw: "ESama inaomba ufikiaji wa hifadhi ili kusafirisha na kuleta nakala za data za biashara kwenye eneo unalochagua kwenye kifaa chako. Hii inakuruhusu kuhamisha data kati ya vifaa au kurejesha data ikiwa kifaa kimepotea. Hakuna faili nje ya folda ya nakala inayofikiwa au kubadilishwa." },
        { title: "Bluetooth Printing", title_fr: "Impression Bluetooth", title_sw: "Uchapishaji wa Bluetooth",
          desc: "If you connect a Bluetooth thermal printer, the app uses the Bluetooth permission solely to discover and communicate with your printer. No data is sent to any external server through this connection.",
          desc_fr: "Si vous connectez une imprimante thermique Bluetooth, l\u2019application utilise la permission Bluetooth uniquement pour d\u00e9couvrir et communiquer avec votre imprimante. Aucune donn\u00e9e n\u2019est envoy\u00e9e \u00e0 un serveur externe via cette connexion.",
          desc_sw: "Ukiunganisha printa ya Bluetooth ya joto, programu hutumia ruhusa ya Bluetooth tu kutambua na kuwasiliana na printa yako. Hakuna data inayotumwa kwa seva yoyote ya nje kupitia muunganisho huu." },
        { title: "Optional AI Features", title_fr: "Fonctionnalit\u00e9s IA optionnelles", title_sw: "Vipengele vya AI (Hiari)",
          desc: "Premium plans may include optional AI features that require internet. When used, a short message description you enter is sent to the Creative Muse backend to generate French, English, and Swahili notification text. Your sales, inventory, and client records are not sent.",
          desc_fr: "Les forfaits Premium peuvent inclure des fonctions IA n\u00e9cessitant internet. Une courte description saisie est envoy\u00e9e au backend Creative Muse pour g\u00e9n\u00e9rer du texte trilingue. Vos ventes, stock et clients ne sont pas envoy\u00e9s.",
          desc_sw: "Mipango ya Premium inaweza kujumuisha AI inayohitaji mtandao. Maelezo mafupi yanaweza kutumwa kwa Creative Muse kuzalisha maandishi ya lugha tatu. Mauzo, hesabu na wateja hawatumiliki." },
        { title: "Biometric Authentication", title_fr: "Authentification biom\u00e9trique", title_sw: "Uthibitishaji wa Kibayometriki",
          desc: "ESama supports fingerprint or face unlock for app security. Your biometric data is processed entirely by your device\u2019s hardware and is never accessed or stored by the app.",
          desc_fr: "ESama prend en charge le d\u00e9verrouillage par empreinte digitale ou reconnaissance faciale pour la s\u00e9curit\u00e9 de l\u2019app. Vos donn\u00e9es biom\u00e9triques sont trait\u00e9es enti\u00e8rement par le mat\u00e9riel de votre appareil et ne sont jamais consult\u00e9es ou stock\u00e9es par l\u2019application.",
          desc_sw: "ESama inasaidia kufungua kwa alama ya kidole au uso kwa usalama wa programu. Data yako ya kibayometriki inashughulikiwa kabisa na vifaa vya kifaa chako na haifikiwi au kuhifadhiwa na programu." }
      ],
      termsExtra: [
        { title: "Payments", title_fr: "Paiements", title_sw: "Malipo",
          desc: "All payments are non-refundable once a license key has been generated and delivered.",
          desc_fr: "Tous les paiements sont non remboursables une fois qu\u2019une cl\u00e9 de licence a \u00e9t\u00e9 g\u00e9n\u00e9r\u00e9e et livr\u00e9e.",
          desc_sw: "Malipo yote hayarudishwi mara ufunguo wa leseni ukishatolewa na kupokelewa." },
        { title: "Cloud Backup", title_fr: "Sauvegarde cloud", title_sw: "Hifadhi ya Wingu",
          desc: "Cloud backup stores your data on Google Drive using your Google account. You are responsible for the security of your Google account. ESama is not liable for data loss or unauthorized access to your Google Drive.",
          desc_fr: "La sauvegarde cloud stocke vos donn\u00e9es sur Google Drive via votre compte Google. Vous \u00eates responsable de la s\u00e9curit\u00e9 de votre compte Google. ESama n\u2019est pas responsable de la perte de donn\u00e9es ou de l\u2019acc\u00e8s non autoris\u00e9 \u00e0 votre Google Drive.",
          desc_sw: "Hifadhi ya wingu inahifadhi data yako kwenye Google Drive kupitia akaunti yako ya Google. Unawajibika kwa usalama wa akaunti yako ya Google. ESama haiwajibiki kwa upotezaji wa data au ufikiaji usioruhusiwa." },
        { title: "Storage Access", title_fr: "Acc\u00e8s au stockage", title_sw: "Ufikiaji wa Hifadhi",
          desc: "ESama requires access to device storage to export and import local backups. This permission is used only for backup and restore operations initiated by you. The app does not access, read, or modify any files outside its own backup folder.",
          desc_fr: "ESama n\u00e9cessite l\u2019acc\u00e8s au stockage de l\u2019appareil pour exporter et importer des sauvegardes locales. Cette permission n\u2019est utilis\u00e9e que pour les op\u00e9rations de sauvegarde et restauration que vous initiez. L\u2019application n\u2019acc\u00e8de, ne lit ni ne modifie aucun fichier en dehors de son propre dossier de sauvegarde.",
          desc_sw: "ESama inahitaji ufikiaji wa hifadhi ya kifaa ili kusafirisha na kuleta nakala za hifadhi za ndani. Ruhusa hii inatumika tu kwa shughuli za kuhifadhi na kurejesha unazozindua wewe. Programu haifikii, haisomi wala haibadilishi faili yoyote nje ya folda yake ya nakala." }
      ]
    }
  },
  {
    id: "velora",
    name: "Velora",
    tagline: "Productivity & Wellness",
    tagline_fr: "Productivit\u00e9 & Bien-\u00eatre",
    hook: "Your days, your habits, your money",
    hook_fr: "Vos journées, vos habitudes, votre argent",
    offer: "Free",
    offer_fr: "Gratuite",
    door: appAsset("velora", "screenshots/velora-dashboard.webp"),
    doors: [appAsset("velora", "screenshots/velora-habits.webp"), appAsset("velora", "screenshots/velora-dashboard.webp"), appAsset("velora", "screenshots/velora-expenses.webp")],
    developer: "Samandari",
    category: "Productivity",
    price: "free",
    hasGuide: true,
    version: "1.1.0",
    languages: ["English", "Fran\u00e7ais"],
    icon: appAsset("velora", "icon.webp"),
    screenshots: [
      appAsset("velora", "screenshots/velora-splash.webp"),
      appAsset("velora", "screenshots/velora-dashboard.webp"),
      appAsset("velora", "screenshots/velora-tasks.webp"),
      appAsset("velora", "screenshots/velora-tasks-fab.webp"),
      appAsset("velora", "screenshots/velora-expenses.webp"),
      appAsset("velora", "screenshots/velora-debts.webp"),
      appAsset("velora", "screenshots/velora-habits.webp"),
      appAsset("velora", "screenshots/velora-goals.webp"),
      appAsset("velora", "screenshots/velora-journal.webp"),
      appAsset("velora", "screenshots/velora-notes.webp"),
      appAsset("velora", "screenshots/velora-water.webp"),
      appAsset("velora", "screenshots/velora-ai-hub.webp"),
      appAsset("velora", "screenshots/velora-calendar.webp"),
      appAsset("velora", "screenshots/velora-pomodoro.webp"),
      appAsset("velora", "screenshots/velora-analytics.webp"),
      appAsset("velora", "screenshots/velora-search.webp"),
      appAsset("velora", "screenshots/velora-contacts.webp"),
      appAsset("velora", "screenshots/velora-notifications.webp"),
      appAsset("velora", "screenshots/velora-backup.webp"),
      appAsset("velora", "screenshots/velora-settings.webp"),
      appAsset("velora", "screenshots/velora-lockscreen.webp"),
      appAsset("velora", "screenshots/velora-alarm.webp"),
      appAsset("velora", "screenshots/velora-dark.webp"),
      // Temporarily hidden while Velora is free:
      // appAsset("velora", "screenshots/velora-license-activate.webp"),
      // appAsset("velora", "screenshots/velora-license-buy.webp"),
      appAsset("velora", "screenshots/velora-widget.webp"),
      appAsset("velora", "screenshots/velora-widget-tasks.webp"),
      appAsset("velora", "screenshots/velora-widget-dark.webp")
    ],
    downloadUrl: "https://play.google.com/store/apps/details?id=dev.samandari.velora",
    downloadSource: "playstore",
    shortDesc: "Tasks, habits, goals and spending in one place.",
    shortDesc_fr: "Tâches, habitudes, objectifs et dépenses au même endroit.",
    description: "Velora helps you keep your habits, move forward on your goals and know where your money goes. It works without internet, with alarms, debt tracking and an AI assistant. Everything restores in one tap on a new phone.",
    description_fr: "Velora vous aide à tenir vos habitudes, avancer sur vos objectifs et savoir où part votre argent. Elle marche sans internet, avec des alarmes, un suivi des dettes et un assistant IA. Tout se restaure en un tap sur un nouveau téléphone.",
    features: [
      { title: "Keep your habits", text: "Daily, weekly or monthly, with streaks and statistics." },
      { title: "Move forward on goals", text: "Clear milestones and visible progress." },
      { title: "Wake up on time", text: "Alarms that ring even when the app is closed." },
      { title: "Watch your budget", text: "Spending by category, trends and monthly limits." },
      { title: "Track debts", text: "Who owes you, who you owe, and what is paid." },
      { title: "Ask the AI", text: "A voice assistant, a coach and challenges." }
    ],
    features_fr: [
      { title: "Tenir ses habitudes", text: "Chaque jour, semaine ou mois, avec les séries et les statistiques." },
      { title: "Avancer sur ses objectifs", text: "Des étapes claires et une progression visible." },
      { title: "Se réveiller à l’heure", text: "Des alarmes qui sonnent même quand l’app est fermée." },
      { title: "Surveiller son budget", text: "Dépenses par catégorie, tendances et limites du mois." },
      { title: "Suivre les dettes", text: "Qui vous doit, à qui vous devez, et ce qui est payé." },
      { title: "Demander à l’IA", text: "Un assistant vocal, un coach et des défis." }
    ],
    // Temporarily hidden while Velora is free:
    // tiers: [
    //   { name: "Standard", desc: "Full access to habits, goals, alarms, journal, cloud backup", desc_fr: "Acc\u00e8s complet aux habitudes, objectifs, alarmes, journal, sauvegarde cloud" },
    //   { name: "AI", desc: "Everything in Standard plus AI-powered features and analytics", desc_fr: "Tout le Standard plus les fonctionnalit\u00e9s IA et analyses" }
    // ],
    legal: {
      developer: "Samandari",
      email: "cezaremardini10@gmail.com",
      effectiveDate: "2026-06-21",
      dataLocal: [
        "Tasks, habits, goals, and journal entries",
        "Expenses, budgets, incomes, investments, and debt records",
        "Notes and contacts (including birthdays and relations)",
        "User profile and app preferences",
        "Alarm and notification settings"
      ],
      dataLocal_fr: [
        "T\u00e2ches, habitudes, objectifs et entr\u00e9es de journal",
        "D\u00e9penses, budgets, revenus, investissements et registres de dettes",
        "Notes et contacts (anniversaires et relations inclus)",
        "Profil utilisateur et pr\u00e9f\u00e9rences de l\u2019application",
        "Param\u00e8tres d\u2019alarmes et de notifications"
      ],
      dataCloud: [
        "Backup data synced to Google Drive (with explicit user consent)"
      ],
      dataCloud_fr: [
        "Donn\u00e9es de sauvegarde synchronis\u00e9es sur Google Drive (avec consentement explicite)"
      ],
      thirdParty: [
        { name: "Google Drive API", purpose: "Cloud backup (optional, requires explicit user consent)", purpose_fr: "Sauvegarde cloud (optionnelle, consentement explicite requis)" },
        { name: "Google Sign-In", purpose: "Authentication for cloud backup", purpose_fr: "Authentification pour la sauvegarde cloud" },
        { name: "Creative Muse AI API", purpose: "Optional AI features (Life Coach, Personal Chat, Creative Muse, challenges)", purpose_fr: "Fonctionnalit\u00e9s IA optionnelles (Coach de vie, Chat Personnel, Muse cr\u00e9ative, d\u00e9fis)" }
      ],
      noAnalytics: true,
      noAds: true,
      country: "Burundi",
      privacyExtra: [
        { title: "Email Features", title_fr: "Fonctionnalit\u00e9s e-mail",
          desc: "If you configure email reports, emails are sent using your provided SMTP credentials. Your email address and credentials are only stored locally on your device.",
          desc_fr: "Si vous configurez les rapports par e-mail, les e-mails sont envoy\u00e9s avec vos identifiants SMTP. Votre adresse e-mail et vos identifiants sont uniquement stock\u00e9s localement sur votre appareil." },
        { title: "AI Features", title_fr: "Fonctionnalit\u00e9s IA",
          desc: "Optional AI features require an internet connection. Selected data is sent to the Creative Muse backend for processing. Data is not stored or used for training by the provider.\n\n\u2022 Life Coach: journal entries (date, mood, full text). You choose the last 15 entries or your full journal.\n\u2022 Personal Chat: task titles and expense descriptions with amounts from the current week only. One-time confirmation required before first use.\n\u2022 Creative Muse: up to 3 note titles and 3 journal moods (no full journal text).\n\u2022 Challenges and missions: a short locally computed summary only.\n\u2022 General Chat: your typed message only, with no personal context.",
          desc_fr: "Les fonctionnalit\u00e9s IA n\u00e9cessitent internet. Des donn\u00e9es s\u00e9lectionn\u00e9es sont envoy\u00e9es au backend Creative Muse. Elles ne sont ni stock\u00e9es ni utilis\u00e9es pour l\u2019entra\u00eenement.\n\n\u2022 Coach de vie : entr\u00e9es de journal (date, humeur, texte complet). Vous choisissez les 15 derni\u00e8res ou tout le journal.\n\u2022 Chat Personnel : titres de t\u00e2ches et descriptions de d\u00e9penses de la semaine en cours. Confirmation unique avant la premi\u00e8re utilisation.\n\u2022 Muse Cr\u00e9ative : jusqu\u2019\u00e0 3 titres de notes et 3 humeurs (pas le texte complet du journal).\n\u2022 D\u00e9fis et missions : court r\u00e9sum\u00e9 calcul\u00e9 localement.\n\u2022 Chat G\u00e9n\u00e9ral : votre message uniquement, sans contexte personnel." },
        { title: "Device Identification", title_fr: "Identification de l\u2019appareil",
          desc: "We collect your device ID solely for license verification purposes. This ID is not linked to any personal information.",
          desc_fr: "Nous collectons l\u2019identifiant de votre appareil uniquement \u00e0 des fins de v\u00e9rification de licence. Cet identifiant n\u2019est li\u00e9 \u00e0 aucune information personnelle." },
        { title: "Remote Configuration", title_fr: "Configuration \u00e0 distance",
          desc: "We use a remote configuration service to manage app updates, communicate important messages, and enforce license compliance.",
          desc_fr: "Nous utilisons un service de configuration \u00e0 distance pour g\u00e9rer les mises \u00e0 jour, communiquer des messages importants et assurer la conformit\u00e9 des licences." },
        { title: "Biometric Authentication", title_fr: "Authentification biom\u00e9trique",
          desc: "Velora supports fingerprint or face unlock for app security. Your biometric data is processed entirely by your device\u2019s hardware and is never accessed or stored by the app.",
          desc_fr: "Velora prend en charge le d\u00e9verrouillage par empreinte digitale ou reconnaissance faciale pour la s\u00e9curit\u00e9 de l\u2019app. Vos donn\u00e9es biom\u00e9triques sont trait\u00e9es enti\u00e8rement par le mat\u00e9riel de votre appareil et ne sont jamais consult\u00e9es ou stock\u00e9es par l\u2019application." },
        { title: "Alarms & Notifications", title_fr: "Alarmes et notifications",
          desc: "Velora uses alarm and notification permissions only for features you enable: tasks, habits, debts, goals, water, inspiration, morning summary, and calendar reminders (contact birthdays, your birthday, celebrated cultural days). All scheduling is local.",
          desc_fr: "Velora utilise les permissions d\u2019alarme et de notification uniquement pour les fonctions activ\u00e9es : t\u00e2ches, habitudes, dettes, objectifs, eau, inspiration, r\u00e9sum\u00e9 matinal et rappels calendrier (anniversaires contacts, votre anniversaire, journ\u00e9es c\u00e9l\u00e9br\u00e9es). Tout est planifi\u00e9 localement." },
        { title: "Children's Privacy", title_fr: "Confidentialit\u00e9 des enfants",
          desc: "Velora is not directed at children under 13. We do not knowingly collect personal information from children.",
          desc_fr: "Velora ne s\u2019adresse pas aux moins de 13 ans. Nous ne collectons pas sciemment de donn\u00e9es d\u2019enfants." }
      ],
      termsExtra: [
        { title: "AI Disclaimer", title_fr: "Avertissement IA",
          desc: "AI features (Life Coach, Personal Chat, Creative Muse, challenges) are NOT a substitute for professional medical or psychological advice. They are for personal reflection and productivity only.",
          desc_fr: "Les fonctionnalit\u00e9s IA (Coach de vie, Chat Personnel, Muse cr\u00e9ative, d\u00e9fis) ne sont PAS un substitut \u00e0 un avis m\u00e9dical ou psychologique professionnel. Elles servent \u00e0 la r\u00e9flexion et la productivit\u00e9 personnelles." },
        { title: "Cloud Backup", title_fr: "Sauvegarde cloud",
          desc: "Cloud backup stores your data on Google Drive using your Google account. You are responsible for the security of your Google account. Velora is not liable for data loss or unauthorized access to your Google Drive.",
          desc_fr: "La sauvegarde cloud stocke vos donn\u00e9es sur Google Drive via votre compte Google. Vous \u00eates responsable de la s\u00e9curit\u00e9 de votre compte Google. Velora n\u2019est pas responsable de la perte de donn\u00e9es ou de l\u2019acc\u00e8s non autoris\u00e9 \u00e0 votre Google Drive." }
      ]
    }
  },
  {
    id: "fabwash",
    name: "FabWash",
    tagline: "Carwash Management System",
    tagline_fr: "Système de Gestion de Carwash",
    hook: "The car wash, from plate to invoice",
    hook_fr: "Le carwash, de la plaque à la facture",
    offer: "Price on request",
    offer_fr: "Prix sur demande",
    door: appAsset("fabwash", "screenshots/fabwash-dashboard.webp"),
    doors: [appAsset("fabwash", "screenshots/fabwash-registration.webp"), appAsset("fabwash", "screenshots/fabwash-dashboard.webp"), appAsset("fabwash", "screenshots/fabwash-settings.webp")],
    developer: "Samandari",
    category: "Business",
    hasGuide: true,
    version: "1.0.0",
    languages: ["Français", "English"],
    icon: appAsset("fabwash", "icon.webp"),
    screenshots: [
      appAsset("fabwash", "screenshots/fabwash-login.webp"),
      appAsset("fabwash", "screenshots/fabwash-dashboard.webp"),
      appAsset("fabwash", "screenshots/fabwash-vehicle-list.webp"),
      appAsset("fabwash", "screenshots/fabwash-registration.webp"),
      appAsset("fabwash", "screenshots/fabwash-invoice.webp"),
      appAsset("fabwash", "screenshots/fabwash-expenses.webp"),
      appAsset("fabwash", "screenshots/fabwash-employees.webp"),
      appAsset("fabwash", "screenshots/fabwash-reports.webp"),
      appAsset("fabwash", "screenshots/fabwash-loyalty.webp"),
      appAsset("fabwash", "screenshots/fabwash-client-detail.webp"),
      appAsset("fabwash", "screenshots/fabwash-settings.webp")
    ],
    videos: [],
    downloadUrl: "mailto:cezaremardini10@gmail.com?subject=FabWash",
    downloadSource: "contact",
    shortDesc: "Vehicles, invoices, washer pay and loyal customers.",
    shortDesc_fr: "Véhicules, factures, salaires des laveurs et clients fidèles.",
    description: "FabWash runs a car wash from the first vehicle to the evening report. The cashier enters the plate and the wash, the invoice comes out at once, and each washer’s pay works itself out. The app works offline and syncs as soon as the network is back.",
    description_fr: "FabWash gère un carwash du premier véhicule au rapport du soir. Le caissier enregistre la plaque et le lavage, la facture sort aussitôt, et le salaire de chaque laveur se calcule tout seul. L’app marche hors ligne et se synchronise dès que le réseau revient.",
    features: [
      { title: "Register a vehicle", text: "Plate, type, wash, washer: four steps." },
      { title: "Give an invoice", text: "As a PDF or on a Bluetooth printer." },
      { title: "Pay the washers", text: "A percentage you set, 30% by default." },
      { title: "Keep your customers", text: "One free wash every 10 visits, tracked by plate." },
      { title: "Record expenses", text: "Rations, pay, infrastructure and the rest." },
      { title: "See the day", text: "Income, expenses and net, to share on WhatsApp." }
    ],
    features_fr: [
      { title: "Enregistrer un véhicule", text: "Plaque, type, lavage, laveur : quatre étapes." },
      { title: "Donner une facture", text: "En PDF ou sur imprimante Bluetooth." },
      { title: "Payer les laveurs", text: "Un pourcentage réglable, 30 % par défaut." },
      { title: "Garder les clients", text: "Un lavage offert tous les 10 passages, selon la plaque." },
      { title: "Noter les dépenses", text: "Ration, salaires, infrastructure et le reste." },
      { title: "Voir la journée", text: "Recettes, dépenses et net, à partager sur WhatsApp." }
    ],
    legal: {
      developer: "Samandari",
      email: "cezaremardini10@gmail.com",
      effectiveDate: "2026-04-25",
      dataLocal: [
        "Vehicle registration records (plate number, type, wash type, date)",
        "Employee information (name, PIN hash, role)",
        "Invoice and expense records",
        "Client loyalty tracking data",
        "App configuration and preferences"
      ],
      dataLocal_fr: [
        "Registres d'enregistrement des véhicules (plaque, type, type de lavage, date)",
        "Informations des employés (nom, hash PIN, rôle)",
        "Registres de factures et de dépenses",
        "Données de suivi de fidélité clients",
        "Configuration et préférences de l'application"
      ],
      dataCloud: [
        "All local data synced to Firebase Firestore (with automatic sync when online)"
      ],
      dataCloud_fr: [
        "Toutes les données locales synchronisées sur Firebase Firestore (synchronisation automatique en ligne)"
      ],
      thirdParty: [
        { name: "Firebase Firestore", purpose: "Cloud sync and backup", purpose_fr: "Synchronisation cloud et sauvegarde" },
        { name: "Firebase Auth", purpose: "Project authentication", purpose_fr: "Authentification du projet" }
      ],
      noAnalytics: true,
      noAds: true,
      country: "Burundi",
      privacyExtra: [
        { title: "PIN Authentication", title_fr: "Authentification par PIN",
          desc: "FabWash uses PIN codes for admin and cashier login. PINs are hashed using SHA-256 before storage. The admin PIN is stored in the app configuration, not transmitted externally.",
          desc_fr: "FabWash utilise des codes PIN pour la connexion admin et caissier. Les PIN sont hachés en SHA-256 avant stockage. Le PIN admin est stocké dans la configuration de l'app, non transmis à l'extérieur." },
        { title: "Cloud Sync", title_fr: "Synchronisation cloud",
          desc: "When online, FabWash automatically syncs data to Firebase Firestore. You can also manually push or pull data from Settings. All transfers are encrypted via HTTPS.",
          desc_fr: "Lorsqu'il est en ligne, FabWash synchronise automatiquement les données sur Firebase Firestore. Vous pouvez aussi pousser ou tirer les données manuellement depuis les Paramètres. Tous les transferts sont chiffrés via HTTPS." },
        { title: "Backup & Restore", title_fr: "Sauvegarde et restauration",
          desc: "FabWash supports local JSON backup and restore as a fallback. Backup files are stored on your device at a location you choose.",
          desc_fr: "FabWash supporte la sauvegarde et restauration locale en JSON comme solution de secours. Les fichiers de sauvegarde sont stockés sur votre appareil à l'emplacement de votre choix." }
      ],
      termsExtra: [
        { title: "Cloud Sync", title_fr: "Synchronisation cloud",
          desc: "Cloud sync stores your carwash data on Firebase Firestore. You are responsible for securing access to the Firebase project. FabWash is not liable for data loss due to Firebase service issues.",
          desc_fr: "La synchronisation cloud stocke vos données de carwash sur Firebase Firestore. Vous êtes responsable de la sécurisation de l'accès au projet Firebase. FabWash n'est pas responsable de la perte de données due à des problèmes de service Firebase." },
        { title: "Business Data", title_fr: "Données commerciales",
          desc: "All business data (vehicles, invoices, expenses, salaries) entered into FabWash remains your property. We do not access, sell, or share this data.",
          desc_fr: "Toutes les données commerciales (véhicules, factures, dépenses, salaires) saisies dans FabWash restent votre propriété. Nous n'accédons pas, ne vendons pas et ne partageons pas ces données." }
      ]
    }
  },
  {
    id: "notifspy",
    name: "NotifSpy",
    tagline: "Notification Tracker",
    tagline_fr: "Traqueur de Notifications",
    hook: "Read a deleted message",
    hook_fr: "Relire un message supprimé",
    offer: "Coming soon, free",
    offer_fr: "Bientôt, gratuite",
    developer: "Samandari",
    category: "Utility",
    price: "free",
    status: "dev",
    version: "1.0.0",
    languages: ["English"],
    icon: appAsset("notifspy", "icon.webp"),
    screenshots: [],
    downloadUrl: null,
    shortDesc: "Keeps every notification, even if it is deleted later.",
    shortDesc_fr: "Garde chaque notification, même effacée ensuite.",
    description: "NotifSpy keeps a copy of every notification you receive. If someone deletes a message before you read it, you find it in the app. Everything stays on your phone, nothing is sent anywhere.",
    description_fr: "NotifSpy garde une copie de chaque notification reçue. Si quelqu’un supprime son message avant que vous le lisiez, vous le retrouvez dans l’app. Tout reste sur votre téléphone, rien n’est envoyé ailleurs.",
    features: [
      { title: "Find a deleted message", text: "WhatsApp and Telegram included." },
      { title: "Sort by app", text: "With a separate view for messaging apps." },
      { title: "Filter", text: "By contact or by conversation." },
      { title: "Search", text: "In every notification kept." }
    ],
    features_fr: [
      { title: "Retrouver un message effacé", text: "WhatsApp et Telegram compris." },
      { title: "Ranger par application", text: "Avec une vue à part pour les messageries." },
      { title: "Filtrer", text: "Par contact ou par conversation." },
      { title: "Chercher", text: "Dans toutes les notifications gardées." }
    ],
    tiers: [],
    legal: {
      developer: "Samandari",
      email: "cezaremardini10@gmail.com",
      effectiveDate: "2026-03-22",
      dataLocal: [
        "Notification content captured from other apps on your device",
        "App name, sender/contact name, timestamp, and notification text",
        "App preferences and settings"
      ],
      dataLocal_fr: [
        "Contenu des notifications captur\u00e9es depuis d\u2019autres applications",
        "Nom de l\u2019application, nom de l\u2019exp\u00e9diteur, horodatage et texte de la notification",
        "Pr\u00e9f\u00e9rences et param\u00e8tres de l\u2019application"
      ],
      dataCloud: [],
      thirdParty: [],
      noAnalytics: true,
      noAds: true,
      noCloud: true,
      country: "Burundi",
      privacyExtra: [
        { title: "Notification Listener Permission", title_fr: "Permission d\u2019\u00e9coute des notifications",
          desc: "NotifSpy requires the Android Notification Listener permission to function. This permission allows the App to read notifications as they appear. The captured data is stored exclusively on your device.",
          desc_fr: "NotifSpy n\u00e9cessite la permission d\u2019\u00e9coute des notifications Android pour fonctionner. Cette permission permet \u00e0 l\u2019application de lire les notifications \u00e0 leur apparition. Les donn\u00e9es captur\u00e9es sont stock\u00e9es exclusivement sur votre appareil." }
      ],
      termsExtra: [
        { title: "Permissions", title_fr: "Permissions",
          desc: "NotifSpy requires the Android Notification Listener permission to function. This permission is used solely to capture notifications for display within the App. You can revoke this permission at any time through your device settings.",
          desc_fr: "NotifSpy n\u00e9cessite la permission d\u2019\u00e9coute des notifications Android. Cette permission est utilis\u00e9e uniquement pour capturer les notifications et les afficher dans l\u2019application. Vous pouvez r\u00e9voquer cette permission \u00e0 tout moment dans les param\u00e8tres de votre appareil." }
      ]
    }
  }
];

const SAMA_APPS_CATALOG = {
  appCount: APPS.filter(function (app) { return !app.unlisted; }).length
};
