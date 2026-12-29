import { BRAND_NAME, FOUNDER_INFO, LINKS, SLOGAN } from '../config';

/**
 * All presentation copy lives here in clear B1-B2 English.
 * Edit text freely without touching React components.
 */
export const CONTENT = {
  hero: {
    badge: 'Moroccan PropTech SaaS',
    brandName: BRAND_NAME,
    sloganWords: ['Simplify.', 'Digitalize.', 'Manage.'],
    subtitle: 'A modern platform for managing residential buildings in Morocco.',
    presenterLine: `Presented by ${FOUNDER_INFO.name} - ${FOUNDER_INFO.presentationContext}`,
    founderDetail: `${FOUNDER_INFO.role} • ${FOUNDER_INFO.school}`,
    supervisedBy: `Supervised by: ${FOUNDER_INFO.supervisor}`,
    qrCaption: 'Scan to try the prototype',
    primaryCta: 'Start presenting',
    secondaryCta: 'Explore slides',
    scrollHint: 'Scroll to explore or press P to present',
  },

  problemSolution: {
    eyebrow: '02 / Why This Matters',
    title: 'From daily chaos to clear order',
    hook: 'Managing a building should not mean chasing paper, Excel files, and WhatsApp messages.',
    problem: {
      title: 'The problem',
      subtitle: 'How many buildings still work today',
      items: [
        {
          id: 'manual',
          title: 'Manual management',
          detail: 'Paper notebooks, messy Excel files, and endless WhatsApp chats.',
          tag: 'Slow',
        },
        {
          id: 'fees',
          title: 'Unpaid fees hard to track',
          detail: 'No clear record of who paid and who is late.',
          tag: 'Stressful',
        },
        {
          id: 'transparency',
          title: 'No transparency',
          detail: 'Co-owners cannot easily check monthly building expenses.',
          tag: 'Low trust',
        },
        {
          id: 'scattered',
          title: 'Scattered documents',
          detail: 'Invoices, receipts, and resident complaints get lost quickly.',
          tag: 'Disorganized',
        },
      ],
    },
    solution: {
      title: 'The solution',
      subtitle: `One shared space powered by ${BRAND_NAME}`,
      items: [
        {
          id: 'payments',
          title: 'Clear fee tracking',
          detail: 'Track monthly syndic fees per apartment in one clean dashboard.',
          tag: 'Organized',
        },
        {
          id: 'charges',
          title: 'Charges and budgets',
          detail: 'Record building expenses and share clear reports with residents.',
          tag: 'Transparent',
        },
        {
          id: 'complaints',
          title: 'Structured complaints',
          detail: 'Residents submit tickets and follow repair progress step by step.',
          tag: 'Responsive',
        },
        {
          id: 'archive',
          title: 'Central document archive',
          detail: 'Store contracts, meeting notes, and invoices safely online.',
          tag: 'Accessible',
        },
      ],
    },
  },

  logoSlogan: {
    eyebrow: '03 / Brand Identity',
    title: 'The meaning behind our logo and slogan',
    brandNote: `Built as "${BRAND_NAME}" (login prototype currently shows "SyndicPro").`,
    logoMeanings: [
      {
        id: 'building',
        icon: 'building',
        title: 'The building',
        description: 'Represents residential real estate, apartments, and shared community life.',
      },
      {
        id: 'trust',
        icon: 'check',
        title: 'Clear structure',
        description: 'Clean geometric lines stand for trust, clarity, and daily control.',
      },
      {
        id: 'colors',
        icon: 'palette',
        title: 'Navy + Amber',
        description: 'Deep navy shows reliability; warm orange adds energy and clarity.',
      },
    ],
    sloganTitle: SLOGAN,
    sloganSteps: [
      {
        word: 'Simplify.',
        meaning: 'Easy for both young and older residents to use.',
      },
      {
        word: 'Digitalize.',
        meaning: 'Leave paper notebooks and lost WhatsApp messages behind.',
      },
      {
        word: 'Manage.',
        meaning: 'Keep full control over buildings, fees, and daily tasks.',
      },
    ],
    alternativesLabel: 'Alternative slogans',
    alternatives: [
      'Your building, simply managed.',
      'Transparent syndic, peaceful building.',
    ],
  },

  swot: {
    eyebrow: '04 / Honest Self-Assessment',
    title: 'SWOT Analysis',
    subtitle: 'A realistic view of where the project stands today.',
    quadrants: [
      {
        id: 'strengths',
        label: 'Strengths',
        tag: 'Internal +',
        tone: 'emerald',
        points: [
          'Local solution adapted to Morocco',
          'Modern and scalable tech stack',
          'Simple and easy-to-use interface',
          'Versatile full-stack team',
        ],
      },
      {
        id: 'weaknesses',
        label: 'Weaknesses',
        tag: 'Internal -',
        tone: 'amber',
        points: [
          'New and unknown brand',
          'Limited resources',
          'No paying customers yet',
          'Online payment not integrated yet',
        ],
      },
      {
        id: 'opportunities',
        label: 'Opportunities',
        tag: 'External +',
        tone: 'sky',
        points: [
          {
            text: 'Growing digitalization in Morocco (Digital Morocco 2030)',
            sourceLabel: 'MMSP 2024',
            sourceUrl:
              'https://www.mmsp.gov.ma/fr/actualites/cliquez-ici-pour-d%C3%A9couvrir-la-strat%C3%A9gie-digital-morocco-2030',
          },
          {
            text: '8.34M urban housing units; 31.7% apartments',
            sourceLabel: 'HCP RGPH 2024',
            sourceUrl:
              'https://www.hcp.ma/Parc-logement-urbain-au-Maroc-selon-les-resultats-du-recensement-general-de-la-population-et-de-l-habitat-de-2024_a4226.html',
          },
          {
            text: 'Co-ownership Law 18-00 (106-12) requires formal syndic management',
            sourceLabel: 'ANCFCC',
            sourceUrl:
              'https://www.ancfcc.gov.ma/media/8849/dahir-n-1-02-298-du-25-rejeb-1423-3-octobre-2002-portant-promulgation-de-la-loi-n-18-00-relative-au-statut-de-la-copropri%C3%A9t%C3%A9-des-immeubles-b%C3%A2tis-tel-qu-il-a-%C3%A9t%C3%A9-modifi%C3%A9-et-compl%C3%A9t%C3%A9.pdf',
          },
          {
            text: '44.8M online card payments (+16% in 2025)',
            sourceLabel: 'Bank Al-Maghrib',
            sourceUrl:
              'https://www.bkam.ma/content/download/852741/9198194/Rapport%20annuel%20DSSMP%202025.pdf',
          },
        ],
      },
      {
        id: 'threats',
        label: 'Threats',
        tag: 'External -',
        tone: 'rose',
        points: [
          'New competitors entering the market',
          'Resistance to change from users',
          'Slow adoption by traditional syndics',
          'Trust issues with online payments',
        ],
      },
    ],
  },

  marketingMix: {
    eyebrow: '05 / Marketing Mix',
    title: 'The 4 Ps Strategy',
    subtitle: `How ${BRAND_NAME} creates, prices, delivers, and promotes value.`,
    tabs: [
      { id: 'product', label: 'Product' },
      { id: 'price', label: 'Price' },
      { id: 'place', label: 'Place' },
      { id: 'promotion', label: 'Promotion' },
    ],
    product: {
      headline: 'All essential syndic tools in one platform',
      trialBanner: 'Includes a 14-day free trial with core features to test safely.',
      features: [
        {
          id: 'residents',
          title: 'Resident management',
          description: 'Manage owners, tenants, and apartment units in one directory.',
          status: 'ready',
        },
        {
          id: 'payment',
          title: 'Online payment of fees',
          description: 'Digital fee collection via local payment gateways.',
          status: 'planned',
        },
        {
          id: 'charges',
          title: 'Charges & budgets',
          description: 'Track water, electricity, cleaning, and annual budgets.',
          status: 'ready',
        },
        {
          id: 'complaints',
          title: 'Complaints management',
          description: 'Log resident issues, assign tasks, and track resolution.',
          status: 'ready',
        },
        {
          id: 'analytics',
          title: 'Analytics dashboard',
          description: 'Visual charts for monthly income, expenses, and unpaid balances.',
          status: 'ready',
        },
        {
          id: 'documents',
          title: 'Document archiving',
          description: 'Store invoices, rules, and meeting reports securely.',
          status: 'ready',
        },
      ],
    },
    price: {
      headline: 'Simple, transparent pricing in Moroccan Dirhams (MAD)',
      note: 'No paying customers yet — plans are ready for launch after pilot testing.',
      plans: [
        {
          id: 'free',
          name: 'Free Trial',
          price: 0,
          currency: 'MAD',
          period: '14 days',
          description: 'Test the platform with your building at zero risk.',
          popular: false,
          features: [
            'Basic resident management',
            'Charges & budget tracking',
            'Complaints log',
            '1 building included',
          ],
        },
        {
          id: 'premium',
          name: 'Premium',
          price: 99,
          currency: 'MAD',
          period: 'per month',
          description: 'Ideal for a single residential building or small syndic.',
          popular: true,
          features: [
            'Full resident & fee tracking',
            'Document archive & reports',
            'Analytics dashboard',
            'Email support',
          ],
        },
        {
          id: 'business',
          name: 'Business',
          price: 249,
          currency: 'MAD',
          period: 'per month',
          description: 'Built for professional syndic offices managing many buildings.',
          popular: false,
          features: [
            'Unlimited buildings and residents',
            'Advanced statistics & exports',
            'Priority support',
            'Multi-building dashboard',
          ],
        },
      ],
    },
    place: {
      headline: 'Accessible wherever syndics and residents work',
      channels: [
        {
          id: 'web',
          title: 'Web app on any device',
          description: 'Works smoothly on desktop, tablet, and smartphone browsers.',
          status: 'ready',
        },
        {
          id: 'landing',
          title: 'Public landing page',
          description: 'Clear product presentation and self-service sign-up.',
          status: 'ready',
        },
        {
          id: 'onboarding',
          title: 'Online onboarding',
          description: 'Guided setup to import apartments and start in minutes.',
          status: 'ready',
        },
        {
          id: 'mobile',
          title: 'Dedicated mobile app',
          description: 'Native iOS and Android experience for faster daily alerts.',
          status: 'planned',
        },
      ],
    },
    promotion: {
      headline: 'Practical channels to reach Moroccan buildings',
      channels: [
        {
          id: 'seo',
          title: 'SEO & helpful guides',
          description: 'Blog articles and practical guides for Moroccan syndics.',
        },
        {
          id: 'social',
          title: 'Social media',
          description: 'Short product tips and demos on Facebook and Instagram.',
        },
        {
          id: 'partners',
          title: 'Local partnerships',
          description: 'Real estate agencies, developers, notaries, and syndic offices.',
        },
        {
          id: 'ads',
          title: 'Targeted ads',
          description: 'Focused campaigns on Google Ads and Facebook Ads.',
        },
        {
          id: 'demos',
          title: 'Free live demos',
          description: 'Personal walkthroughs for building committees before subscribing.',
        },
      ],
    },
  },

  competitors: {
    eyebrow: '06 / Competitive Landscape',
    title: 'Direct & indirect competitors',
    subtitle: 'Understanding how buildings manage co-ownership today.',
    groups: [
      {
        title: 'Direct competitor',
        description:
          'Dedicated Moroccan syndic management software: Syndic 212.',
        badge: 'Syndic 212',
      },
      {
        title: 'Indirect competitors',
        description:
          'Daily habits used in most buildings: Excel sheets, paper notebooks, WhatsApp groups, and traditional syndic offices.',
        badge: 'Most common today',
      },
    ],
    columns: [
      'Adapted to Morocco',
      'Online Payment',
      'Easy to Use',
      'Complaints Management',
      'Analytics',
      'Price',
    ],
    rows: [
      {
        id: 'brand',
        name: BRAND_NAME,
        highlight: true,
        cells: [
          { value: 'yes', note: 'Built for Morocco' },
          { value: 'planned', note: 'Planned (CMI / PayDunya)' },
          { value: 'yes', note: 'Simple UI' },
          { value: 'yes', note: 'Included' },
          { value: 'yes', note: 'Dashboard' },
          { value: 'text', text: 'From 99 MAD/mo' },
        ],
      },
      {
        id: 'syndic212',
        name: 'Syndic 212',
        highlight: false,
        cells: [
          { value: 'yes', note: 'Yes' },
          { value: 'partial', note: 'Virement manuel' },
          { value: 'verify', label: 'To evaluate' },
          { value: 'yes', note: 'Available' },
          { value: 'yes', note: 'Dashboard' },
          { value: 'text', text: 'From 6 MAD/lot/month' },
        ],
      },
      {
        id: 'excel',
        name: 'Excel + WhatsApp',
        highlight: false,
        cells: [
          { value: 'partial', note: 'Generic tools' },
          { value: 'no', note: 'Manual transfer' },
          { value: 'partial', note: 'Messy at scale' },
          { value: 'no', note: 'Lost in chat' },
          { value: 'no', note: 'Manual charts' },
          { value: 'text', text: 'Free (high time cost)' },
        ],
      },
      {
        id: 'traditional',
        name: 'Traditional syndic office',
        highlight: false,
        cells: [
          { value: 'yes', note: 'Local presence' },
          { value: 'verify', note: 'To verify' },
          { value: 'no', note: 'Opaque process' },
          { value: 'partial', note: 'Phone / paper' },
          { value: 'no', note: 'Rarely shared' },
          { value: 'text', text: 'Higher monthly fees' },
        ],
      },
    ],
    closingLine: 'Our advantage: local, simple, all-in-one.',
  },

  prototype: {
    eyebrow: '07 / Working Prototype',
    title: 'Deployed and ready to test',
    subtitle: 'Built as a real full-stack web application, currently running online.',
    appUrlDisplay: LINKS.appUrlDisplay,
    demoLink: LINKS.demoUrl,
    demoButtonLabel: 'Live demo',
    screens: [
      {
        id: 'login',
        title: 'Login Screen',
        caption: `Clean navy and amber login screen for ${BRAND_NAME}.`,
        src: '/assets/screens/login.jpg',
        fallbackAccent: 'Secure authentication for syndics and residents',
      },
      {
        id: 'dashboard',
        title: 'Analytics Dashboard',
        caption: 'Overview of apartments, active residents, monthly collections, and 12-month chart.',
        src: '/assets/screens/dashboard.jpg',
        fallbackAccent: 'Real-time overview of charges and cashflow',
      },
      {
        id: 'payments',
        title: 'Fees & Payments',
        caption: 'Monthly fee list with filters, PDF receipts, and status per apartment (online pay planned).',
        src: '/assets/screens/payments.jpg',
        fallbackAccent: 'Clear payment history per unit',
      },
      {
        id: 'charges',
        title: 'Building Charges & Expenses',
        caption: 'Track common fund balance, expenses, causes, and amounts transparently.',
        src: '/assets/screens/charges.png',
        fallbackAccent: 'Transparent building expenses log',
      },
    ],
    techStack: ['React', 'Tailwind CSS', 'Express.js', 'PostgreSQL (Neon)', 'Vercel', 'Fly.io'],
    statsLabel: 'Demo data',
    stats: [
      { value: 10, suffix: '+', label: 'Apartments' },
      { value: 8, suffix: '+', label: 'Residents' },
      { value: 99, suffix: '%', label: 'Reliability' },
    ],
  },

  innovation: {
    eyebrow: '08 / What Makes It Different',
    title: 'Focused, practical innovation',
    subtitle: 'Solving real local pain points without unnecessary complexity.',
    cards: [
      {
        id: 'morocco',
        icon: 'mapPin',
        title: 'Built for Morocco',
        description:
          'Designed around Moroccan co-ownership habits, local laws, and local payment rails like CMI.',
        badge: 'Local fit',
      },
      {
        id: 'architecture',
        icon: 'layers',
        title: 'Multi-tenant SaaS',
        description:
          'Subscription architecture separating every building safely on one scalable backend.',
        badge: 'Scalable',
      },
      {
        id: 'allinone',
        icon: 'sparkles',
        title: 'All-in-one platform',
        description:
          'Replaces paper notebooks, Excel sheets, and scattered WhatsApp groups in one place.',
        badge: 'Unified',
      },
      {
        id: 'automation',
        icon: 'bot',
        title: 'Automation roadmap',
        description:
          'Automatic fee reminders, SMS alerts, and future AI assistance for summaries.',
        badge: 'Planned',
      },
    ],
  },

  recommendation: {
    eyebrow: '09 / Action Plan',
    title: 'Roadmap from December 2026',
    subtitle: 'Five realistic steps to go from prototype to paying customers.',
    steps: [
      {
        number: '01',
        title: 'Pilot with local buildings',
        description: 'Run free pilots with a few buildings and collect honest user feedback.',
        timeframe: 'Now - Q1 2027',
      },
      {
        number: '02',
        title: 'Integrate online payment',
        description: 'Connect CMI or PayDunya so residents can pay monthly fees online.',
        timeframe: 'Next priority',
      },
      {
        number: '03',
        title: 'Improve the interface',
        description: 'Simplify workflows based on real syndic and resident feedback.',
        timeframe: 'Continuous',
      },
      {
        number: '04',
        title: 'Launch paid plans & partnerships',
        description: 'Open 99 MAD and 249 MAD plans alongside local real estate partnerships.',
        timeframe: 'Growth phase',
      },
      {
        number: '05',
        title: 'Mobile app & SMS alerts',
        description: 'Release mobile notifications and automated payment reminders.',
        timeframe: 'Expansion',
      },
    ],
    risksTitle: 'Risks and how we reduce them',
    risks: [
      {
        id: 'resistance',
        risk: 'Resistance to change',
        mitigation: 'Offer a 14-day free trial plus hands-on onboarding support.',
      },
      {
        id: 'resources',
        risk: 'Limited solo resources',
        mitigation: 'Prioritize essential features first and avoid unnecessary scope.',
      },
      {
        id: 'competitors',
        risk: 'New competitors',
        mitigation: 'Stay close to Moroccan customers and ship improvements fast.',
      },
    ],
  },

  conclusion: {
    eyebrow: '10 / Summary & Q&A',
    title: 'Any questions?',
    summary: [
      {
        label: 'The problem',
        text: 'Moroccan buildings still waste time with paper, Excel, and confusing WhatsApp groups.',
      },
      {
        label: 'The solution',
        text: `${BRAND_NAME} brings fees, charges, complaints, and archives into one simple platform.`,
      },
      {
        label: 'The next step',
        text: 'Start pilot tests with buildings, integrate online payment, and onboard first users.',
      },
    ],
    ctaLabel: 'Open live prototype',
    ctaHref: LINKS.demoUrl,
    contact: {
      email: LINKS.email,
      website: LINKS.website,
    },
    closingCredits: `${FOUNDER_INFO.name} • ${FOUNDER_INFO.school}`,
  },
};
