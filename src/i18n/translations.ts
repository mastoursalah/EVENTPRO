import { Language } from '../types/eventpro';

export interface Translations {
  brand: {
    sloganEn: string;
    sloganFr: string;
    location: string;
  };
  demoBanner: {
    label: string;
    detail: string;
    guideBtn: string;
    resetBtn: string;
  };
  nav: {
    home: string;
    services: string;
    packages: string;
    gallery: string;
    about: string;
    contact: string;
    clientArea: string;
    adminArea: string;
    bookNow: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  home: {
    aboutKicker: string;
    aboutTitle: string;
    aboutDesc: string;
    aboutPoints: { title: string; desc: string }[];
    servicesKicker: string;
    servicesTitle: string;
    servicesSubtitle: string;
    discoverMore: string;
    bookService: string;
    whyKicker: string;
    whyTitle: string;
    whyItems: { number: string; title: string; desc: string }[];
    howKicker: string;
    howTitle: string;
    howSteps: { step: string; title: string; desc: string }[];
    packagesKicker: string;
    packagesTitle: string;
    packagesNote: string;
    startingFrom: string;
    choosePackage: string;
    viewAllPackages: string;
    testimonialsKicker: string;
    testimonialsTitle: string;
    testimonialsDemoNotice: string;
    finalCtaTitle: string;
    finalCtaSub: string;
    finalCtaBtn: string;
    stats: {
      kicker: string;
      title: string;
      subtitle: string;
      items: { label: string; sublabel: string }[];
    };
    masonry: {
      kicker: string;
      title: string;
      subtitle: string;
      filterAll: string;
      filterWeddings: string;
      filterDecor: string;
      filterSoirees: string;
      filterCorporate: string;
      captionNote: string;
      viewAllBtn: string;
    };
    venues: {
      kicker: string;
      title: string;
      subtitle: string;
      capacityLabel: string;
      bookVenueBtn: string;
      prevLabel: string;
      nextLabel: string;
    };
    beforeAfter: {
      kicker: string;
      title: string;
      subtitle: string;
      beforeLabel: string;
      afterLabel: string;
      presetBefore: string;
      presetSplit: string;
      presetAfter: string;
      dragHint: string;
      scopeLabel: string;
      bookTransformBtn: string;
      sliderAriaLabel: string;
    };
    timeline: {
      kicker: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      phases: Array<{
        step: string;
        timeframe: string;
        title: string;
        summary: string;
        deliverables: string[];
      }>;
    };
  };
  servicesPage: {
    title: string;
    subtitle: string;
    optionsLabel: string;
    planningLabel: string;
    decorLabel: string;
    indicativePrice: string;
    quoteOnRequest: string;
    bookThisService: string;
    requestCustomQuote: string;
  };
  packagesPage: {
    title: string;
    subtitle: string;
    disclaimer: string;
    recommended: string;
    selectPackage: string;
    customTitle: string;
    customDesc: string;
    customBtn: string;
    comparisonTitle: string;
    colFeature: string;
  };
  galleryPage: {
    title: string;
    subtitle: string;
    filterAll: string;
    organizeSimilar: string;
    close: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyBody: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
    valuesTitle: string;
    values: { title: string; desc: string }[];
    teamTitle: string;
    teamDemoBadge: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    formTitle: string;
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    send: string;
    sentTitle: string;
    sentDesc: string;
    infoTitle: string;
    whatsappCta: string;
    mapTitle: string;
    mapDesc: string;
    placeholderNotice: string;
  };
  booking: {
    title: string;
    subtitle: string;
    steps: string[];
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    step5Title: string;
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    eventType: string;
    eventTitle: string;
    eventDate: string;
    eventTime: string;
    location: string;
    city: string;
    guestCount: string;
    selectPkgPrompt: string;
    customPackageLabel: string;
    customPackageDesc: string;
    budgetMad: string;
    decorPrefs: string;
    cateringReqs: string;
    photoReqs: string;
    additionalServicesLabel: string;
    additionalServicesList: string[];
    comments: string;
    summaryTitle: string;
    validationNotice: string;
    privacyConsent: string;
    prev: string;
    next: string;
    submit: string;
    submitting: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    referenceLabel: string;
    statusLabel: string;
    demoSaveNotice: string;
    viewInPortal: string;
    newRequest: string;
  };
  client: {
    title: string;
    subtitle: string;
    loginTab: string;
    registerTab: string;
    resetTab: string;
    quickDemoTitle: string;
    quickDemoClient: string;
    quickDemoAdmin: string;
    email: string;
    fullName: string;
    phone: string;
    whatsapp: string;
    city: string;
    passwordDemo: string;
    signInBtn: string;
    registerBtn: string;
    resetBtn: string;
    resetSuccess: string;
    profileTitle: string;
    saveProfile: string;
    logout: string;
    reservationsTitle: string;
    noReservations: string;
    newBookingBtn: string;
    requestModBtn: string;
    cancelBtn: string;
    cancelConfirm: string;
    modPrompt: string;
    sendModBtn: string;
    goToAdmin: string;
  };
  admin: {
    title: string;
    accessDeniedTitle: string;
    accessDeniedDesc: string;
    switchDemoAdmin: string;
    backHome: string;
    navOverview: string;
    navBookings: string;
    navCustomers: string;
    navServices: string;
    navPackages: string;
    navGallery: string;
    navMessages: string;
    navReports: string;
    navSettings: string;
    navFirebase: string;
    kpiTotal: string;
    kpiPending: string;
    kpiConfirmed: string;
    kpiCompleted: string;
    kpiCancelled: string;
    kpiRevenue: string;
    exportCsv: string;
  };
  statuses: Record<string, string>;
  footer: {
    tagline: string;
    quickLinks: string;
    servicesLabel: string;
    contactLabel: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    brand: {
      sloganEn: 'WE CREATE. YOU CELEBRATE.',
      sloganFr: 'Nous créons vos moments, vous profitez de chaque instant.',
      location: 'Casablanca, Maroc',
    },
    demoBanner: {
      label: 'Mode Démonstration Local',
      detail:
        'Firebase n’est pas encore connecté : vos réservations et modifications sont enregistrées localement dans votre navigateur pour test.',
      guideBtn: 'Guide Firebase',
      resetBtn: 'Réinitialiser démo',
    },
    nav: {
      home: 'Accueil',
      services: 'Nos services',
      packages: 'Nos offres',
      gallery: 'Galerie',
      about: 'À propos',
      contact: 'Contact',
      clientArea: 'Espace client',
      adminArea: 'Admin',
      bookNow: 'Réserver maintenant',
    },
    hero: {
      kicker: 'Casablanca · Maroc · Événements Privés & Corporate',
      headline: 'TRANSFORMEZ VOS ÉVÉNEMENTS EN EXPÉRIENCES INOUBLIABLES.',
      subtext:
        'EVENT PRO vous accompagne dans la création, l’organisation et la réalisation de vos événements privés et professionnels à Casablanca et partout au Maroc.',
      primaryCta: 'Réserver mon événement',
      secondaryCta: 'Découvrir nos services',
      trust1: 'Scénographie & Décoration sur mesure',
      trust2: 'Coordination complète du jour J',
      trust3: 'Réponse & devis sous 24h ouvrées',
    },
    home: {
      aboutKicker: 'Maison d’organisation événementielle',
      aboutTitle: 'L’excellence dans chaque détail.',
      aboutDesc:
        'EVENT PRO est votre partenaire de confiance pour organiser des événements exceptionnels. Nous mettons notre créativité, notre savoir-faire et notre sens du détail au service de vos plus beaux moments.',
      aboutPoints: [
        {
          title: 'Organisation professionnelle',
          desc: 'Méthodologie rigoureuse, rétroplanning structuré et pilotage budgétaire transparent.',
        },
        {
          title: 'Planification personnalisée',
          desc: 'Un interlocuteur dédié qui adapte chaque proposition à votre vision et à vos invités.',
        },
        {
          title: 'Concepts créatifs',
          desc: 'Identité visuelle, art floral architectural et mise en lumière élégante.',
        },
        {
          title: 'Coordination complète',
          desc: 'Supervision discrète de tous les prestataires avant, pendant et après votre réception.',
        },
      ],
      servicesKicker: 'Expertises & Univers',
      servicesTitle: 'Nos Services d’Exception',
      servicesSubtitle:
        'Des célébrations familiales les plus intimes aux sommets corporate d’envergure à Casablanca.',
      discoverMore: 'Découvrir',
      bookService: 'Réserver',
      whyKicker: 'Nos Engagements',
      whyTitle: 'Pourquoi choisir EVENT PRO ?',
      whyItems: [
        {
          number: '01.',
          title: 'Organisation professionnelle',
          desc: 'Des processus éprouvés garantissant ponctualité, sérénité et maîtrise technique.',
        },
        {
          number: '02.',
          title: 'Accompagnement personnalisé',
          desc: 'Écoute attentive de vos attentes et ajustement continu jusqu’au jour de l’événement.',
        },
        {
          number: '03.',
          title: 'Créativité et décoration élégante',
          desc: 'Des décors intemporels inspirés par le luxe contemporain et le savoir-faire marocain.',
        },
        {
          number: '04.',
          title: 'Gestion complète de votre événement',
          desc: 'Un seul partenaire de confiance pour le lieu, le traiteur, la technique et l’accueil.',
        },
      ],
      howKicker: 'Processus de Réservation',
      howTitle: 'Comment ça marche ?',
      howSteps: [
        {
          step: '01',
          title: 'Choisissez votre événement',
          desc: 'Mariage, fiançailles, séminaire, soirée privée ou lancement de produit.',
        },
        {
          step: '02',
          title: 'Sélectionnez votre formule',
          desc: 'Basic, Premium, Luxury ou un accompagnement entièrement sur mesure.',
        },
        {
          step: '03',
          title: 'Envoyez votre demande',
          desc: 'Complétez le formulaire en 5 étapes et recevez votre numéro de référence.',
        },
        {
          step: '04',
          title: 'Validation par notre équipe',
          desc: 'Nous vous contactons pour affiner les détails et confirmer votre réservation.',
        },
      ],
      packagesKicker: 'Formules & Tarifs Indicatifs',
      packagesTitle: 'Nos Offres Signature',
      packagesNote:
        'Tarifs indicatifs « à partir de » — chaque événement fait l’objet d’un devis personnalisé après validation.',
      startingFrom: 'À partir de',
      choosePackage: 'Choisir cette formule',
      viewAllPackages: 'Comparer toutes les formules',
      testimonialsKicker: 'Retours d’Expérience',
      testimonialsTitle: 'Ils nous ont confié leurs moments',
      testimonialsDemoNotice:
        'Contenu de démonstration affiché à titre illustratif en attendant la collecte des avis clients vérifiés.',
      finalCtaTitle: 'Prêt à organiser un événement exceptionnel ?',
      finalCtaSub:
        'Partagez-nous votre date, votre lieu souhaité à Casablanca ou ailleurs au Maroc et vos envies.',
      finalCtaBtn: 'Parlons de votre projet',
      stats: {
        kicker: 'Chiffres Clés · Casablanca & Maroc',
        title: 'La mesure de notre exigence.',
        subtitle:
          'Des indicateurs de confiance illustrant notre accompagnement auprès des particuliers et entreprises.',
        items: [
          {
            label: 'Événements organisés',
            sublabel: 'Mariages, galas VIP, sommets et célébrations privées sur mesure.',
          },
          {
            label: 'Clients satisfaits',
            sublabel: 'Taux de recommandation et accompagnement personnalisé de bout en bout.',
          },
          {
            label: 'Prestataires partenaires',
            sublabel: 'Lieux d’exception, traiteurs, fleuristes et régies sélectionnés au Maroc.',
          },
          {
            label: 'Réservations traitées',
            sublabel: 'Demandes étudiées et coordonnées avec rigueur par nos chefs de projet.',
          },
        ],
      },
      masonry: {
        kicker: 'Portfolio & Scénographie',
        title: 'Galerie Masonry de nos Réalisations',
        subtitle:
          'Mariages palatiaux, décorations florales, soirées confidentielles et rendez-vous corporate à Casablanca.',
        filterAll: 'Toutes',
        filterWeddings: 'Mariages',
        filterDecor: 'Décorations',
        filterSoirees: 'Soirées',
        filterCorporate: 'Événements professionnels',
        captionNote: 'Cliquez sur chaque photographie pour explorer les détails en plein écran.',
        viewAllBtn: 'Explorer toute la galerie',
      },
      venues: {
        kicker: 'Lieux & Salles de Réception',
        title: 'Salles d’Exception à Casablanca & au Maroc',
        subtitle:
          'Une sélection de cadres architecturaux partenaires adaptés aux mariages, galas VIP, réceptions privées et sommets corporate.',
        capacityLabel: 'Capacité',
        bookVenueBtn: 'Demander ce cadre',
        prevLabel: 'Salle précédente',
        nextLabel: 'Salle suivante',
      },
      beforeAfter: {
        kicker: 'Scénographie Avant & Après',
        title: 'L’Art de Transformer Chaque Espace',
        subtitle:
          'Faites glisser le curseur interactif pour comparer une salle brute avant notre intervention et sa métamorphose scénographique complète.',
        beforeLabel: 'Avant',
        afterLabel: 'Après',
        presetBefore: '100% Avant',
        presetSplit: 'Comparaison 50/50',
        presetAfter: '100% Après',
        dragHint: 'Glissez le curseur ou cliquez sur l’image pour révéler',
        scopeLabel: 'Interventions réalisées',
        bookTransformBtn: 'Transformer mon lieu',
        sliderAriaLabel: 'Curseur de comparaison avant et après décoration',
      },
      timeline: {
        kicker: 'Feuille de Route',
        title: 'De la Réservation au Jour J',
        subtitle:
          'Chaque célébration suit un parcours méthodique orchestré étape par étape par votre directeur de production dédié.',
        ctaLabel: 'Démarrer votre projet',
        phases: [
          {
            step: '01',
            timeframe: 'J-90 à J-60',
            title: 'Réservation & Premier Cadrage',
            summary:
              'Confirmation de la date, définition de vos attentes et attribution immédiate d’un chef de projet dédié.',
            deliverables: ['Entretien de découverte personnalisé', 'Pré-estimation budgétaire transparente'],
          },
          {
            step: '02',
            timeframe: 'J-60',
            title: 'Sélection du Lieu & Audit Technique',
            summary:
              'Visites privées des salles partenaires à Casablanca et relevés complets des accès, volumes et contraintes électriques.',
            deliverables: ['Shortlist de lieux adaptés', 'Plan d’implantation des espaces'],
          },
          {
            step: '03',
            timeframe: 'J-45',
            title: 'Scénographie & Direction Artistique',
            summary:
              'Conception du thème visuel, sélection des compositions florales, mobilier d’apparat, arts de la table et éclairages.',
            deliverables: ['Moodboard & maquette couleur', 'Validation des matériaux et fleurs'],
          },
          {
            step: '04',
            timeframe: 'J-30 à J-15',
            title: 'Coordination des Prestataires',
            summary:
              'Pilotage unifié du traiteur, des équipes son & lumière, des animations artistiques et du protocole d’accueil.',
            deliverables: ['Rétroplanning minute par minute', 'Dégustation et tests techniques'],
          },
          {
            step: '05',
            timeframe: 'J-2 à J-1',
            title: 'Montage & Répétition Générale',
            summary:
              'Installation sur place des décors monumentaux, calibrage acoustique, réglages lumière et vérification complète des tables.',
            deliverables: ['Contrôle qualité scénographique', 'Briefing final des équipes terrain'],
          },
          {
            step: '06',
            timeframe: 'Jour J',
            title: 'Le Grand Jour : Orchestration Totale',
            summary:
              'Accueil protocolaire des invités, gestion discrète des temps forts en coulisses et sérénité absolue jusqu’au dernier instant.',
            deliverables: ['Supervision continue sur site', 'Vous profitez pleinement de chaque instant'],
          },
        ],
      },
    },
    servicesPage: {
      title: 'Nos Services Événementiels',
      subtitle:
        'Une maîtrise complète de l’art de recevoir à Casablanca, pour vos réceptions privées comme pour vos grands rendez-vous professionnels.',
      optionsLabel: 'Prestations incluses & options',
      planningLabel: 'Accompagnement & Planification',
      decorLabel: 'Possibilités de Décoration',
      indicativePrice: 'À partir de',
      quoteOnRequest: 'Devis sur mesure',
      bookThisService: 'Réserver ce service',
      requestCustomQuote: 'Demander un devis',
    },
    packagesPage: {
      title: 'Nos Offres & Tarifs',
      subtitle:
        'Trois niveaux d’accompagnement clairs et modulables. Les tarifs affichés sont indicatifs (« à partir de ») et ajustés selon le nombre d’invités et vos choix artistiques.',
      disclaimer:
        'Note importante : Ces montants constituent une base indicative de départ et ne valent pas devis ferme. Une demande de réservation reste en attente jusqu’à confirmation par notre équipe.',
      recommended: 'La plus demandée',
      selectPackage: 'Sélectionner cette formule',
      customTitle: 'Besoin d’une architecture 100 % sur mesure ?',
      customDesc:
        'Pour les déploiements multi-jours, grands congrès ou mariages palatiaux, nous élaborons un cahier des charges et un budget détaillé ligne par ligne.',
      customBtn: 'Demander un devis personnalisé',
      comparisonTitle: 'Comparatif détaillé des prestations',
      colFeature: 'Prestation / Niveau de service',
    },
    galleryPage: {
      title: 'Galerie & Réalisations',
      subtitle:
        'Explorez nos univers scénographiques à travers mariages, réceptions privées, conférences et galas d’exception.',
      filterAll: 'Toutes les catégories',
      organizeSimilar: 'Organiser un événement similaire',
      close: 'Fermer',
    },
    aboutPage: {
      title: 'À Propos d’EVENT PRO',
      subtitle:
        'Nous créons vos moments, vous profitez de chaque instant. Agence d’organisation et de scénographie événementielle basée à Casablanca.',
      storyTitle: 'Notre Histoire',
      storyBody:
        'Née à Casablanca de la rencontre entre passionnés de scénographie, de gastronomie et de direction de production, EVENT PRO accompagne particuliers, familles et entreprises dans la création d’événements marquants partout au Maroc.',
      missionTitle: 'Notre Mission',
      missionBody:
        'Concevoir des événements mémorables en alliant créativité artistique, rigueur opérationnelle et accompagnement humain personnalisé.',
      visionTitle: 'Notre Vision',
      visionBody:
        'Devenir la référence de confiance en organisation événementielle de prestige à Casablanca et dans l’ensemble du Royaume.',
      valuesTitle: 'Nos Valeurs Fondamentales',
      values: [
        { title: 'Excellence', desc: 'Exigence absolue sur la qualité de chaque prestataire et finition.' },
        { title: 'Créativité', desc: 'Des concepts visuels singuliers qui refusent le déjà-vu.' },
        { title: 'Professionnalisme', desc: 'Respect strict des délais, des budgets et des protocoles.' },
        { title: 'Confiance', desc: 'Transparence totale à chaque étape de la préparation.' },
        { title: 'Souci du détail', desc: 'Chaque lumière, fleur et minute du programme compte.' },
        { title: 'Satisfaction client', desc: 'Votre sérénité et celle de vos invités restent notre priorité.' },
      ],
      teamTitle: 'L’Équipe de Direction',
      teamDemoBadge: 'Profils de démonstration éditables',
    },
    contactPage: {
      title: 'Contactez EVENT PRO',
      subtitle:
        'Rencontrons-nous à Casablanca ou échangeons à distance pour donner forme à votre prochain événement.',
      formTitle: 'Envoyer un message',
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Téléphone',
      subject: 'Objet de votre demande',
      message: 'Votre message',
      send: 'Envoyer le message',
      sentTitle: 'Message transmis à notre équipe',
      sentDesc:
        'Votre demande a été enregistrée dans le tableau de bord administrateur (Mode Démo local).',
      infoTitle: 'Coordonnées & Bureau',
      whatsappCta: 'Contacter sur WhatsApp',
      mapTitle: 'Localisation — Casablanca, Maroc',
      mapDesc: 'Espace d’intégration Google Maps (coordonnées d’exemple configurables depuis le panneau Admin).',
      placeholderNotice:
        'Coordonnées de démonstration configurables par l’administrateur.',
    },
    booking: {
      title: 'Réservation & Demande de Devis en Ligne',
      subtitle:
        'Complétez votre dossier en 5 étapes. Votre demande est enregistrée avec le statut « En attente » jusqu’à validation par l’équipe EVENT PRO.',
      steps: ['Client', 'Événement', 'Formule', 'Budget & Besoins', 'Confirmation'],
      step1Title: 'Informations Client',
      step2Title: 'Détails de l’Événement',
      step3Title: 'Choix de la Formule',
      step4Title: 'Budget & Exigences Spécifiques',
      step5Title: 'Récapitulatif & Soumission',
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Numéro de téléphone',
      whatsapp: 'Numéro WhatsApp',
      eventType: 'Type d’événement',
      eventTitle: 'Intitulé / Nom de l’événement',
      eventDate: 'Date souhaitée',
      eventTime: 'Heure souhaitée',
      location: 'Lieu ou type de lieu souhaité',
      city: 'Ville',
      guestCount: 'Nombre estimé d’invités',
      selectPkgPrompt: 'Sélectionnez la formule correspondant à votre projet :',
      customPackageLabel: 'Formule Sur Mesure',
      customPackageDesc: 'Accompagnement personnalisé selon votre cahier des charges spécifique.',
      budgetMad: 'Budget global estimé (MAD)',
      decorPrefs: 'Préférences de décoration & ambiance',
      cateringReqs: 'Besoins en restauration / traiteur',
      photoReqs: 'Photographie & Vidéo',
      additionalServicesLabel: 'Services complémentaires souhaités',
      additionalServicesList: [
        'Animation musicale / DJ / Orchestre',
        'Mise en lumière architecturale',
        'Sonorisation & Écrans LED',
        'Service voiturier & Sécurité VIP',
        'Hôtesses d’accueil bilingues',
        'Faire-part & Signalétique imprimée',
      ],
      comments: 'Commentaires ou précisions complémentaires',
      summaryTitle: 'Vérifiez vos informations avant envoi',
      validationNotice:
        'Important : L’envoi de ce formulaire crée une demande de réservation au statut « En attente ». Aucun paiement en ligne n’est prélevé et la date n’est bloquée qu’après validation de notre équipe.',
      privacyConsent:
        'J’accepte que mes informations soient traitées par EVENT PRO pour l’étude et le suivi de ma demande de réservation.',
      prev: 'Étape précédente',
      next: 'Continuer',
      submit: 'Envoyer ma demande de réservation',
      submitting: 'Enregistrement en cours...',
      confirmedTitle: 'Demande de réservation enregistrée',
      confirmedSubtitle:
        'Merci pour votre confiance. Votre dossier a bien été transmis à l’équipe EVENT PRO et porte le statut « En attente » de validation.',
      referenceLabel: 'Référence de réservation',
      statusLabel: 'Statut actuel',
      demoSaveNotice:
        'Mode Démonstration : cette réservation est conservée localement dans votre navigateur (localStorage) pour tester l’Espace Client et le Tableau de Bord Administrateur.',
      viewInPortal: 'Suivre dans mon Espace Client',
      newRequest: 'Nouvelle demande',
    },
    client: {
      title: 'Espace Client EVENT PRO',
      subtitle: 'Suivez vos demandes de réservation, consultez leurs détails et communiquez avec votre coordinateur.',
      loginTab: 'Connexion',
      registerTab: 'Créer un compte',
      resetTab: 'Mot de passe oublié',
      quickDemoTitle: 'Accès rapide Mode Démonstration',
      quickDemoClient: 'Accéder en tant que Client Démo',
      quickDemoAdmin: 'Accéder en tant qu’Administrateur Démo',
      email: 'Adresse e-mail',
      fullName: 'Nom complet',
      phone: 'Téléphone',
      whatsapp: 'WhatsApp',
      city: 'Ville',
      passwordDemo: 'Mot de passe (session démo locale)',
      signInBtn: 'Se connecter',
      registerBtn: 'Créer mon compte client',
      resetBtn: 'Envoyer les instructions (Démo)',
      resetSuccess:
        'En environnement Firebase connecté, un e-mail de réinitialisation est envoyé à cette adresse. En Mode Démo, utilisez l’accès rapide ci-dessous.',
      profileTitle: 'Mon Profil',
      saveProfile: 'Mettre à jour le profil',
      logout: 'Déconnexion',
      reservationsTitle: 'Mes Demandes & Réservations',
      noReservations: 'Aucune réservation enregistrée pour ce compte.',
      newBookingBtn: 'Nouvelle réservation',
      requestModBtn: 'Demander une modification',
      cancelBtn: 'Annuler la demande',
      cancelConfirm: 'Confirmer l’annulation de cette demande de réservation ?',
      modPrompt: 'Précisez la modification souhaitée (date, nombre d’invités, formule...) :',
      sendModBtn: 'Enregistrer la demande de modification',
      goToAdmin: 'Ouvrir le Tableau de Bord Admin',
    },
    admin: {
      title: 'Administration EVENT PRO',
      accessDeniedTitle: 'Accès réservé aux administrateurs',
      accessDeniedDesc:
        'Cette section est protégée par contrôle d’accès basé sur les rôles (RBAC). Connectez-vous avec un rôle administrateur pour gérer les réservations, services, offres et contenus.',
      switchDemoAdmin: 'Activer la session Administrateur Démo',
      backHome: 'Retour à l’accueil',
      navOverview: 'Vue d’ensemble',
      navBookings: 'Réservations',
      navCustomers: 'Clients',
      navServices: 'Services',
      navPackages: 'Formules & Prix',
      navGallery: 'Galerie',
      navMessages: 'Messages',
      navReports: 'Rapports & CSV',
      navSettings: 'Paramètres',
      navFirebase: 'Connexion Firebase',
      kpiTotal: 'Total Réservations',
      kpiPending: 'En attente',
      kpiConfirmed: 'Confirmées',
      kpiCompleted: 'Terminées',
      kpiCancelled: 'Annulées',
      kpiRevenue: 'Revenu Estimé (MAD)',
      exportCsv: 'Exporter en CSV',
    },
    statuses: {
      'En attente': 'En attente',
      'Confirmée': 'Confirmée',
      'En cours de préparation': 'En cours de préparation',
      'Terminée': 'Terminée',
      'Annulée': 'Annulée',
    },
    footer: {
      tagline: 'Nous créons vos moments, vous profitez de chaque instant. Casablanca, Maroc.',
      quickLinks: 'Navigation',
      servicesLabel: 'Services Phares',
      contactLabel: 'Casablanca & Contact',
      rights: 'EVENT PRO. Tous droits réservés.',
    },
  },
  en: {
    brand: {
      sloganEn: 'WE CREATE. YOU CELEBRATE.',
      sloganFr: 'We create your moments, you enjoy every second.',
      location: 'Casablanca, Morocco',
    },
    demoBanner: {
      label: 'Local Demo Mode',
      detail:
        'Firebase is not yet connected: bookings and updates are stored locally in your browser for demonstration.',
      guideBtn: 'Firebase Guide',
      resetBtn: 'Reset Demo',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      packages: 'Packages',
      gallery: 'Gallery',
      about: 'About',
      contact: 'Contact',
      clientArea: 'Client Portal',
      adminArea: 'Admin',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: 'Casablanca · Morocco · Private & Corporate Events',
      headline: 'TRANSFORM YOUR EVENTS INTO UNFORGETTABLE EXPERIENCES.',
      subtext:
        'EVENT PRO partners with you to design, plan, and execute private celebrations and corporate events in Casablanca and across Morocco.',
      primaryCta: 'Book My Event',
      secondaryCta: 'Explore Services',
      trust1: 'Bespoke Scenography & Floral Design',
      trust2: 'Complete Day-Of Coordination',
      trust3: 'Tailored Proposal Within 24h',
    },
    home: {
      aboutKicker: 'Luxury Event House',
      aboutTitle: 'Excellence in Every Detail.',
      aboutDesc:
        'EVENT PRO is your trusted partner for creating exceptional events. We bring creativity, operational mastery, and refined attention to detail to your most meaningful milestones.',
      aboutPoints: [
        {
          title: 'Professional Organization',
          desc: 'Structured timelines, curated vendor rosters, and transparent budget oversight.',
        },
        {
          title: 'Personalized Planning',
          desc: 'A dedicated producer tailoring every element to your vision and guest profile.',
        },
        {
          title: 'Creative Concepts',
          desc: 'Custom visual direction, architectural florals, and warm ambient lighting.',
        },
        {
          title: 'Complete Coordination',
          desc: 'Discreet end-to-end management before, during, and after your reception.',
        },
      ],
      servicesKicker: 'Expertise & Worlds',
      servicesTitle: 'Our Signature Services',
      servicesSubtitle:
        'From intimate family milestones to high-profile corporate summits in Casablanca.',
      discoverMore: 'Learn More',
      bookService: 'Book',
      whyKicker: 'Our Commitment',
      whyTitle: 'Why Choose EVENT PRO?',
      whyItems: [
        {
          number: '01.',
          title: 'Professional organization',
          desc: 'Proven production workflows guaranteeing punctuality and technical peace of mind.',
        },
        {
          number: '02.',
          title: 'Personalized support',
          desc: 'Attentive listening and continuous guidance through every planning milestone.',
        },
        {
          number: '03.',
          title: 'Creativity & refined decor',
          desc: 'Timeless visual settings inspired by contemporary luxury and Moroccan artistry.',
        },
        {
          number: '04.',
          title: 'Complete event management',
          desc: 'One trusted partner coordinating venue, catering, production, and hospitality.',
        },
      ],
      howKicker: 'Booking Workflow',
      howTitle: 'How It Works',
      howSteps: [
        {
          step: '01',
          title: 'Choose your event',
          desc: 'Wedding, engagement, seminar, private party, or brand launch.',
        },
        {
          step: '02',
          title: 'Select your package',
          desc: 'Basic, Premium, Luxury, or a fully bespoke production plan.',
        },
        {
          step: '03',
          title: 'Submit your request',
          desc: 'Complete the 5-step booking flow and receive your unique reference.',
        },
        {
          step: '04',
          title: 'Team confirmation',
          desc: 'Our producers reach out to refine details and confirm your reservation.',
        },
      ],
      packagesKicker: 'Packages & Starting Rates',
      packagesTitle: 'Curated Packages',
      packagesNote:
        'Indicative starting prices only — every event receives a customized quote upon review.',
      startingFrom: 'Starting from',
      choosePackage: 'Choose Package',
      viewAllPackages: 'Compare All Packages',
      testimonialsKicker: 'Client Perspectives',
      testimonialsTitle: 'Memorable Moments Shared',
      testimonialsDemoNotice:
        'Demonstration testimonials shown for layout preview until verified client reviews are collected.',
      finalCtaTitle: 'Ready to host an extraordinary event?',
      finalCtaSub:
        'Share your preferred date, Casablanca or Morocco location, and vision with our team.',
      finalCtaBtn: 'Discuss Your Project',
      stats: {
        kicker: 'Key Figures · Casablanca & Morocco',
        title: 'Measured by Excellence.',
        subtitle:
          'Indicative benchmarks reflecting our commitment to private hosts and corporate organizations.',
        items: [
          {
            label: 'Events Organized',
            sublabel: 'Tailored weddings, VIP galas, executive summits, and private soirées.',
          },
          {
            label: 'Satisfied Clients',
            sublabel: 'Client satisfaction across bespoke private and corporate productions.',
          },
          {
            label: 'Partner Vendors',
            sublabel: 'Curated venues, caterers, floral artists, and AV teams across Morocco.',
          },
          {
            label: 'Reservations Handled',
            sublabel: 'Requests reviewed and coordinated end-to-end by dedicated producers.',
          },
        ],
      },
      masonry: {
        kicker: 'Portfolio & Scenography',
        title: 'Curated Masonry Showcase',
        subtitle:
          'Palace weddings, floral table styling, private soirées, and executive productions in Casablanca.',
        filterAll: 'All',
        filterWeddings: 'Weddings',
        filterDecor: 'Decorations',
        filterSoirees: 'Soirées',
        filterCorporate: 'Corporate Events',
        captionNote: 'Select any photograph to view full-screen details.',
        viewAllBtn: 'View Full Gallery',
      },
      venues: {
        kicker: 'Reception Venues & Estates',
        title: 'Signature Venues in Casablanca & Morocco',
        subtitle:
          'Curated partner reception halls, palaces, terraces, and executive auditoriums tailored to your guest scale.',
        capacityLabel: 'Capacity',
        bookVenueBtn: 'Inquire About Venue',
        prevLabel: 'Previous venue',
        nextLabel: 'Next venue',
      },
      beforeAfter: {
        kicker: 'Before & After Scenography',
        title: 'See Every Space Transformed',
        subtitle:
          'Drag the interactive handle to compare an undecorated reception space with our complete lighting, floral, and tableware staging.',
        beforeLabel: 'Before',
        afterLabel: 'After',
        presetBefore: '100% Before',
        presetSplit: '50 / 50 Split',
        presetAfter: '100% After',
        dragHint: 'Drag slider or click image to reveal',
        scopeLabel: 'Staging Transformations',
        bookTransformBtn: 'Transform My Venue',
        sliderAriaLabel: 'Before and after decoration comparison slider',
      },
      timeline: {
        kicker: 'Production Roadmap',
        title: 'From Booking to Event Day',
        subtitle:
          'Every celebration follows a disciplined production timeline guided step by step by your dedicated EVENT PRO producer.',
        ctaLabel: 'Begin Your Timeline',
        phases: [
          {
            step: '01',
            timeframe: 'T-90 to T-60',
            title: 'Booking & Discovery Brief',
            summary:
              'Date lock, celebration vision briefing, and assignment of your dedicated senior producer in Casablanca.',
            deliverables: ['Private discovery consultation', 'Structured budget roadmap'],
          },
          {
            step: '02',
            timeframe: 'T-60',
            title: 'Venue Scouting & Site Survey',
            summary:
              'Guided tours of partner estates and technical inspection of guest flow, rigging height, and acoustics.',
            deliverables: ['Curated venue shortlist', 'Spatial floorplan layout'],
          },
          {
            step: '03',
            timeframe: 'T-45',
            title: 'Scenography & Floral Direction',
            summary:
              'Custom moodboards, floral architecture, luxury table styling, bespoke linens, and warm lighting design.',
            deliverables: ['Visual palette & table mockups', 'Floral and furniture sign-off'],
          },
          {
            step: '04',
            timeframe: 'T-30 to T-15',
            title: 'Vendor & Logistics Orchestration',
            summary:
              'Single-point coordination across gourmet catering, AV engineering, entertainment, and VIP guest protocol.',
            deliverables: ['Minute-by-minute run sheet', 'Menu tasting & technical checks'],
          },
          {
            step: '05',
            timeframe: 'T-2 to T-1',
            title: 'On-Site Installation & Rehearsal',
            summary:
              'Full architectural build, floral rigging, soundcheck, lighting focus, and meticulous white-glove table inspection.',
            deliverables: ['Full scenography walkthrough', 'On-site crew final briefing'],
          },
          {
            step: '06',
            timeframe: 'Event Day',
            title: 'Showtime & Seamless Execution',
            summary:
              'Gracious guest arrival, backstage cue calling, and discreet supervision so you enjoy every moment effortlessly.',
            deliverables: ['Continuous on-site direction', 'Zero stress from welcome to finale'],
          },
        ],
      },
    },
    servicesPage: {
      title: 'Our Event Services',
      subtitle:
        'Complete hospitality and event production expertise in Casablanca for private celebrations and corporate gatherings.',
      optionsLabel: 'Included Services & Options',
      planningLabel: 'Planning Support',
      decorLabel: 'Decoration Possibilities',
      indicativePrice: 'Starting from',
      quoteOnRequest: 'Custom Quote',
      bookThisService: 'Book This Service',
      requestCustomQuote: 'Request Quote',
    },
    packagesPage: {
      title: 'Packages & Pricing',
      subtitle:
        'Three clear, adaptable service tiers. Displayed rates are indicative starting prices adjusted to your guest count and design scope.',
      disclaimer:
        'Important notice: These prices are indicative starting points, not fixed quotations. A booking request remains pending until confirmed by our team.',
      recommended: 'Most Popular',
      selectPackage: 'Select This Package',
      customTitle: 'Need a 100% bespoke event architecture?',
      customDesc:
        'For multi-day celebrations, major conferences, or palace weddings, we prepare a custom brief and itemized budget.',
      customBtn: 'Request Custom Quotation',
      comparisonTitle: 'Detailed Package Comparison',
      colFeature: 'Service / Deliverable',
    },
    galleryPage: {
      title: 'Portfolio & Gallery',
      subtitle:
        'Explore our visual productions across weddings, private soirées, corporate summits, and VIP galas.',
      filterAll: 'All Categories',
      organizeSimilar: 'Plan a Similar Event',
      close: 'Close',
    },
    aboutPage: {
      title: 'About EVENT PRO',
      subtitle:
        'We Create. You Celebrate. Luxury event planning and production house based in Casablanca, Morocco.',
      storyTitle: 'Our Story',
      storyBody:
        'Founded in Casablanca by specialists in scenography, hospitality, and executive production, EVENT PRO guides individuals, families, and enterprises in crafting unforgettable events across Morocco.',
      missionTitle: 'Our Mission',
      missionBody:
        'Create memorable events through artistic creativity, operational rigor, and personalized client support.',
      visionTitle: 'Our Vision',
      visionBody:
        'Become the most trusted luxury event management brand in Casablanca and throughout Morocco.',
      valuesTitle: 'Our Core Values',
      values: [
        { title: 'Excellence', desc: 'Uncompromising standards across every vendor and finish.' },
        { title: 'Creativity', desc: 'Original concepts crafted around your unique story.' },
        { title: 'Professionalism', desc: 'Strict adherence to timelines, budgets, and protocol.' },
        { title: 'Trust', desc: 'Transparent communication from first brief to final bow.' },
        { title: 'Attention to Detail', desc: 'Every candle, floral stem, and cue matters.' },
        { title: 'Client Satisfaction', desc: 'Your peace of mind and guest delight come first.' },
      ],
      teamTitle: 'Leadership Team',
      teamDemoBadge: 'Editable demonstration profiles',
    },
    contactPage: {
      title: 'Contact EVENT PRO',
      subtitle:
        'Meet us in Casablanca or reach out online to start shaping your upcoming celebration or corporate event.',
      formTitle: 'Send a Message',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      subject: 'Subject',
      message: 'Your Message',
      send: 'Send Message',
      sentTitle: 'Message Delivered to Our Team',
      sentDesc: 'Your inquiry has been logged in the Administrator Dashboard (Local Demo Mode).',
      infoTitle: 'Office & Direct Channels',
      whatsappCta: 'Message on WhatsApp',
      mapTitle: 'Location — Casablanca, Morocco',
      mapDesc: 'Google Maps integration placeholder (editable from Administrator Settings).',
      placeholderNotice: 'Demonstration contact details editable from Admin Settings.',
    },
    booking: {
      title: 'Online Event Reservation',
      subtitle:
        'Complete your request in 5 steps. Bookings start in "Pending" status until reviewed and confirmed by EVENT PRO.',
      steps: ['Client', 'Event', 'Package', 'Budget & Needs', 'Confirm'],
      step1Title: 'Customer Information',
      step2Title: 'Event Information',
      step3Title: 'Package Selection',
      step4Title: 'Budget & Requirements',
      step5Title: 'Review & Submit',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      whatsapp: 'WhatsApp Number',
      eventType: 'Event Type',
      eventTitle: 'Event Title',
      eventDate: 'Preferred Date',
      eventTime: 'Preferred Time',
      location: 'Preferred Venue or Location',
      city: 'City',
      guestCount: 'Estimated Guest Count',
      selectPkgPrompt: 'Choose the package that best fits your event:',
      customPackageLabel: 'Custom Package',
      customPackageDesc: 'Fully tailored scope designed around your specific requirements.',
      budgetMad: 'Estimated Budget (MAD)',
      decorPrefs: 'Decoration & Aesthetic Preferences',
      cateringReqs: 'Catering Requirements',
      photoReqs: 'Photography & Videography',
      additionalServicesLabel: 'Additional Services',
      additionalServicesList: [
        'Live Band / DJ / Orchestra',
        'Architectural Lighting Design',
        'Audio & LED Stage Screens',
        'VIP Valet & Security',
        'Bilingual Hospitality Staff',
        'Custom Stationery & Signage',
      ],
      comments: 'Additional Comments',
      summaryTitle: 'Review Your Reservation Request',
      validationNotice:
        'Important: Submitting this form creates a booking request in "Pending" status. No payment is charged and dates are only confirmed after admin review.',
      privacyConsent:
        'I consent to EVENT PRO processing my information to evaluate and respond to my booking request.',
      prev: 'Previous Step',
      next: 'Continue',
      submit: 'Submit Booking Request',
      submitting: 'Submitting...',
      confirmedTitle: 'Reservation Request Received',
      confirmedSubtitle:
        'Thank you. Your request has been logged with EVENT PRO and is currently "Pending" administrator confirmation.',
      referenceLabel: 'Booking Reference',
      statusLabel: 'Current Status',
      demoSaveNotice:
        'Demo Mode: This reservation is saved locally in your browser (localStorage) so you can test the Client Portal and Admin Dashboard.',
      viewInPortal: 'View in Client Portal',
      newRequest: 'New Request',
    },
    client: {
      title: 'EVENT PRO Client Portal',
      subtitle: 'Track your booking requests, review event details, and request updates.',
      loginTab: 'Sign In',
      registerTab: 'Register',
      resetTab: 'Reset Password',
      quickDemoTitle: 'Quick Demo Access',
      quickDemoClient: 'Sign In as Demo Customer',
      quickDemoAdmin: 'Sign In as Demo Administrator',
      email: 'Email Address',
      fullName: 'Full Name',
      phone: 'Phone Number',
      whatsapp: 'WhatsApp',
      city: 'City',
      passwordDemo: 'Password (local demo session)',
      signInBtn: 'Sign In',
      registerBtn: 'Create Client Account',
      resetBtn: 'Send Reset Instructions (Demo)',
      resetSuccess:
        'With live Firebase Auth connected, a password reset email is dispatched. In Demo Mode, use the quick sign-in buttons below.',
      profileTitle: 'My Profile',
      saveProfile: 'Update Profile',
      logout: 'Sign Out',
      reservationsTitle: 'My Reservations',
      noReservations: 'No booking requests found for this account.',
      newBookingBtn: 'New Booking',
      requestModBtn: 'Request Modification',
      cancelBtn: 'Cancel Request',
      cancelConfirm: 'Confirm cancellation of this reservation request?',
      modPrompt: 'Describe the requested change (date, guest count, package...):',
      sendModBtn: 'Submit Modification Request',
      goToAdmin: 'Open Admin Dashboard',
    },
    admin: {
      title: 'EVENT PRO Administration',
      accessDeniedTitle: 'Administrator Access Required',
      accessDeniedDesc:
        'This area enforces role-based access control (RBAC). Sign in with an administrator account to manage bookings, services, packages, and settings.',
      switchDemoAdmin: 'Activate Demo Administrator Session',
      backHome: 'Back to Home',
      navOverview: 'Overview',
      navBookings: 'Bookings',
      navCustomers: 'Customers',
      navServices: 'Services',
      navPackages: 'Packages & Pricing',
      navGallery: 'Gallery',
      navMessages: 'Messages',
      navReports: 'Reports & CSV',
      navSettings: 'Settings',
      navFirebase: 'Firebase Setup',
      kpiTotal: 'Total Bookings',
      kpiPending: 'Pending',
      kpiConfirmed: 'Confirmed',
      kpiCompleted: 'Completed',
      kpiCancelled: 'Cancelled',
      kpiRevenue: 'Estimated Revenue (MAD)',
      exportCsv: 'Export CSV',
    },
    statuses: {
      'En attente': 'Pending',
      'Confirmée': 'Confirmed',
      'En cours de préparation': 'In Preparation',
      'Terminée': 'Completed',
      'Annulée': 'Cancelled',
    },
    footer: {
      tagline: 'We Create. You Celebrate. Luxury event planning in Casablanca, Morocco.',
      quickLinks: 'Navigation',
      servicesLabel: 'Signature Services',
      contactLabel: 'Casablanca & Contact',
      rights: 'EVENT PRO. All rights reserved.',
    },
  },
  ar: {
    brand: {
      sloganEn: 'WE CREATE. YOU CELEBRATE.',
      sloganFr: 'نحن نبدع لحظاتكم، وأنتم تستمتعون بكل تفاصيلها.',
      location: 'الدار البيضاء، المغرب',
    },
    demoBanner: {
      label: 'وضع العرض التجريبي المحلي',
      detail:
        'خدمة Firebase غير مفعلة حالياً: يتم حفظ الحجوزات والتعديلات محلياً في متصفحك لأغراض العرض والتجربة.',
      guideBtn: 'دليل Firebase',
      resetBtn: 'إعادة ضبط العرض',
    },
    nav: {
      home: 'الرئيسية',
      services: 'خدماتنا',
      packages: 'عروضنا',
      gallery: 'المعرض',
      about: 'من نحن',
      contact: 'اتصل بنا',
      clientArea: 'فضاء العميل',
      adminArea: 'الإدارة',
      bookNow: 'احجز الآن',
    },
    hero: {
      kicker: 'الدار البيضاء · المغرب · فعاليات خاصة ومهنية',
      headline: 'حوّلوا مناسباتكم إلى تجارب استثنائية لا تُنسى.',
      subtext:
        'ترافقكم EVENT PRO في إبداع وتنظيم وإدارة فعالياتكم الخاصة والمهنية في الدار البيضاء وجميع أنحاء المغرب.',
      primaryCta: 'احجز مناسبتك',
      secondaryCta: 'اكتشف خدماتنا',
      trust1: 'سينوغرافيا وتزيين مصمم خصيصاً',
      trust2: 'تنسيق كامل يوم الحفل',
      trust3: 'رد وعرض سعر خلال 24 ساعة',
    },
    home: {
      aboutKicker: 'دار تنظيم الفعاليات الفاخرة',
      aboutTitle: 'التميز في كل تفصيل.',
      aboutDesc:
        'EVENT PRO شريككم الموثوق لتنظيم فعاليات استثنائية. نضع إبداعنا وخبرتنا واهتمامنا بأدق التفاصيل في خدمة أجمل لحظاتكم.',
      aboutPoints: [
        {
          title: 'تنظيم احترافي',
          desc: 'منهجية دقيقة وجدولة زمنية واضحة مع تتبع شفاف للميزانية.',
        },
        {
          title: 'تخطيط مخصص',
          desc: 'منسق مخصص يكيف كل تفصيل حسب رؤيتكم وضيوفكم.',
        },
        {
          title: 'تصاميم إبداعية',
          desc: 'هوية بصرية متكاملة وتنسيق زهور وإضاءة معمارية راقية.',
        },
        {
          title: 'تنسيق شامل',
          desc: 'إشراف متكامل على جميع الموردين قبل وأثناء وبعد الحفل.',
        },
      ],
      servicesKicker: 'خبراتنا وعوالمنا',
      servicesTitle: 'خدماتنا المميزة',
      servicesSubtitle:
        'من الاحتفالات العائلية الراقية إلى كبرى مؤتمرات الشركات في الدار البيضاء.',
      discoverMore: 'اكتشف المزيد',
      bookService: 'احجز',
      whyKicker: 'التزاماتنا',
      whyTitle: 'لماذا تختارون EVENT PRO؟',
      whyItems: [
        {
          number: '01.',
          title: 'تنظيم احترافي متقن',
          desc: 'إجراءات مجربة تضمن الدقة في المواعيد والراحة التامة.',
        },
        {
          number: '02.',
          title: 'مواكبة شخصية مستمرة',
          desc: 'إنصات دقيق لتطلعاتكم وتنسيق متواصل حتى يوم المناسبة.',
        },
        {
          number: '03.',
          title: 'إبداع وديكور أنيق',
          desc: 'تصاميم راقية تمزج بين الفخامة المعاصرة والأصالة المغربية.',
        },
        {
          number: '04.',
          title: 'إدارة شاملة للحدث',
          desc: 'شريك واحد موثوق لإدارة الفضاء، التموين، التقنيات والاستقبال.',
        },
      ],
      howKicker: 'مراحل الحجز',
      howTitle: 'كيف تعمل المنصة؟',
      howSteps: [
        {
          step: '01',
          title: 'اختر نوع المناسبة',
          desc: 'زفاف، خطوبة، ندوة، سهرة خاصة أو إطلاق منتج.',
        },
        {
          step: '02',
          title: 'حدد الباقة المناسبة',
          desc: 'الأساسية، المميزة، الفاخرة أو باقة مصممة حسب الطلب.',
        },
        {
          step: '03',
          title: 'أرسل طلب الحجز',
          desc: 'أكمل الاستمارة في 5 خطوات واحصل على رقم مرجعي فوري.',
        },
        {
          step: '04',
          title: 'التأكيد من فريقنا',
          desc: 'يتواصل معكم فريقنا لمراجعة التفاصيل وتأكيد الحجز رسمياً.',
        },
      ],
      packagesKicker: 'الباقات والأسعار التقديرية',
      packagesTitle: 'عروضنا المختارة',
      packagesNote:
        'الأسعار المذكورة تقريبية « ابتداءً من » — يتم إعداد عرض سعر مخصص لكل مناسبة.',
      startingFrom: 'ابتداءً من',
      choosePackage: 'اختر هذه الباقة',
      viewAllPackages: 'مقارنة جميع الباقات',
      testimonialsKicker: 'شهادات وتجارب',
      testimonialsTitle: 'لحظات استثنائية بتوقيعنا',
      testimonialsDemoNotice:
        'محتوى تجريبي توضيحي إلى حين جمع آراء العملاء الموثقين.',
      finalCtaTitle: 'هل أنتم مستعدون لتنظيم مناسبة استثنائية؟',
      finalCtaSub:
        'شاركونا التاريخ والمكان المقترح في الدار البيضاء أو المغرب وتصوراتكم.',
      finalCtaBtn: 'لنتحدث عن مشروعكم',
      stats: {
        kicker: 'أرقام ومؤشرات · الدار البيضاء والمغرب',
        title: 'التميز بالأرقام.',
        subtitle:
          'مؤشرات ثقة تعكس التزامنا بالجودة في تنظيم الفعاليات الخاصة والمهنية.',
        items: [
          {
            label: 'فعاليات منظمة',
            sublabel: 'حفلات زفاف، سهرات كبار الشخصيات ومؤتمرات مصممة حسب الطلب.',
          },
          {
            label: 'عملاء راضون',
            sublabel: 'معدل رضا وتوصية مرتفع بفضل المواكبة الشخصية الشاملة.',
          },
          {
            label: 'موردون وشركاء',
            sublabel: 'نخبة من القاعات، الممونين، منسقي الزهور والفرق التقنية بالمغرب.',
          },
          {
            label: 'الحجوزات المعالجة',
            sublabel: 'طلبات مدروسة ومنسقة بدقة من طرف مديري المشاريع لدينا.',
          },
        ],
      },
      masonry: {
        kicker: 'أعمالنا وتصاميمنا',
        title: 'معرض Masonry للإبداعات',
        subtitle:
          'حفلات الزفاف، الديكورات الفاخرة، السهرات الخاصة والفعاليات المهنية في الدار البيضاء.',
        filterAll: 'الكل',
        filterWeddings: 'حفلات الزفاف',
        filterDecor: 'الديكور والتزيين',
        filterSoirees: 'السهرات',
        filterCorporate: 'الفعاليات المهنية',
        captionNote: 'اضغط على أي صورة لعرض التفاصيل بالحجم الكامل.',
        viewAllBtn: 'استكشاف المعرض الكامل',
      },
      venues: {
        kicker: 'فضاءات وقاعات الاستقبال',
        title: 'قاعات استقبال فاخرة بالدار البيضاء والمغرب',
        subtitle:
          'مجموعة مختارة من القصور والفضاءات المعمارية الملائمة لحفلات الزفاف، السهرات الخاصة والمؤتمرات الكبرى.',
        capacityLabel: 'السعة',
        bookVenueBtn: 'احجز في هذا الفضاء',
        prevLabel: 'القاعة السابقة',
        nextLabel: 'القاعة التالية',
      },
      beforeAfter: {
        kicker: 'قبل وبعد التصميم',
        title: 'فن تحويل الفضاءات من البساطة إلى الفخامة',
        subtitle:
          'حرّك المؤشر التفاعلي لمقارنة القاعة قبل التجهيز وبعد إتمام التنسيق الكامل للإضاءة والزهور والديكور.',
        beforeLabel: 'قبل',
        afterLabel: 'بعد',
        presetBefore: '100% قبل',
        presetSplit: 'مقارنة 50/50',
        presetAfter: '100% بعد',
        dragHint: 'اسحب المؤشر أو انقر على الصورة للمعاينة',
        scopeLabel: 'تفاصيل التحويل المنفذة',
        bookTransformBtn: 'صمّم تحوّل قاعتك',
        sliderAriaLabel: 'مؤشر مقارنة القاعة قبل وبعد التزيين',
      },
      timeline: {
        kicker: 'مسار التحضير',
        title: 'من الحجز إلى يوم الحفل',
        subtitle:
          'تمرّ كل مناسبة بمسار تنظيمي متكامل ومضبوط خطوة بخطوة تحت إشراف مدير مشروع مخصص لكم.',
        ctaLabel: 'ابدأ التخطيط لمناسبتك',
        phases: [
          {
            step: '01',
            timeframe: '90 إلى 60 يوماً قبل الحفل',
            title: 'الحجز وتحديد الرؤية',
            summary:
              'تثبيت الموعد، الاستماع لتطلعاتكم وتعيين مدير مشروع خاص لمواكبتكم منذ اليوم الأول.',
            deliverables: ['جلسة استشارة مخصصة', 'تقدير أولي واضح للميزانية'],
          },
          {
            step: '02',
            timeframe: '60 يوماً قبل الحفل',
            title: 'اختيار القاعة والمعاينة التقنية',
            summary:
              'زيارات ميدانية لأرقى القاعات الشريكة بالدار البيضاء ودراسة دقيقة للمساحات والإضاءة والصوتيات.',
            deliverables: ['اقتراح أفضل الفضاءات', 'مخطط هندسي لتوزيع القاعة'],
          },
          {
            step: '03',
            timeframe: '45 يوماً قبل الحفل',
            title: 'التصميم الفني والديكور',
            summary:
              'إعداد التصور الجمالي، اختيار تنسيقات الزهور الفاخرة، الأثاث، أدوات المائدة وتصميم الإضاءة.',
            deliverables: ['لوحة الألوان والتصور البصري', 'اعتماد الزهور والمفروشات'],
          },
          {
            step: '04',
            timeframe: '30 إلى 15 يوماً قبل الحفل',
            title: 'تنسيق الشركاء والممونين',
            summary:
              'إدارة موحدة لفريق الضيافة والطعام، الصوت والإنارة، الفرق الفنية وبروتوكول استقبال الضيوف.',
            deliverables: ['برنامج زمني دقيق بالدقيقة', 'تجربة التذوق والاختبارات التقنية'],
          },
          {
            step: '05',
            timeframe: '48 إلى 24 ساعة قبل الحفل',
            title: 'التركيب الميداني والبروفة النهائية',
            summary:
              'تركيب الديكورات الكبرى في القاعة، ضبط الإضاءة والصوت ومراجعة كل طاولة وتفصيل بعناية.',
            deliverables: ['فحص الجودة الشامل للديكور', 'توجيه نهائي لجميع الفرق'],
          },
          {
            step: '06',
            timeframe: 'يوم الحفل',
            title: 'اليوم الكبير: إشراف متكامل',
            summary:
              'استقبال راقٍ للضيوف وإدارة سلسة لكل فقرات الحفل في الكواليس لتستمتعوا بكل لحظة.',
            deliverables: ['إدارة ميدانية متواصلة', 'راحة بال تامة من البداية حتى الختام'],
          },
        ],
      },
    },
    servicesPage: {
      title: 'خدمات تنظيم الفعاليات',
      subtitle:
        'خبرة متكاملة في فنون الضيافة وإدارة الحفلات بالدار البيضاء للمناسبات الخاصة والمهنية.',
      optionsLabel: 'الخدمات والخيارات المتاحة',
      planningLabel: 'المواكبة والتخطيط',
      decorLabel: 'خيارات الديكور والتزيين',
      indicativePrice: 'ابتداءً من',
      quoteOnRequest: 'عرض سعر مخصص',
      bookThisService: 'احجز هذه الخدمة',
      requestCustomQuote: 'اطلب عرض سعر',
    },
    packagesPage: {
      title: 'العروض والأسعار',
      subtitle:
        'ثلاث باقات واضحة وقابلة للتخصيص. الأسعار المعروضة تقديرية وتُضبط حسب عدد الضيوف والمتطلبات الفنية.',
      disclaimer:
        'تنبيه مهم: هذه الأسعار أولية وتقديرية وليست عروضاً نهائية ثابتة. يظل طلب الحجز قيد الانتظار حتى يؤكده فريق الإدارة.',
      recommended: 'الأكثر طلباً',
      selectPackage: 'اختر هذه الباقة',
      customTitle: 'هل تحتاجون تصميماً مخصصاً بالكامل؟',
      customDesc:
        'للمؤتمرات الكبرى أو حفلات الزفاف الممتدة، نعد دفتر تحملات وميزانية مفصلة حسب طلبكم.',
      customBtn: 'طلب عرض سعر مخصص',
      comparisonTitle: 'مقارنة تفصيلية للباقات',
      colFeature: 'الخدمة / الميزة',
    },
    galleryPage: {
      title: 'معرض الأعمال',
      subtitle:
        'استكشفوا تصاميمنا في حفلات الزفاف، السهرات الخاصة، المؤتمرات وحفلات كبار الشخصيات.',
      filterAll: 'جميع الفئات',
      organizeSimilar: 'تنظيم حدث مماثل',
      close: 'إغلاق',
    },
    aboutPage: {
      title: 'عن EVENT PRO',
      subtitle:
        'نحن نبدع لحظاتكم، وأنتم تستمتعون بكل تفاصيلها. وكالة متخصصة في تنظيم الفعاليات بالدار البيضاء.',
      storyTitle: 'قصتنا',
      storyBody:
        'تأسست EVENT PRO في الدار البيضاء بشغف يجمع بين التصميم الفني والضيافة الراقية وإدارة الإنتاج، لمرافقة الأفراد والشركات في صناعة مناسبات لا تُنسى في جميع أنحاء المغرب.',
      missionTitle: 'مهمتنا',
      missionBody:
        'إبداع فعاليات لا تُنسى من خلال الابتكار والاحترافية والتخطيط الشخصي الدقيق.',
      visionTitle: 'رؤيتنا',
      visionBody:
        'أن نصبح العلامة الأكثر موثوقية في تنظيم الفعاليات الراقية في الدار البيضاء والمغرب.',
      valuesTitle: 'قيمنا الأساسية',
      values: [
        { title: 'التميز', desc: 'معايير عالية في اختيار الموردين وجودة التنفيذ.' },
        { title: 'الإبداع', desc: 'تصورات متفردة تعكس شخصيتكم وهويتكم.' },
        { title: 'الاحترافية', desc: 'التزام صارم بالمواعيد والميزانية والبروتوكول.' },
        { title: 'الثقة', desc: 'شفافية كاملة في جميع مراحل التحضير.' },
        { title: 'الاهتمام بالتفاصيل', desc: 'كل إضاءة وزهرة ولحظة في البرنامج لها قيمتها.' },
        { title: 'رضا العملاء', desc: 'راحتكم وسعادة ضيوفكم هما أولويتنا الدائمة.' },
      ],
      teamTitle: 'فريق الإدارة',
      teamDemoBadge: 'ملفات تعريف تجريبية قابلة للتعديل',
    },
    contactPage: {
      title: 'تواصلوا مع EVENT PRO',
      subtitle:
        'يسعدنا استقبالكم في الدار البيضاء أو التواصل معكم عن بُعد للتحضير لمناسبتكم القادمة.',
      formTitle: 'أرسل رسالة',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      subject: 'الموضوع',
      message: 'رسالتكم',
      send: 'إرسال الرسالة',
      sentTitle: 'تم إرسال رسالتكم بنجاح',
      sentDesc: 'تم تسجيل طلبكم في لوحة تحكم الإدارة (وضع العرض المحلي).',
      infoTitle: 'بيانات التواصل والمكتب',
      whatsappCta: 'تواصل عبر واتساب',
      mapTitle: 'الموقع — الدار البيضاء، المغرب',
      mapDesc: 'مساحة خريطة جوجل (بيانات قابلة للتعديل من لوحة الإدارة).',
      placeholderNotice: 'بيانات اتصال تجريبية قابلة للتعديل من إعدادات الإدارة.',
    },
    booking: {
      title: 'الحجز وطلب عرض السعر عبر الإنترنت',
      subtitle:
        'أكملوا طلبكم في 5 خطوات. يسجل الطلب بحالة « قيد الانتظار » إلى حين مراجعته وتأكيده من طرف فريقنا.',
      steps: ['العميل', 'المناسبة', 'الباقة', 'الميزانية', 'التأكيد'],
      step1Title: 'معلومات العميل',
      step2Title: 'تفاصيل المناسبة',
      step3Title: 'اختيار الباقة',
      step4Title: 'الميزانية والمتطلبات',
      step5Title: 'المراجعة والإرسال',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      whatsapp: 'رقم الواتساب',
      eventType: 'نوع المناسبة',
      eventTitle: 'عنوان المناسبة',
      eventDate: 'التاريخ المفضل',
      eventTime: 'التوقيت المفضل',
      location: 'المكان أو نوع الفضاء المطلوب',
      city: 'المدينة',
      guestCount: 'العدد التقديري للضيوف',
      selectPkgPrompt: 'اختر الباقة المناسبة لمشروعكم:',
      customPackageLabel: 'باقة مخصصة',
      customPackageDesc: 'تنظيم ومرافقة مصممة بالكامل وفق متطلباتكم الخاصة.',
      budgetMad: 'الميزانية التقديرية (درهم مغربي)',
      decorPrefs: 'تفضيلات الديكور والأجواء',
      cateringReqs: 'متطلبات التموين والضيافة',
      photoReqs: 'التصوير الفوتوغرافي والفيديو',
      additionalServicesLabel: 'خدمات إضافية مطلوبة',
      additionalServicesList: [
        'فرقة موسيقية / دي جي / أوركسترا',
        'إضاءة معمارية خاصة',
        'نظام صوت وشاشات عرض',
        'خدمة ركن السيارات والأمن',
        'فريق استقبال متعدد اللغات',
        'بطاقات دعوة ولوحات إرشادية',
      ],
      comments: 'ملاحظات أو تفاصيل إضافية',
      summaryTitle: 'مراجعة ملخص طلب الحجز',
      validationNotice:
        'ملاحظة مهمة: إرسال هذا الطلب ينشئ حجزاً مبدئياً بحالة « قيد الانتظار » ولا يتم تأكيد الموعد إلا بعد موافقة الإدارة.',
      privacyConsent:
        'أوافق على معالجة بياناتي من طرف EVENT PRO لدراسة طلب الحجز والتواصل معي.',
      prev: 'الخطوة السابقة',
      next: 'متابعة',
      submit: 'إرسال طلب الحجز',
      submitting: 'جاري التسجيل...',
      confirmedTitle: 'تم تسجيل طلب الحجز بنجاح',
      confirmedSubtitle:
        'شكراً لثقتكم. تم إرسال طلبكم إلى فريق EVENT PRO وحالته الآن « قيد الانتظار » للمراجعة.',
      referenceLabel: 'الرقم المرجعي للحجز',
      statusLabel: 'الحالة الحالية',
      demoSaveNotice:
        'وضع العرض التجريبي: تم حفظ الحجز محلياً في المتصفح (localStorage) لتجربة فضاء العميل ولوحة الإدارة.',
      viewInPortal: 'متابعة في فضاء العميل',
      newRequest: 'طلب جديد',
    },
    client: {
      title: 'فضاء العميل EVENT PRO',
      subtitle: 'تابعوا طلبات الحجز الخاصة بكم وتفاصيل كل مناسبة.',
      loginTab: 'تسجيل الدخول',
      registerTab: 'إنشاء حساب',
      resetTab: 'استعادة كلمة المرور',
      quickDemoTitle: 'دخول سريع للعرض التجريبي',
      quickDemoClient: 'الدخول كعميل تجريبي',
      quickDemoAdmin: 'الدخول كمدير تجريبي',
      email: 'البريد الإلكتروني',
      fullName: 'الاسم الكامل',
      phone: 'الهاتف',
      whatsapp: 'واتساب',
      city: 'المدينة',
      passwordDemo: 'كلمة المرور (جلسة تجريبية محلية)',
      signInBtn: 'دخول',
      registerBtn: 'إنشاء حساب عميل',
      resetBtn: 'إرسال تعليمات الاستعادة (عرض)',
      resetSuccess:
        'عند ربط Firebase الفعلي، يتم إرسال رابط الاستعادة إلى بريدك. في الوضع التجريبي يمكنك استخدام أزرار الدخول السريع.',
      profileTitle: 'ملفي الشخصي',
      saveProfile: 'تحديث الملف',
      logout: 'تسجيل الخروج',
      reservationsTitle: 'طلباتي وحجوزاتي',
      noReservations: 'لا توجد حجوزات مسجلة لهذا الحساب حالياً.',
      newBookingBtn: 'حجز جديد',
      requestModBtn: 'طلب تعديل',
      cancelBtn: 'إلغاء الطلب',
      cancelConfirm: 'هل تؤكدون رغبتكم في إلغاء طلب الحجز هذا؟',
      modPrompt: 'يرجى توضيح التعديل المطلوب (التاريخ، عدد الضيوف، الباقة...):',
      sendModBtn: 'إرسال طلب التعديل',
      goToAdmin: 'فتح لوحة تحكم الإدارة',
    },
    admin: {
      title: 'لوحة إدارة EVENT PRO',
      accessDeniedTitle: 'ولوج مقيد للإدارة فقط',
      accessDeniedDesc:
        'هذا القسم محمي بصلاحيات الدور الإداري (RBAC). يرجى تسجيل الدخول بحساب مدير لإدارة الحجوزات والخدمات.',
      switchDemoAdmin: 'تفعيل جلسة المدير التجريبي',
      backHome: 'العودة للرئيسية',
      navOverview: 'نظرة عامة',
      navBookings: 'الحجوزات',
      navCustomers: 'العملاء',
      navServices: 'الخدمات',
      navPackages: 'الباقات والأسعار',
      navGallery: 'المعرض',
      navMessages: 'الرسائل',
      navReports: 'التقارير و CSV',
      navSettings: 'الإعدادات',
      navFirebase: 'إعداد Firebase',
      kpiTotal: 'إجمالي الحجوزات',
      kpiPending: 'قيد الانتظار',
      kpiConfirmed: 'مؤكدة',
      kpiCompleted: 'مكتملة',
      kpiCancelled: 'ملغاة',
      kpiRevenue: 'الإيراد التقديري (درهم)',
      exportCsv: 'تصدير CSV',
    },
    statuses: {
      'En attente': 'قيد الانتظار',
      'Confirmée': 'مؤكدة',
      'En cours de préparation': 'قيد التحضير',
      'Terminée': 'مكتملة',
      'Annulée': 'ملغاة',
    },
    footer: {
      tagline: 'نحن نبدع لحظاتكم، وأنتم تستمتعون بكل تفاصيلها. الدار البيضاء، المغرب.',
      quickLinks: 'التنقل',
      servicesLabel: 'الخدمات الرئيسية',
      contactLabel: 'الدار البيضاء والتواصل',
      rights: 'EVENT PRO. جميع الحقوق محفوظة.',
    },
  },
};

export function formatMad(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'fr-FR').format(amount);
  return lang === 'ar' ? `${formatted} د.م.` : `${formatted} MAD`;
}
