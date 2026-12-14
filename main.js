(() => {
  const cfg = window.LYOTTA_CONFIG || {};
  const email = cfg.email || "ziad@lyottatrading.com";
  const whatsappNumber = (cfg.whatsappNumber || "8615355027414").replace(/\D/g, "");
  const pageId = document.body.getAttribute("data-page") || "home";

  // =========================================================================
  // Translations (English, Native Business French, Native Business Arabic)
  // =========================================================================
  const I18N = {
    en: {
      dir: "ltr",
      metaTitle: {
        home: "Lyotta Sourcing | Direct China Machinery & Product Sourcing",
        onsite: "Lyotta Sourcing | On-Site Factory Visits, Trade Fairs, Consulting & QC in China"
      },
      metaDesc: {
        home: "On-site China sourcing team in Hangzhou. Specializing in machinery manufacturing hubs and sourcing general commercial products direct from verified factories.",
        onsite: "Hire our Hangzhou team for standalone China factory visits, business trip accompaniment, trade fair guidance, sourcing consulting, and independent quality control."
      },
      whatsappPrefill:
        cfg.whatsappPrefill ||
        "Hello Lyotta Sourcing, I would like to discuss a sourcing project in China.",
      whatsappOnsitePrefill:
        "Hello Ziad, I would like to discuss on-site support in China (factory visit, trade fair, consulting, or quality control).",
      emailSubject: "Sourcing Brief - Lyotta Sourcing",
      copyAria: "Copy email address",
      whatsappAria: "Message on WhatsApp",
      copied: (addr) => `Copied ${addr} to clipboard.`,
      emailFallback: (addr) => `Email address: ${addr}`,
      strings: {
        skip: "Skip to main content",
        "nav.services": "What We Source",
        "nav.why": "Why Lyotta",
        "nav.process": "How We Work",
        "nav.onsite": "On-Site Services",
        "nav.contact": "Contact Us",
        "hero.title": "China sourcing for machinery and every product your business needs.",
        "hero.lead":
          "Our team is on site in Hangzhou, China. We specialize in machinery manufacturing hubs and also source general commercial products direct from verified factories.",
        "hero.cta": "Send a Brief",
        "hero.whatsapp": "WhatsApp",
        "hubs.hz": "Our base: packaging, hardware, general goods",
        "hubs.js": "CNC tooling, industrial lines",
        "hubs.gd": "Automation, electronics, equipment",
        "hubs.sd": "Heavy machinery, metal fabrication",
        "metrics.machines": "Machines sourced",
        "metrics.products": "Products sourced",
        "metrics.shipments": "Shipments delivered",
        "metrics.factories": "Factories visited",
        "services.title": "Machinery hubs first. Any product across China.",
        "services.intro":
          "From industrial machines to everyday commercial goods, our team in Hangzhou connects you directly with verified factories.",
        "services.row1.title": "Industrial machinery & equipment",
        "services.row1.body":
          "CNC centers, packaging and filling lines, metalworking, woodworking, agricultural units, and spare parts, sourced directly from specialized Chinese manufacturers with electrical and technical specs verified upfront.",
        "services.row2.title": "On-site vetting & testing",
        "services.row2.body":
          "Our team visits factories in person to separate real workshops from resellers, inspect samples, and run video machine tests before balance payment.",
        "services.row3.title": "General products & export",
        "services.row3.body":
          "We source any commercial or consumer product you need in China, including hardware, fixtures, retail goods, custom packaging, and multi-factory orders, with pre-shipment QC and freight to your port.",
        "services.standaloneLead":
          "Handling sourcing yourself? You can also hire our Hangzhou team strictly for factory visits, China trips, trade fairs, consulting, or quality control.",
        "services.standaloneCta": "Explore On-Site Services",
        "why.title": "Built for the buyer, not the middleman.",
        "why.intro":
          "Our team works on site from Hangzhou directly for you, with no hidden markups, no gated factories, and no guesswork from abroad.",
        "why.lyottaSub": "Our on-site team in Hangzhou, China",
        "why.tabAgent": "vs. Traditional Agent",
        "why.tabDiy": "vs. Doing It Yourself",
        "why.rows.0.label": "Quote transparency",
        "why.rows.0.lyotta": "Direct factory quotes shared clearly with zero hidden markups.",
        "why.rows.1.label": "On-site in China",
        "why.rows.1.lyotta": "Our team is based in Hangzhou and visits factories in person across China.",
        "why.rows.2.label": "Factory visibility",
        "why.rows.2.lyotta": "You know the exact factory building your order, never hidden behind traders.",
        "why.rows.3.label": "Technical accuracy",
        "why.rows.3.lyotta": "Specs, voltages, samples, and live machine test runs checked before shipping.",
        "why.rows.4.label": "Aligned interests",
        "why.rows.4.lyotta": "We work strictly for your side, with zero factory kickbacks.",
        "process.title": "How our team works",
        "process.intro": "Four direct steps handled by our team in Hangzhou.",
        "process.s1.title": "Send your brief",
        "process.s1.body":
          "Share drawings, specs, photos, links, and quantity. We confirm technical and export details upfront.",
        "process.s2.title": "Factory vetting in China",
        "process.s2.body":
          "Our team finds genuine source factories, filters out traders, and brings you direct quotes.",
        "process.s3.title": "Sampling & testing",
        "process.s3.body":
          "We check samples, tolerances, or live video machine run-tests before you pay the balance.",
        "process.s4.title": "Inspection & shipping",
        "process.s4.body":
          "Pre-shipment inspection, export crating or container loading, and freight to your port.",
        "faq.title": "Common questions",
        "faq.intro": "Straight answers before you send your first brief.",
        "faq.q1": "How do you verify a supplier is a real factory and not a trading company?",
        "faq.a1":
          "We check Chinese business registration and manufacturing scope, verify workshop location and equipment, and visit facilities directly across China’s manufacturing belts before recommending any supplier.",
        "faq.q2": "Can you inspect or video-test a machine before I pay the balance?",
        "faq.a2":
          "Yes. Before you approve final payment, our team inspects finished units on site, verifies electrical ratings and components, and sends detailed inspection photos and live video run-tests.",
        "faq.q3": "What do I need to send to start a sourcing request?",
        "faq.a3":
          "Send whatever you have: a technical drawing, machine specifications, reference link, product photo, approximate quantity, and your destination country. We clarify missing details with you upfront.",
        "faq.q4": "Can I hire your team only for a factory visit, trade fair, or quality control?",
        "faq.a4":
          "Yes. Even if you already found a supplier or are traveling to China yourself, our Hangzhou team provides standalone factory visits, trade fair guidance, consulting, and pre-shipment inspections.",
        "contact.title": "Get in touch",
        "contact.lead":
          "Send your specs, photos, or links for machinery or general products. Our team in Hangzhou will reply with factory availability and next steps.",
        "contact.directLabel": "Direct contact in Hangzhou",
        "contact.whatsappLabel": "WhatsApp",
        "contact.whatsappCta": "Message on WhatsApp",
        "contact.emailLabel": "Email",
        "contact.copy": "Copy",
        "form.nameLabel": "Your name",
        "form.emailLabel": "Work email",
        "form.qtyLabel": "Target quantity (optional)",
        "form.specsLabel": "What are you looking to source?",
        "form.submit": "Send Sourcing Brief",
        "form.responseNote": "Direct reply from our Hangzhou team within 24 hours.",
        "onsite.back": "Back to main page",
        "onsite.heroTitle": "On-site support in China, even when you source yourself.",
        "onsite.heroLead":
          "Already have a supplier or planning a business trip to China? Hire our Hangzhou team independently for factory visits, trade fair guidance, consulting, or quality control, without needing us to handle your entire sourcing process.",
        "onsite.heroWa": "Plan with Ziad on WhatsApp",
        "onsite.heroForm": "Send a Request",
        "onsite.servicesTitle": "Choose only the on-site help you need.",
        "onsite.servicesIntro":
          "Every service below is available on its own, whether you are visiting China for the first time or auditing an existing supplier.",
        "onsite.c1.title": "Factory visits & China trip accompaniment",
        "onsite.c1.body":
          "Planning a trip to China? Our team organizes factory schedules, local transport, and technical translation in Mandarin, English, French, and Arabic across Zhejiang, Jiangsu, Guangdong, and Shandong.",
        "onsite.c2.title": "Trade fair guidance",
        "onsite.c2.body":
          "Walk Canton Fair, Yiwu markets, or specialized machinery expos with an on-site partner who separates real factories from trading booths, collects clean quotes, and follows up after the show.",
        "onsite.c3.title": "Sourcing & manufacturing consulting",
        "onsite.c3.body":
          "Need a second opinion before wiring a deposit? We check supplier background, benchmark quotes against real Chinese factory pricing, review technical specs, and flag hidden risks early.",
        "onsite.c4.title": "Standalone quality control & inspection",
        "onsite.c4.body":
          "Placed an order yourself? Our Hangzhou team conducts independent factory-floor inspections, sample checks, live video machine run-tests, export crating checks, and container loading supervision.",
        "onsite.galleryTitle": "On the ground in China.",
        "onsite.galleryIntro":
          "Real photos from factory and industrial campus visits in Hangzhou and surrounding manufacturing hubs.",
        "onsite.p1.cap": "Automated injection molding production line",
        "onsite.p2.cap": "High-bay automated warehouse in Hangzhou",
        "onsite.p3.cap": "ROBAM industrial campus visit, Hangzhou",
        "onsite.ctaTitle": "Need someone on site for your next visit or order?",
        "onsite.ctaLead":
          "Message Ziad directly with your dates, factory city, or inspection requirements. Direct reply from Hangzhou within 24 hours.",
        footer: "© 2026 LYOTTA, Hangzhou, China"
      },
      placeholders: {
        "form.namePlaceholder": "Alex Mercer…",
        "form.emailPlaceholder": "alex@company.com…",
        "form.qtyPlaceholder": "1 machine, or 2,000 units…",
        "form.specsPlaceholder":
          "Describe the machine or product, specs, destination country, or paste a link…"
      },
      alts: {
        "services.row1.alt": "CNC milling spindle cutting industrial metal parts",
        "services.row2.alt": "Engineer testing a CNC machine spindle with handheld controller",
        "services.row3.alt": "High-bay automated industrial warehouse in Hangzhou visited by Lyotta Sourcing",
        "process.s1.alt": "Reviewing technical drawings and project specifications",
        "process.s2.alt": "On-site factory verification beside industrial machinery",
        "process.s3.alt": "Precision Vernier caliper checking metal tolerances",
        "process.s4.alt": "Stacked export shipping containers at a busy commercial port",
        "onsite.p1.alt": "Automated injection molding production line inspected on site in China",
        "onsite.p2.alt": "High-bay automated robotic warehouse racks and conveyors in Hangzhou",
        "onsite.p3.alt": "ROBAM smart manufacturing campus visit in Hangzhou"
      },
      compare: {
        agent: {
          label: "Traditional Agent",
          subtitle: "Commission middleman or trading company",
          rows: [
            { status: "fail", text: "Prices are often padded behind the scenes on every order." },
            { status: "warn", text: "Often remote intermediaries calling suppliers instead of visiting plants." },
            { status: "fail", text: "The real manufacturer stays hidden so you remain tied to the agent." },
            { status: "fail", text: "Surface-level catalog forwarding with high risk of specification mistakes." },
            { status: "fail", text: "Often steered toward factories offering private rebates." }
          ]
        },
        diy: {
          label: "Doing It Yourself",
          subtitle: "Alibaba directories and cold outreach from abroad",
          rows: [
            { status: "warn", text: "Direct quotes, but no local benchmarks or negotiation leverage." },
            { status: "fail", text: "No one on site in China to inspect the workshop or verify capacity." },
            { status: "warn", text: "Yours eventually, after weeks spent filtering out trading resellers." },
            { status: "warn", text: "Easy to miss voltage or technical details across language barriers." },
            { status: "warn", text: "Aligned with you, but you carry every quality and shipping risk alone." }
          ]
        }
      },
      form: {
        errName: "Enter your name so we know who to address.",
        errEmail: "Enter a valid work email address so we can reply.",
        errSpecs: "Add a short description of the machinery or product you want to source.",
        sending: "Sending brief…",
        notSpecified: "Not specified",
        summaryFrom: (name, mail) => `Sourcing Brief from ${name} (${mail})`,
        summaryQty: (qty) => `Quantity: ${qty}`,
        summaryDetails: (specs) => `Details: ${specs}`,
        sentOk: (mail) =>
          `Brief received. Our team in Hangzhou will review your specifications and reply to ${mail}.`,
        sentFail:
          "Direct submission did not go through. Send your formatted brief immediately by email or WhatsApp below:",
        readyPrompt: (brand) =>
          `Your brief is formatted and ready. Choose how you would like to send it to ${brand}:`,
        openEmail: "Open in Email",
        sendWa: "Send via WhatsApp"
      }
    },

    fr: {
      dir: "ltr",
      metaTitle: {
        home: "Lyotta Sourcing | Sourcing Direct en Chine : Machines & Produits",
        onsite: "Lyotta Sourcing | Visites d’Usines, Salons, Conseil & Contrôle Qualité en Chine"
      },
      metaDesc: {
        home: "Équipe de sourcing sur place à Hangzhou, en Chine. Spécialisée dans les machines industrielles et le sourcing direct de tous vos produits commerciaux auprès d’usines vérifiées.",
        onsite: "Engagez notre équipe à Hangzhou pour des visites d’usines, accompagnement de voyage en Chine, salons professionnels, conseil ou contrôle qualité indépendant."
      },
      whatsappPrefill:
        "Bonjour Lyotta Sourcing, je souhaite discuter d’un projet de sourcing en Chine.",
      whatsappOnsitePrefill:
        "Bonjour Ziad, je souhaite discuter d’un accompagnement sur place en Chine (visite d’usine, salon, conseil ou contrôle qualité).",
      emailSubject: "Demande de sourcing - Lyotta Sourcing",
      copyAria: "Copier l’adresse e-mail",
      whatsappAria: "Écrire sur WhatsApp",
      copied: (addr) => `Adresse copiée : ${addr}`,
      emailFallback: (addr) => `Adresse e-mail : ${addr}`,
      strings: {
        skip: "Aller au contenu principal",
        "nav.services": "Nos services",
        "nav.why": "Pourquoi Lyotta",
        "nav.process": "Notre méthode",
        "nav.onsite": "Services sur site",
        "nav.contact": "Nous contacter",
        "hero.title": "Sourcing direct en Chine pour vos machines et tous vos produits.",
        "hero.lead":
          "Notre équipe est sur place à Hangzhou, en Chine. Spécialisés dans les bassins industriels de machines, nous sourçons aussi tous vos produits commerciaux directement auprès d’usines vérifiées.",
        "hero.cta": "Envoyer un brief",
        "hero.whatsapp": "WhatsApp",
        "hubs.hz": "Notre base : emballage, quincaillerie, produits généraux",
        "hubs.js": "Outillage CNC, lignes industrielles",
        "hubs.gd": "Automatisation, électronique, équipements",
        "hubs.sd": "Machines lourdes, métallurgie",
        "metrics.machines": "Machines sourcées",
        "metrics.products": "Produits sourcés",
        "metrics.shipments": "Expéditions livrées",
        "metrics.factories": "Usines visitées",
        "services.title": "Spécialistes des machines. Tous produits en Chine.",
        "services.intro":
          "Des équipements industriels aux produits commerciaux courants, notre équipe à Hangzhou vous connecte directement à des usines vérifiées.",
        "services.row1.title": "Machines et équipements industriels",
        "services.row1.body":
          "Centres CNC, lignes d’emballage et de remplissage, travail du métal et du bois, matériel agricole et pièces détachées, sourcés directement chez des fabricants spécialisés avec normes électriques et techniques vérifiées en amont.",
        "services.row2.title": "Vérification sur site et tests",
        "services.row2.body":
          "Notre équipe visite les usines en personne pour distinguer les vrais ateliers des revendeurs, inspecter les échantillons et réaliser des essais vidéo des machines avant le paiement du solde.",
        "services.row3.title": "Produits généraux et export",
        "services.row3.body":
          "Nous sourçons tout produit commercial ou grand public en Chine, incluant quincaillerie, agencement, articles retail, emballages sur mesure et commandes multi-usines, avec contrôle qualité avant expédition et fret jusqu’à votre port.",
        "services.standaloneLead":
          "Vous gérez déjà votre sourcing ? Vous pouvez aussi engager notre équipe à Hangzhou uniquement pour des visites d’usines, voyages en Chine, salons, conseil ou contrôle qualité.",
        "services.standaloneCta": "Découvrir nos services sur site",
        "why.title": "Conçu pour l’acheteur, pas pour l’intermédiaire.",
        "why.intro":
          "Notre équipe travaille sur place depuis Hangzhou uniquement dans votre intérêt, sans marges cachées, sans usines dissimulées et sans incertitude à distance.",
        "why.lyottaSub": "Notre équipe sur place à Hangzhou, Chine",
        "why.tabAgent": "vs. Agent classique",
        "why.tabDiy": "vs. En autonomie",
        "why.rows.0.label": "Transparence des devis",
        "why.rows.0.lyotta": "Devis d’usine transmis directement, sans aucune marge cachée.",
        "why.rows.1.label": "Présence sur place en Chine",
        "why.rows.1.lyotta":
          "Notre équipe est basée à Hangzhou et visite les usines en personne à travers la Chine.",
        "why.rows.2.label": "Visibilité sur l’usine",
        "why.rows.2.lyotta":
          "Vous connaissez l’usine exacte qui fabrique votre commande, jamais masquée par un revendeur.",
        "why.rows.3.label": "Précision technique",
        "why.rows.3.lyotta":
          "Spécifications, tensions, échantillons et essais vidéo en marche contrôlés avant expédition.",
        "why.rows.4.label": "Intérêts alignés",
        "why.rows.4.lyotta": "Nous défendons uniquement votre côté, sans rétrocommissions d’usines.",
        "process.title": "Comment travaille notre équipe",
        "process.intro": "Quatre étapes directes gérées par notre équipe à Hangzhou.",
        "process.s1.title": "Envoyez votre brief",
        "process.s1.body":
          "Partagez plans, fiches techniques, photos, liens et quantités. Nous validons les détails techniques et export dès le départ.",
        "process.s2.title": "Vérification des usines en Chine",
        "process.s2.body":
          "Notre équipe identifie de vrais fabricants, écarte les revendeurs et vous remet des devis directs.",
        "process.s3.title": "Échantillons et tests",
        "process.s3.body":
          "Nous contrôlons échantillons, tolérances ou essais vidéo en marche avant le paiement du solde.",
        "process.s4.title": "Inspection et expédition",
        "process.s4.body":
          "Contrôle qualité avant départ, mise en caisse export ou chargement conteneur, et fret jusqu’à votre port.",
        "faq.title": "Questions fréquentes",
        "faq.intro": "Des réponses claires avant d’envoyer votre premier brief.",
        "faq.q1": "Comment vérifiez-vous qu’il s’agit d’une vraie usine et non d’une société de trading ?",
        "faq.a1":
          "Nous contrôlons l’enregistrement officiel chinois, le périmètre industriel déclaré, l’adresse et les équipements de l’atelier, et nous visitons les sites directement avant de recommander un fournisseur.",
        "faq.q2": "Pouvez-vous inspecter ou tester une machine en vidéo avant le paiement du solde ?",
        "faq.a2":
          "Oui. Avant votre règlement final, notre équipe inspecte les machines sur place, vérifie les normes électriques et composants, et vous transmet photos détaillées et essais vidéo en marche.",
        "faq.q3": "Que dois-je envoyer pour démarrer une demande ?",
        "faq.a3":
          "Envoyez ce dont vous disposez : plan technique, spécifications machine, lien de référence, photo produit, quantité estimée et pays de destination. Nous précisons le reste avec vous dès le départ.",
        "faq.q4": "Puis-je faire appel à votre équipe uniquement pour une visite d’usine, un salon ou un contrôle qualité ?",
        "faq.a4":
          "Oui. Même si vous avez déjà trouvé votre fournisseur ou que vous voyagez en Chine vous-même, notre équipe à Hangzhou assure visites d’usines, accompagnement salons, conseil et inspections qualité à la carte.",
        "contact.title": "Nous contacter",
        "contact.lead":
          "Envoyez vos spécifications, photos ou liens pour des machines ou des produits généraux. Notre équipe à Hangzhou vous répond avec les disponibilités usines et les prochaines étapes.",
        "contact.directLabel": "Contact direct à Hangzhou",
        "contact.whatsappLabel": "WhatsApp",
        "contact.whatsappCta": "Écrire sur WhatsApp",
        "contact.emailLabel": "E-mail",
        "contact.copy": "Copier",
        "form.nameLabel": "Votre nom",
        "form.emailLabel": "E-mail professionnel",
        "form.qtyLabel": "Quantité souhaitée (optionnel)",
        "form.specsLabel": "Que souhaitez-vous sourcer ?",
        "form.submit": "Envoyer le brief",
        "form.responseNote": "Réponse directe de notre équipe à Hangzhou sous 24 heures.",
        "onsite.back": "Retour à l’accueil",
        "onsite.heroTitle": "Accompagnement sur place en Chine, même si vous sourcez seul.",
        "onsite.heroLead":
          "Vous avez déjà un fournisseur ou vous préparez un voyage d’affaires en Chine ? Engagez notre équipe à Hangzhou à la carte pour vos visites d’usines, salons professionnels, conseil ou contrôle qualité, sans obligation de sourcing complet.",
        "onsite.heroWa": "Organiser avec Ziad sur WhatsApp",
        "onsite.heroForm": "Envoyer une demande",
        "onsite.servicesTitle": "Choisissez uniquement l’appui sur site dont vous avez besoin.",
        "onsite.servicesIntro":
          "Chaque prestation ci-dessous est accessible indépendamment, pour un premier voyage en Chine comme pour auditer un fournisseur existant.",
        "onsite.c1.title": "Visites d’usines et voyages en Chine",
        "onsite.c1.body":
          "Vous venez en Chine ? Notre équipe organise les rendez-vous usines, les déplacements locaux et l’interprétation technique en mandarin, français, anglais et arabe dans le Zhejiang, Jiangsu, Guangdong et Shandong.",
        "onsite.c2.title": "Accompagnement salons professionnels",
        "onsite.c2.body":
          "Parcourez la Canton Fair, Yiwu ou les salons machines avec un partenaire local qui distingue les vraies usines des stands de trading, obtient des devis clairs et assure le suivi après le salon.",
        "onsite.c3.title": "Conseil en sourcing et fabrication",
        "onsite.c3.body":
          "Besoin d’un avis objectif avant d’envoyer un acompte ? Nous vérifions l’historique fournisseur, comparons vos devis aux vrais prix d’usines chinois, relisons vos spécifications et signalons les risques cachés.",
        "onsite.c4.title": "Contrôle qualité et inspection indépendants",
        "onsite.c4.body":
          "Vous avez passé commande directement ? Notre équipe à Hangzhou réalise inspections en usine, contrôle d’échantillons, essais vidéo machines, vérification des caisses export et supervision du chargement conteneur.",
        "onsite.galleryTitle": "Sur le terrain en Chine.",
        "onsite.galleryIntro":
          "Photos réelles prises lors de nos visites d’usines et campus industriels à Hangzhou et dans les bassins voisins.",
        "onsite.p1.cap": "Ligne automatisée de moulage par injection",
        "onsite.p2.cap": "Entrepôt automatisé grande hauteur à Hangzhou",
        "onsite.p3.cap": "Visite du campus industriel ROBAM, Hangzhou",
        "onsite.ctaTitle": "Besoin d’une présence sur site pour votre visite ou commande ?",
        "onsite.ctaLead":
          "Écrivez directement à Ziad avec vos dates, la ville de l’usine ou vos besoins d’inspection. Réponse directe de Hangzhou sous 24 heures.",
        footer: "© 2026 LYOTTA, Hangzhou, Chine"
      },
      placeholders: {
        "form.namePlaceholder": "Jean Dupont…",
        "form.emailPlaceholder": "jean@entreprise.fr…",
        "form.qtyPlaceholder": "1 machine, ou 2 000 unités…",
        "form.specsPlaceholder":
          "Décrivez la machine ou le produit, les spécifications, le pays de destination, ou collez un lien…"
      },
      alts: {
        "services.row1.alt": "Broche CNC usinant des pièces métalliques industrielles",
        "services.row2.alt": "Ingénieur testant une broche CNC avec un contrôleur portatif",
        "services.row3.alt": "Entrepôt industriel automatisé grande hauteur visité à Hangzhou par Lyotta Sourcing",
        "process.s1.alt": "Étude de plans techniques et du cahier des charges",
        "process.s2.alt": "Vérification d’usine sur site à côté d’une machine industrielle",
        "process.s3.alt": "Pied à coulisse de précision contrôlant les tolérances métalliques",
        "process.s4.alt": "Conteneurs d’exportation empilés dans un port commercial",
        "onsite.p1.alt": "Ligne automatisée de moulage par injection inspectée sur place en Chine",
        "onsite.p2.alt": "Entrepôt robotisé grande hauteur avec convoyeurs à Hangzhou",
        "onsite.p3.alt": "Visite du campus industriel intelligent ROBAM à Hangzhou"
      },
      compare: {
        agent: {
          label: "Agent classique",
          subtitle: "Intermédiaire à la commission ou société de trading",
          rows: [
            { status: "fail", text: "Les prix d’usine sont souvent gonflés en coulisses sur chaque commande." },
            { status: "warn", text: "Souvent des intermédiaires à distance qui appellent des commerciaux sans visiter les ateliers." },
            { status: "fail", text: "Le vrai fabricant reste caché pour vous maintenir dépendant de l’agent." },
            { status: "fail", text: "Simple transmission de catalogues avec un risque élevé d’erreurs techniques." },
            { status: "fail", text: "Souvent orienté vers les usines offrant des remises privées." }
          ]
        },
        diy: {
          label: "En autonomie",
          subtitle: "Annuaires Alibaba et prospection à froid depuis l’étranger",
          rows: [
            { status: "warn", text: "Devis directs, mais sans repères locaux ni levier de négociation." },
            { status: "fail", text: "Personne sur place en Chine pour inspecter l’atelier ou vérifier les capacités." },
            { status: "warn", text: "La vôtre à terme, après des semaines passées à écarter les revendeurs." },
            { status: "warn", text: "Facile de manquer un détail électrique ou technique avec la barrière de la langue." },
            { status: "warn", text: "Aligné avec vous, mais vous assumez seul tous les risques qualité et transport." }
          ]
        }
      },
      form: {
        errName: "Indiquez votre nom pour que nous sachions à qui répondre.",
        errEmail: "Saisissez une adresse e-mail professionnelle valide.",
        errSpecs: "Ajoutez une courte description de la machine ou du produit recherché.",
        sending: "Envoi en cours…",
        notSpecified: "Non précisé",
        summaryFrom: (name, mail) => `Brief de sourcing de ${name} (${mail})`,
        summaryQty: (qty) => `Quantité : ${qty}`,
        summaryDetails: (specs) => `Détails : ${specs}`,
        sentOk: (mail) =>
          `Brief reçu. Notre équipe à Hangzhou étudie vos spécifications et vous répondra à ${mail}.`,
        sentFail:
          "L’envoi direct a échoué. Transmettez immédiatement votre brief formaté par e-mail ou WhatsApp ci-dessous :",
        readyPrompt: (brand) =>
          `Votre brief est prêt. Choisissez comment l’envoyer directement à ${brand} :`,
        openEmail: "Ouvrir dans l’e-mail",
        sendWa: "Envoyer sur WhatsApp"
      }
    },

    ar: {
      dir: "rtl",
      metaTitle: {
        home: "Lyotta Sourcing | توريد مباشر من الصين للآلات الصناعية والمنتجات",
        onsite: "Lyotta Sourcing | زيارات المصانع، المعارض، الاستشارات وفحص الجودة في الصين"
      },
      metaDesc: {
        home: "فريق توريد ميداني في Hangzhou بالصين. متخصصون في مراكز تصنيع الآلات الصناعية وتوريد جميع المنتجات التجارية مباشرة من مصانع موثّقة.",
        onsite: "استعن بفريقنا في Hangzhou بشكل مستقل لزيارات المصانع، مرافقة رحلات العمل في الصين، المعارض التجارية، الاستشارات، وفحص الجودة قبل الشحن."
      },
      whatsappPrefill:
        "مرحباً Lyotta Sourcing، أرغب في مناقشة طلب توريد من الصين.",
      whatsappOnsitePrefill:
        "مرحباً Ziad، أرغب في مناقشة خدمات ميدانية في الصين (زيارة مصنع، معرض تجاري، استشارة، أو فحص جودة).",
      emailSubject: "طلب توريد - Lyotta Sourcing",
      copyAria: "نسخ البريد الإلكتروني",
      whatsappAria: "WhatsApp",
      copied: (addr) => `تم نسخ البريد الإلكتروني: ${addr}`,
      emailFallback: (addr) => `البريد الإلكتروني: ${addr}`,
      strings: {
        skip: "الانتقال إلى المحتوى الرئيسي",
        "nav.services": "خدماتنا",
        "nav.why": "لماذا Lyotta",
        "nav.process": "آلية العمل",
        "nav.onsite": "خدمات ميدانية",
        "nav.contact": "تواصل معنا",
        "hero.title": "توريد مباشر من الصين للآلات الصناعية وكافة المنتجات التجارية.",
        "hero.lead":
          "فريقنا متواجد ميدانياً في Hangzhou بالصين. نتخصص في مراكز تصنيع الآلات الصناعية، ونوفر أيضاً مختلف المنتجات التجارية مباشرة من مصانع موثّقة.",
        "hero.cta": "أرسل طلبك",
        "hero.whatsapp": "WhatsApp",
        "hubs.hz": "مقرّنا الرئيسي: آلات التعبئة، العدد الصناعية، المنتجات العامة",
        "hubs.js": "معدات CNC الدقيقة وخطوط الإنتاج",
        "hubs.gd": "الأتمتة، الإلكترونيات، والمعدات الصناعية",
        "hubs.sd": "المعدات الثقيلة وتشكيل المعادن",
        "metrics.machines": "آلة تم توريدها",
        "metrics.products": "منتج تم توريده",
        "metrics.shipments": "شحنة تم تسليمها",
        "metrics.factories": "مصنع تمت زيارته",
        "services.title": "متخصصون في مراكز الآلات. ونورّد أي منتج من الصين.",
        "services.intro":
          "من المعدات الصناعية إلى المنتجات التجارية اليومية، يربطك فريقنا في Hangzhou مباشرة بمصانع حقيقية وموثّقة.",
        "services.row1.title": "الآلات والمعدات الصناعية",
        "services.row1.body":
          "مراكز CNC، خطوط التعبئة والتغليف، معدات المعادن والأخشاب، الآلات الزراعية وقطع الغيار، مباشرة من المصانع المتخصصة مع التحقق المسبق من المواصفات الكهربائية والفنية.",
        "services.row2.title": "فحص المصانع والاختبار الميداني",
        "services.row2.body":
          "يزور فريقنا المصانع ميدانياً للتمييز بين المصانع الحقيقية والوسطاء، وفحص العينات، وإجراء اختبارات تشغيل مباشرة بالفيديو قبل سداد الدفعة النهائية.",
        "services.row3.title": "المنتجات العامة والتصدير",
        "services.row3.body":
          "نوفر أي منتج تجاري أو استهلاكي تحتاجه من الصين، بما في ذلك العدد والتجهيزات ومنتجات التجزئة والتغليف المخصص وتجميع الطلبات من عدة مصانع، مع الفحص والشحن حتى مينائك.",
        "services.standaloneLead":
          "تدير التوريد بنفسك؟ يمكنك الاستعانة بفريقنا في Hangzhou فقط لزيارات المصانع، رحلات الصين، المعارض التجارية، الاستشارات، أو فحص الجودة.",
        "services.standaloneCta": "استعرض الخدمات الميدانية",
        "why.title": "نعمل لمصلحة المشتري، لا لمصلحة الوسيط.",
        "why.intro":
          "يعمل فريقنا ميدانياً من Hangzhou لصالحك حصراً، دون هوامش مخفية أو مصانع محجوبة أو مخاطرة عن بُعد.",
        "why.lyottaSub": "فريقنا الميداني في Hangzhou، الصين",
        "why.tabAgent": "مقابل الوكيل التقليدي",
        "why.tabDiy": "مقابل التوريد الذاتي",
        "why.rows.0.label": "شفافية الأسعار",
        "why.rows.0.lyotta": "عروض أسعار المصنع الأصلية بوضوح تام ودون أي هوامش مخفية.",
        "why.rows.1.label": "تواجد ميداني في الصين",
        "why.rows.1.lyotta": "فريقنا متواجد في Hangzhou ويزور المصانع شخصياً في مختلف مناطق الصين.",
        "why.rows.2.label": "معرفة المصنع الحقيقي",
        "why.rows.2.lyotta": "تعرف المصنع الفعلي الذي ينتج طلبك بوضوح، دون إخفائه خلف وسطاء.",
        "why.rows.3.label": "الدقة الفنية والمواصفات",
        "why.rows.3.lyotta": "التحقق من المواصفات والجهد الكهربائي والعينات وتجارب التشغيل المباشرة قبل الشحن.",
        "why.rows.4.label": "تطابق المصالح",
        "why.rows.4.lyotta": "نقف في صفك وحدك، دون أي عمولات سرية من المصانع.",
        "process.title": "كيف يعمل فريقنا",
        "process.intro": "أربع خطوات واضحة يديرها فريقنا في Hangzhou.",
        "process.s1.title": "أرسل تفاصيل طلبك",
        "process.s1.body":
          "شارك الرسومات أو المواصفات أو الصور أو الروابط والكمية. نؤكد المتطلبات الفنية والتصديرية منذ البداية.",
        "process.s2.title": "فحص المصانع في الصين",
        "process.s2.body":
          "يحدد فريقنا المصانع الحقيقية، ويستبعد الوسطاء، ويقدم لك عروض أسعار مباشرة.",
        "process.s3.title": "العينات واختبار التشغيل",
        "process.s3.body":
          "نفحص العينات ودقة التصنيع أو نجري اختبار تشغيل مباشر بالفيديو قبل سداد الرصيد المتبقي.",
        "process.s4.title": "الفحص والشحن التصديري",
        "process.s4.body":
          "فحص الجودة قبل الشحن، التغليف الخشبي أو تحميل الحاويات، وترتيب الشحن حتى مينائك.",
        "faq.title": "أسئلة شائعة",
        "faq.intro": "إجابات مباشرة قبل إرسال أول طلب.",
        "faq.q1": "كيف تتحققون من أن المورد مصنع حقيقي وليس شركة تجارية؟",
        "faq.a1":
          "نراجع السجل التجاري الصيني ونطاق التصنيع المعتمد، ونتحقق من موقع الورشة والمعدات، ونزور المصانع ميدانياً قبل التوصية بأي مورد.",
        "faq.q2": "هل يمكنكم فحص الآلة أو اختبارها بالفيديو قبل سداد الدفعة النهائية؟",
        "faq.a2":
          "نعم. قبل اعتماد الدفعة النهائية، يفحص فريقنا الآلات ميدانياً ويتحقق من الجهد الكهربائي والمكونات ويرسل صوراً مفصلة وفيديو تشغيل مباشر.",
        "faq.q3": "ما الذي أحتاج لإرساله لبدء طلب التوريد؟",
        "faq.a3":
          "أرسل ما لديك: رسم هندسي، مواصفات الآلة، رابط مرجعي، صورة منتج، الكمية التقريبية، ودولة الوجهة. ونوضح معك أي تفاصيل متبقية منذ البداية.",
        "faq.q4": "هل يمكن الاستعانة بفريقكم فقط لزيارة مصنع أو معرض تجاري أو فحص جودة؟",
        "faq.a4":
          "نعم. حتى لو وجدت المورد بنفسك أو كنت مسافراً إلى الصين، يقدم فريقنا في Hangzhou زيارات مصانع مستقلة، مرافقة المعارض، الاستشارات، وفحص الجودة قبل الشحن.",
        "contact.title": "تواصل معنا",
        "contact.lead":
          "أرسل المواصفات أو الصور أو الروابط سواء للآلات أو المنتجات العامة. سيرد فريقنا في Hangzhou بتوفر المصانع والخطوات التالية.",
        "contact.directLabel": "التواصل المباشر في Hangzhou",
        "contact.whatsappLabel": "WhatsApp",
        "contact.whatsappCta": "تواصل عبر WhatsApp",
        "contact.emailLabel": "البريد الإلكتروني",
        "contact.copy": "نسخ",
        "form.nameLabel": "الاسم",
        "form.emailLabel": "البريد الإلكتروني للعمل",
        "form.qtyLabel": "الكمية المطلوبة (اختياري)",
        "form.specsLabel": "ما الذي ترغب في توريده؟",
        "form.submit": "إرسال طلب التوريد",
        "form.responseNote": "رد مباشر من فريقنا في Hangzhou خلال 24 ساعة.",
        "onsite.back": "العودة للصفحة الرئيسية",
        "onsite.heroTitle": "دعم ميداني في الصين، حتى لو كنت تدير التوريد بنفسك.",
        "onsite.heroLead":
          "لديك مورد بالفعل أو تخطط لرحلة عمل إلى الصين؟ استعن بفريقنا في Hangzhou بشكل مستقل لزيارات المصانع، مرافقة المعارض التجارية، الاستشارات، أو فحص الجودة دون الحاجة لإسناد التوريد الكامل إلينا.",
        "onsite.heroWa": "رتّب مع Ziad عبر WhatsApp",
        "onsite.heroForm": "إرسال طلب",
        "onsite.servicesTitle": "اختر الخدمة الميدانية التي تحتاجها فقط.",
        "onsite.servicesIntro":
          "كل خدمة أدناه متاحة بشكل مستقل، سواء كانت هذه زيارتك الأولى للصين أو لتدقيق مورد حالي.",
        "onsite.c1.title": "زيارات المصانع ومرافقة رحلات الصين",
        "onsite.c1.body":
          "تخطط لزيارة الصين؟ ينظم فريقنا جدول المصانع، التنقلات المحلية، والترجمة الفنية بالصينية والإنجليزية والفرنسية والعربية في Zhejiang وJiangsu وGuangdong وShandong.",
        "onsite.c2.title": "الإرشاد في المعارض التجارية",
        "onsite.c2.body":
          "زُر Canton Fair أو أسواق Yiwu أو معارض الآلات برفقة شريك ميداني يميز المصانع الحقيقية عن الوسطاء، ويجمع عروض أسعار دقيقة ويتابع مع المصانع بعد المعرض.",
        "onsite.c3.title": "استشارات التوريد والتصنيع",
        "onsite.c3.body":
          "تحتاج رأياً ثانياً قبل تحويل العربون؟ نتحقق من خلفية المورد، ونقارن الأسعار بأسعار المصانع الحقيقية في الصين، ونراجع المواصفات الفنية لكشف أي مخاطر مبكراً.",
        "onsite.c4.title": "فحص جودة مستقل قبل الشحن",
        "onsite.c4.body":
          "طلبت البضاعة بنفسك؟ يجري فريقنا في Hangzhou فحصاً مستقلاً داخل المصنع للعينات وخطوط الإنتاج واختبارات تشغيل الآلات بالفيديو وفحص الصناديق وتحميل الحاويات.",
        "onsite.galleryTitle": "ميدانياً في الصين.",
        "onsite.galleryIntro":
          "صور حقيقية من زياراتنا للمصانع والمجمعات الصناعية في Hangzhou والمناطق الصناعية المجاورة.",
        "onsite.p1.cap": "خط إنتاج آلي لحقن البلاستيك",
        "onsite.p2.cap": "مستودع آلي مرتفع في Hangzhou",
        "onsite.p3.cap": "زيارة مجمع ROBAM الصناعي في Hangzhou",
        "onsite.ctaTitle": "تحتاج فريقاً ميدانياً لزيارتك أو طلبيتك القادمة؟",
        "onsite.ctaLead":
          "راسل Ziad مباشرة بالمواعيد أو مدينة المصنع أو متطلبات الفحص. رد مباشر من Hangzhou خلال 24 ساعة.",
        footer: "© 2026 LYOTTA, Hangzhou, China"
      },
      placeholders: {
        "form.namePlaceholder": "أحمد المنصور…",
        "form.emailPlaceholder": "name@company.com…",
        "form.qtyPlaceholder": "آلة واحدة، أو 2,000 قطعة…",
        "form.specsPlaceholder":
          "صف الآلة أو المنتج والمواصفات ودولة الوجهة، أو أرفق رابطاً…"
      },
      alts: {
        "services.row1.alt": "ماكينة CNC دقيقة تقطع أجزاء معدنية صناعية",
        "services.row2.alt": "مهندس يفحص ماكينة CNC باستخدام وحدة تحكم يدوية",
        "services.row3.alt": "مستودع صناعي آلي مرتفع في Hangzhou تمت زيارته بواسطة Lyotta Sourcing",
        "process.s1.alt": "مراجعة الرسومات الهندسية ومواصفات المشروع",
        "process.s2.alt": "فحص ميداني داخل مصنع بجوار الآلات الصناعية",
        "process.s3.alt": "أداة قياس دقيقة لفحص تفاوتات القطع المعدنية",
        "process.s4.alt": "حاويات شحن تصديري مكدسة في ميناء تجاري",
        "onsite.p1.alt": "خط إنتاج آلي لحقن البلاستيك تم فحصه ميدانياً في الصين",
        "onsite.p2.alt": "رفوف وناقلات مستودع صناعي آلي في Hangzhou",
        "onsite.p3.alt": "زيارة مجمع ROBAM الصناعي الذكي في Hangzhou"
      },
      compare: {
        agent: {
          label: "الوكيل التقليدي",
          subtitle: "وسيط بالعمولة أو شركة تجارية",
          rows: [
            { status: "fail", text: "غالباً ما تُضاف زيادات غير معلنة على أسعار المصنع في كل طلبية." },
            { status: "warn", text: "غالباً وسطاء يعملون عن بُعد عبر الهاتف دون زيارة أرض المصنع." },
            { status: "fail", text: "يُبقي الوكيل هوية المصنع الحقيقي مخفية لضمان ارتباطك به." },
            { status: "fail", text: "مجرد تمرير كتالوجات مع مخاطرة عالية بأخطاء فنية مكلفة." },
            { status: "fail", text: "غالباً ما يوجّهك نحو المصانع التي تدفع له عمولات خاصة." }
          ]
        },
        diy: {
          label: "التوريد الذاتي",
          subtitle: "البحث المباشر عبر Alibaba والتواصل عن بُعد",
          rows: [
            { status: "warn", text: "أسعار مباشرة، لكن دون معرفة بأسعار السوق المحلي أو قوة تفاوض." },
            { status: "fail", text: "لا يوجد شخص محلي في الصين لمعاينة المصنع أو التحقق من طاقته الإنتاجية." },
            { status: "warn", text: "تصل إليه في النهاية، لكن بعد أسابيع من فرز الشركات التجارية المتنكرة كمصانع." },
            { status: "warn", text: "سهولة وقوع أخطاء في الجهد الكهربائي أو المواصفات بسبب حاجز اللغة." },
            { status: "warn", text: "تعمل لصالحك، لكنك تتحمل وحدك كامل مخاطر الجودة والشحن." }
          ]
        }
      },
      form: {
        errName: "أدخل اسمك حتى نعرف لمن نوجه الرد.",
        errEmail: "أدخل بريداً إلكترونياً صالحاً للعمل حتى نتمكن من الرد عليك.",
        errSpecs: "أضف وصفاً مختصراً للآلة أو المنتج الذي ترغب في توريده.",
        sending: "جارٍ إرسال الطلب…",
        notSpecified: "غير محدد",
        summaryFrom: (name, mail) => `طلب توريد من ${name} (${mail})`,
        summaryQty: (qty) => `الكمية: ${qty}`,
        summaryDetails: (specs) => `التفاصيل: ${specs}`,
        sentOk: (mail) =>
          `تم استلام طلبك. سيراجع فريقنا في Hangzhou المواصفات ويرد عليك عبر ${mail}.`,
        sentFail:
          "تعذر الإرسال المباشر. أرسل طلبك المجهز فوراً عبر البريد الإلكتروني أو WhatsApp أدناه:",
        readyPrompt: (brand) =>
          `طلبك جاهز للإرسال. اختر الطريقة المفضلة لإرساله مباشرة إلى ${brand}:`,
        openEmail: "فتح في البريد الإلكتروني",
        sendWa: "إرسال عبر WhatsApp"
      }
    }
  };

  // Detect initial language: ?lang= > localStorage > navigator.languages > en
  const detectInitialLang = () => {
    const param = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (I18N[param]) return param;

    try {
      const saved = localStorage.getItem("lyotta_lang");
      if (saved && I18N[saved]) return saved;
    } catch {
      // Ignore storage access restrictions
    }

    const browserLangs = navigator.languages || [navigator.language || "en"];
    for (const code of browserLangs) {
      const base = String(code).toLowerCase().split("-")[0];
      if (I18N[base]) return base;
    }
    return "en";
  };

  let currentLang = detectInitialLang();
  let currentCompareKey =
    new URLSearchParams(window.location.search).get("compare") === "diy" ? "diy" : "agent";

  // 1. Optional logo override via config.js
  if (cfg.logoImageSrc) {
    const lockup = document.getElementById("brand-lockup");
    const existingImg = lockup?.querySelector(".brand-logo-img");
    if (existingImg) {
      existingImg.src = cfg.logoImageSrc;
    } else if (lockup) {
      const wordmark = document.getElementById("brand-wordmark");
      const logoImg = document.createElement("img");
      logoImg.className = "brand-logo-img";
      logoImg.src = cfg.logoImageSrc;
      logoImg.alt = cfg.brandName || "Lyotta";
      logoImg.width = 1024;
      logoImg.height = 229;
      if (wordmark) wordmark.hidden = true;
      lockup.appendChild(logoImg);
    }
  }

  // 1b. Apply verified track record numbers from config.js if defined
  if (cfg.metrics && typeof cfg.metrics === "object") {
    document.querySelectorAll("[data-metric]").forEach((el) => {
      const key = el.getAttribute("data-metric");
      if (key && cfg.metrics[key] !== undefined && cfg.metrics[key] !== null) {
        el.textContent = String(cfg.metrics[key]);
      }
    });
  }

  // 2. Helpers for WhatsApp & Email links
  const buildWhatsAppUrl = (message) => {
    const encoded = encodeURIComponent(message);
    return whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  };

  const iconSvg = {
    fail: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3.5 3.5 10.5 10.5M10.5 3.5 3.5 10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>',
    warn: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" /></svg>'
  };

  const compareTabs = Array.from(document.querySelectorAll("[data-compare-target]"));
  const altSubtitle = document.getElementById("alt-subtitle");
  const panelEl = document.getElementById("panel-comparison-rows");
  const emailLink = document.getElementById("direct-email-link");
  const copyBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");
  const langDropdown = document.getElementById("lang-dropdown");
  const langTrigger = document.getElementById("lang-trigger");
  const langCurrentEl = document.getElementById("lang-current");
  const langMenu = document.getElementById("lang-menu");
  const langButtons = Array.from(document.querySelectorAll(".lang-option[data-lang]"));

  const isLangMenuOpen = () => langDropdown?.classList.contains("is-open") || false;

  const closeLangMenu = ({ returnFocus = false } = {}) => {
    if (!langDropdown || !langTrigger || !langMenu || !isLangMenuOpen()) return;
    langDropdown.classList.remove("is-open");
    langMenu.setAttribute("inert", "");
    langTrigger.setAttribute("aria-expanded", "false");
    if (returnFocus) langTrigger.focus();
  };

  const openLangMenu = ({ focusActive = false } = {}) => {
    if (!langDropdown || !langTrigger || !langMenu) return;
    langDropdown.classList.add("is-open");
    langMenu.removeAttribute("inert");
    langTrigger.setAttribute("aria-expanded", "true");
    if (focusActive) {
      const activeBtn = langButtons.find((b) => b.classList.contains("is-active")) || langButtons[0];
      if (activeBtn) activeBtn.focus();
    }
  };

  const renderComparison = (key, { syncUrl = false } = {}) => {
    if (!compareTabs.length) return;
    const dict = I18N[currentLang];
    const data = dict.compare[key];
    if (!data) return;
    currentCompareKey = key;

    compareTabs.forEach((tab) => {
      const isCurrent = tab.getAttribute("data-compare-target") === key;
      tab.classList.toggle("is-active", isCurrent);
      tab.setAttribute("aria-selected", String(isCurrent));
      tab.setAttribute("tabindex", isCurrent ? "0" : "-1");
      if (isCurrent && panelEl) {
        panelEl.setAttribute("aria-labelledby", tab.id);
      }
    });

    if (altSubtitle) altSubtitle.textContent = data.subtitle;

    document.querySelectorAll("[data-alt-heading]").forEach((el) => {
      el.textContent = data.label;
    });

    data.rows.forEach((row, index) => {
      const cellBody = document.querySelector(`[data-alt-row="${index}"]`);
      if (!cellBody) return;
      const iconWrap = cellBody.querySelector(".status-icon");
      const textEl = cellBody.querySelector("p");
      if (iconWrap) {
        iconWrap.className = `status-icon status-${row.status}`;
        iconWrap.innerHTML = iconSvg[row.status] || iconSvg.warn;
      }
      if (textEl) {
        textEl.textContent = row.text;
      }
    });

    if (syncUrl && window.history && typeof window.history.replaceState === "function") {
      const url = new URL(window.location.href);
      if (key === "agent") {
        url.searchParams.delete("compare");
      } else {
        url.searchParams.set("compare", key);
      }
      window.history.replaceState(null, "", url.toString());
    }
  };

  const syncPageLinks = (lang) => {
    document.querySelectorAll("[data-page-link]").forEach((link) => {
      const raw = link.getAttribute("data-base-href") || link.getAttribute("href");
      if (!raw) return;
      if (!link.hasAttribute("data-base-href")) {
        link.setAttribute("data-base-href", raw);
      }
      const [pathPart, hashPart] = raw.split("#");
      const sep = pathPart.includes("?") ? "&" : "?";
      const nextHref = `${pathPart}${sep}lang=${lang}${hashPart ? `#${hashPart}` : ""}`;
      link.setAttribute("href", nextHref);
    });
  };

  const applyLanguage = (lang, { syncUrl = false, persist = false } = {}) => {
    if (!I18N[lang]) return;
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir || "ltr";
    document.title = dict.metaTitle[pageId] || dict.metaTitle.home;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc[pageId] || dict.metaDesc.home);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict.strings[key] !== undefined) {
        el.textContent = dict.strings[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict.placeholders[key] !== undefined) {
        el.setAttribute("placeholder", dict.placeholders[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict.alts[key] !== undefined) {
        el.setAttribute("alt", dict.alts[key]);
      }
    });

    const waText = pageId === "onsite" ? dict.whatsappOnsitePrefill : dict.whatsappPrefill;
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      el.setAttribute("href", buildWhatsAppUrl(waText));
      el.setAttribute("target", "_blank");
      if (el.classList.contains("nav-icon-link")) {
        el.setAttribute("aria-label", dict.whatsappAria);
      }
    });

    if (emailLink) {
      emailLink.textContent = email;
      emailLink.setAttribute(
        "href",
        `mailto:${email}?subject=${encodeURIComponent(dict.emailSubject)}`
      );
    }

    if (copyBtn) {
      copyBtn.setAttribute("aria-label", dict.copyAria);
    }

    if (langCurrentEl) {
      langCurrentEl.textContent = lang.toUpperCase();
    }

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    syncPageLinks(lang);
    renderComparison(currentCompareKey, { syncUrl: false });

    // Clear stale inline errors/status in the old language
    document.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
    });
    document.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
      el.removeAttribute("aria-invalid");
    });
    if (copyStatus) copyStatus.textContent = "";

    if (persist) {
      try {
        localStorage.setItem("lyotta_lang", lang);
      } catch {
        // Ignore storage errors
      }
    }

    if (syncUrl && window.history && typeof window.history.replaceState === "function") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    }
  };

  let switchTimer = null;
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const switchLanguageSmoothly = (nextLang) => {
    if (!nextLang || nextLang === currentLang || !I18N[nextLang]) return;

    if (prefersReducedMotion()) {
      applyLanguage(nextLang, { syncUrl: true, persist: true });
      return;
    }

    if (switchTimer) {
      window.clearTimeout(switchTimer);
      switchTimer = null;
    }

    document.documentElement.classList.add("is-lang-switching");
    switchTimer = window.setTimeout(() => {
      applyLanguage(nextLang, { syncUrl: true, persist: true });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.documentElement.classList.remove("is-lang-switching");
        });
      });
      switchTimer = null;
    }, 150);
  };

  // Wire stationary language pill dropdown (click, keyboard, outside-click)
  if (langTrigger && langMenu) {
    langTrigger.addEventListener("click", () => {
      if (!isLangMenuOpen()) {
        openLangMenu();
      } else {
        closeLangMenu();
      }
    });

    langTrigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLangMenu({ focusActive: true });
      }
    });

    document.addEventListener("click", (event) => {
      if (langDropdown && !langDropdown.contains(event.target)) {
        closeLangMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isLangMenuOpen()) {
        closeLangMenu({ returnFocus: true });
      }
    });
  }

  langButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang");
      closeLangMenu({ returnFocus: true });
      if (nextLang && nextLang !== currentLang) {
        switchLanguageSmoothly(nextLang);
      }
    });

    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        langButtons[(index + 1) % langButtons.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        langButtons[(index - 1 + langButtons.length) % langButtons.length].focus();
      }
    });
  });

  // Wire comparison tabs (click + keyboard Arrow/Home/End)
  if (compareTabs.length) {
    compareTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        renderComparison(tab.getAttribute("data-compare-target"), { syncUrl: true });
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % compareTabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + compareTabs.length) % compareTabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = compareTabs.length - 1;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          const nextTab = compareTabs[nextIndex];
          nextTab.focus();
          renderComparison(nextTab.getAttribute("data-compare-target"), { syncUrl: true });
        }
      });
    });
  }

  // Apply initial language on load
  applyLanguage(currentLang, { syncUrl: false, persist: false });

  // 4. Copy email button
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener("click", async () => {
      const dict = I18N[currentLang];
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = dict.copied(email);
      } catch {
        copyStatus.textContent = dict.emailFallback(email);
      }
      window.setTimeout(() => {
        copyStatus.textContent = "";
      }, 3500);
    });
  }

  // 5. Project Brief Form Validation & Submission
  const form = document.getElementById("brief-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("submit-brief-btn");

  if (form && feedback && submitBtn) {
    let hasUnsavedChanges = false;
    const trackedInputs = Array.from(form.querySelectorAll("input, textarea"));

    const updateDirtyState = () => {
      hasUnsavedChanges = trackedInputs.some((input) => input.value.trim().length > 0);
    };

    trackedInputs.forEach((input) => {
      input.addEventListener("input", updateDirtyState);
    });

    window.addEventListener("beforeunload", (event) => {
      if (!hasUnsavedChanges) return;
      event.preventDefault();
      event.returnValue = "";
    });

    const fields = {
      name: {
        el: document.getElementById("client-name"),
        err: document.getElementById("error-name"),
        validate: (v) => (v.trim().length >= 2 ? "" : I18N[currentLang].form.errName)
      },
      email: {
        el: document.getElementById("client-email"),
        err: document.getElementById("error-email"),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : I18N[currentLang].form.errEmail
      },
      specs: {
        el: document.getElementById("product-specs"),
        err: document.getElementById("error-specs"),
        validate: (v) => (v.trim().length >= 10 ? "" : I18N[currentLang].form.errSpecs)
      }
    };

    Object.values(fields).forEach(({ el, err }) => {
      if (!el) return;
      el.addEventListener("input", () => {
        if (el.getAttribute("aria-invalid") === "true") {
          el.removeAttribute("aria-invalid");
          if (err) err.textContent = "";
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const dict = I18N[currentLang];
      const f = dict.form;

      feedback.hidden = true;
      feedback.textContent = "";

      let firstInvalid = null;
      Object.values(fields).forEach(({ el, err, validate }) => {
        if (!el) return;
        const message = validate(el.value);
        if (message) {
          el.setAttribute("aria-invalid", "true");
          if (err) err.textContent = message;
          if (!firstInvalid) firstInvalid = el;
        } else {
          el.removeAttribute("aria-invalid");
          if (err) err.textContent = "";
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const payload = {
        name: fields.name.el.value.trim(),
        email: fields.email.el.value.trim(),
        quantity: document.getElementById("target-quantity")?.value.trim() || f.notSpecified,
        specs: fields.specs.el.value.trim()
      };

      const summaryText = [
        f.summaryFrom(payload.name, payload.email),
        f.summaryQty(payload.quantity),
        f.summaryDetails(payload.specs)
      ].join("\n");

      if (cfg.formEndpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = f.sending;
        try {
          const res = await fetch(cfg.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              name: payload.name,
              email: payload.email,
              quantity: payload.quantity,
              specs: payload.specs,
              language: currentLang.toUpperCase(),
              _subject: `${dict.emailSubject} (${payload.name})`,
              _replyto: payload.email,
              _template: "table"
            })
          });

          if (!res.ok) throw new Error("Request failed");

          form.reset();
          hasUnsavedChanges = false;
          feedback.hidden = false;
          feedback.textContent = f.sentOk(payload.email);
        } catch {
          feedback.hidden = false;
          feedback.innerHTML = "";
          const msg = document.createElement("p");
          msg.textContent = f.sentFail;
          feedback.appendChild(msg);
          feedback.appendChild(buildFallbackLinks(summaryText, dict));
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = dict.strings["form.submit"];
        }
        return;
      }

      hasUnsavedChanges = false;
      feedback.hidden = false;
      feedback.innerHTML = "";
      const heading = document.createElement("p");
      heading.textContent = f.readyPrompt(cfg.brandName || "Lyotta Sourcing");
      feedback.appendChild(heading);
      feedback.appendChild(buildFallbackLinks(summaryText, dict));
    });

    function buildFallbackLinks(summaryText, dict) {
      const wrap = document.createElement("div");
      wrap.className = "form-feedback-links";

      const mail = document.createElement("a");
      mail.href = `mailto:${email}?subject=${encodeURIComponent(dict.emailSubject)}&body=${encodeURIComponent(summaryText)}`;
      mail.textContent = dict.form.openEmail;

      const wa = document.createElement("a");
      wa.href = buildWhatsAppUrl(summaryText);
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.textContent = dict.form.sendWa;

      wrap.append(mail, wa);
      return wrap;
    }
  }
})();
