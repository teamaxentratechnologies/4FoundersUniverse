import { Business } from '../types';
import { getBusinessSocial } from './socialLinks';

import finauraImg from '../assets/images/finaura_capital_hero_1795080256388.jpg';
import axentraImg from '../assets/images/axentra_tech_hero_1795080256570.jpg';
import vighnahartaImg from '../assets/images/vighnaharta_auto_hero_1795080256048.jpg';
import poultryFarmImg from '../assets/images/gunjal_poultry_farm_hero_1795080255950.jpg';
import familyChickenImg from '../assets/images/family_chicken_shop_hero_1795080255982.jpg';
import unityBroilerImg from '../assets/images/unity_broiler_hero_1795080256008.jpg';
import fertilizerImg from '../assets/images/gunjal_fertilizer_hero_1795080256228.jpg';
import paperDistImg from '../assets/images/gunjal_paper_dist_hero_1795080255510.jpg';
import paperMfgImg from '../assets/images/gunjal_paper_mfg_hero_1795080256209.jpg';
import gunjalBatteryImg from '../assets/images/gunjal_battery_hero_1795080256092.jpg';
import rapidRouteImg from '../assets/images/rapidroute_hero_1795080256432.jpg';
import sevigoNowImg from '../assets/images/sevigonow_hero_1795080256371.jpg';

export const BUSINESS_CATEGORIES = [
  'Financial Services',
  'IT & Technology',
  'Automobile',
  'Poultry & Agriculture',
  'Food Retail',
  'Paper Distribution',
  'Manufacturing',
  'Transportation',
  'Battery Services',
] as const;

export const businesses: Business[] = [
  // =====================================================================
  // FOUNDER 01: SHUBHAM DALVI
  // =====================================================================
  {
    id: 'finaura-capital',
    placeholder: false,
    name: 'FinAura Capital',
    category: 'Financial Services',
    industryLabel: 'Financial Services & Investment Solutions',
    tagline: 'Helping individuals make informed financial decisions through curated investment and insurance solutions.',
    hue: 38,
    logo: '/assets/logos/finaura-capital-logo.png',
    logoBg: '#FFFFFF',
    logoInitials: 'FA',
    coverImage: finauraImg,
    description:
      'FinAura Capital is a financial services business focused on helping individuals make informed financial decisions and achieve their financial goals through investment and insurance solutions.',
    overview:
      'Designed around clarity and long-term financial wellbeing, FinAura Capital brings investment products and personal protection plans together under one advisory roof—empowering families and professionals to build wealth systematically while safeguarding against unforeseen risks.',
    founderIds: ['shubham-dalvi'],
    mission:
      'To guide individuals toward confident, well-informed financial decisions aligned with their personal milestones and long-term security.',
    vision:
      'To be a trusted financial services partner known for transparent guidance across both wealth creation and risk protection.',
    serviceGroups: [
      {
        title: 'Investment Solutions',
        subtitle: 'Diversified instruments structured for goal-based wealth building',
        items: [
          'Mutual Funds',
          'Systematic Investment Plans (SIP)',
          'Stocks / Equity Investments',
          'Exchange Traded Funds (ETFs)',
          'Bonds',
          'Digital Gold',
          'Other Investment Products',
        ],
      },
      {
        title: 'Insurance Solutions',
        subtitle: 'Essential protection coverage for health, life, and vehicles',
        items: [
          'Health Insurance',
          'Term Insurance',
          'Car Insurance',
          'Other Insurance Solutions',
        ],
      },
    ],
    services: [
      {
        title: 'Wealth & Mutual Fund Planning',
        text: 'Structured access to Mutual Funds, Systematic Investment Plans (SIPs), ETFs, and Bonds tailored to individual financial goals.',
      },
      {
        title: 'Equities & Digital Gold',
        text: 'Supporting diversified asset allocation through Stocks, Equity Investments, Digital Gold, and complementary investment avenues.',
      },
      {
        title: 'Comprehensive Insurance Protection',
        text: 'Safeguarding personal and family resilience through Health Insurance, Term Insurance, Car Insurance, and broader protection plans.',
      },
    ],
    operations: [
      'Goal-based financial consultation for individuals and families',
      'Portfolio structuring across Mutual Funds, SIPs, ETFs, Equities, Bonds, and Digital Gold',
      'Insurance evaluation and policy support across Health, Term, and Motor categories',
      'Ongoing financial review and client support',
    ],
    gallery: [
      {
        title: 'Wealth Advisory Workspace',
        caption: 'Goal-oriented investment planning and portfolio reviews for long-term financial clarity.',
        image: finauraImg,
        objectPosition: 'center',
      },
      {
        title: 'Diversified Asset Solutions',
        caption: 'Covering Mutual Funds, SIPs, Stocks, ETFs, Bonds, and Digital Gold under one roof.',
        image: finauraImg,
        objectPosition: 'left center',
      },
      {
        title: 'Protection & Insurance Desk',
        caption: 'Dedicated coverage guidance for Health, Term, and Car Insurance solutions.',
        image: finauraImg,
        objectPosition: 'right center',
      },
    ],
    strengths: [
      'Unified Investment & Insurance Portfolio',
      'Goal-Aligned Financial Guidance',
      'Broad Spectrum of Market Instruments',
      'Accessible Personal Consultation',
    ],
    contact: {
      website: 'https://finnauracapital.vercel.app/',
      enquiryNote: 'Visit the official FinAura Capital website or submit a direct enquiry to discuss your investment and insurance goals.',
    },
    socialLinks: {
      instagram: getBusinessSocial('finaura-capital')?.instagram,
    },
  },
  {
    id: 'axentra-technologies',
    placeholder: false,
    name: 'Axentra Technologies',
    category: 'IT & Technology',
    industryLabel: 'IT Services, Software Development & Digital Solutions',
    tagline: 'Turning practical business ideas into dependable software, web platforms, and digital systems.',
    hue: 205,
    logo: '/assets/logos/axentra-technologies-logo.png',
    logoBg: '#060811',
    logoInitials: 'AX',
    coverImage: axentraImg,
    description:
      'Axentra Technologies is a software development and IT solutions company focused on helping small and growing businesses turn their ideas into practical digital solutions.',
    overview:
      'Axentra Technologies bridges modern engineering with real-world business practicality. From responsive websites and custom web applications to tailored business management systems and data analytics, the company helps growing organizations streamline operations, build digital presence, and develop technical capability through training programs.',
    founderIds: ['shubham-dalvi'],
    mission:
      'To empower small and growing businesses with practical, reliable software and digital solutions that solve everyday operational challenges.',
    vision:
      'To serve as an approachable, engineering-driven technology partner helping emerging businesses modernize and thrive digitally.',
    serviceGroups: [
      {
        title: 'Core Engineering & IT Offerings',
        subtitle: 'Practical software and web capabilities tailored for growing businesses',
        items: [
          'Website Development',
          'Custom Software Development',
          'Business Management Systems',
          'Web Application Development',
          'IT Solutions',
          'Data Analytics',
          'Internship & Training Programs',
          'Digital Transformation Solutions',
        ],
      },
    ],
    services: [
      {
        title: 'Websites & Web Applications',
        text: 'Modern Website Development and scalable Web Application Development built for usability, speed, and clear business communication.',
      },
      {
        title: 'Custom Software & Management Systems',
        text: 'Tailored Business Management Systems and Custom Software Development designed around each client’s operational workflows.',
      },
      {
        title: 'Analytics, Digital Transformation & Training',
        text: 'Actionable Data Analytics, practical Digital Transformation Solutions, IT Solutions, and hands-on Internship & Training Programs.',
      },
    ],
    operations: [
      'Requirement discovery and technical scoping with small and growing businesses',
      'End-to-end design, engineering, and deployment of websites and custom applications',
      'Implementation of internal business management and analytics tools',
      'Structured internship and technical training initiatives for aspiring developers',
    ],
    gallery: [
      {
        title: 'Software Engineering Workspace',
        caption: 'Focused engineering environment for building custom web applications and management software.',
        image: axentraImg,
        objectPosition: 'left center',
      },
      {
        title: 'Data Analytics & Dashboards',
        caption: 'Turning operational records into clear metrics and actionable insights.',
        image: axentraImg,
        objectPosition: 'center',
      },
      {
        title: 'Training & Digital Transformation',
        caption: 'Supporting small businesses and emerging technical talent through practical IT programs.',
        image: axentraImg,
        objectPosition: 'right center',
      },
    ],
    strengths: [
      'Tailored for Small & Growing Businesses',
      'Practical End-to-End Execution',
      'Custom Systems & Data Analytics',
      'Internship & Training Commitment',
    ],
    contact: {
      website: 'https://axentratechnologies.vercel.app/',
      enquiryNote: 'Visit the official Axentra Technologies website or use the direct enquiry form to discuss website development, custom software, or training programs.',
    },
    socialLinks: {
      instagram: getBusinessSocial('axentra-technologies')?.instagram,
    },
  },
  {
    id: 'vighnaharta-automobile',
    placeholder: false,
    name: 'Vighnaharta Automobile and Service Centre',
    category: 'Automobile',
    industryLabel: 'Automobile, Two-Wheeler Spare Parts & Services',
    tagline: 'Dependable two-wheeler spare parts, routine maintenance, and hands-on vehicle servicing.',
    hue: 16,
    logo: null,
    logoInitials: 'VA',
    coverImage: vighnahartaImg,
    description:
      'Vighnaharta Automobile and Service Centre is a business focused on two-wheeler spare parts and vehicle servicing.',
    overview:
      'Serving daily commuters and two-wheeler riders, Vighnaharta Automobile and Service Centre combines genuine spare parts availability with thorough workshop maintenance and general servicing—keeping motorcycles and scooters running safely and reliably.',
    founderIds: ['shubham-dalvi'],
    mission:
      'To provide riders with dependable two-wheeler servicing, quality spare parts, and straightforward maintenance support.',
    vision:
      'To stand as a trusted neighborhood destination for complete two-wheeler care and spare parts supply.',
    serviceGroups: [
      {
        title: 'Two-Wheeler Parts & Workshop Services',
        subtitle: 'Complete parts supply and routine maintenance for everyday riders',
        items: [
          'Two-Wheeler Spare Parts',
          'Vehicle Maintenance',
          'General Servicing',
          'Automobile Support',
          'Spare Parts Sales',
        ],
      },
    ],
    services: [
      {
        title: 'Two-Wheeler Spare Parts & Sales',
        text: 'Organized inventory and retail supply of essential two-wheeler spare parts, wear components, and consumables.',
      },
      {
        title: 'General Servicing & Maintenance',
        text: 'Comprehensive periodic two-wheeler servicing, brake and chain checks, lubrication, and preventive maintenance.',
      },
      {
        title: 'Practical Automobile Support',
        text: 'Hands-on mechanical diagnostics, component replacement, and dependable support to keep daily vehicles road-ready.',
      },
    ],
    operations: [
      'Retail counter for two-wheeler spare parts sales and component sourcing',
      'Dedicated service bay for general two-wheeler servicing and routine checks',
      'Preventive vehicle maintenance and mechanical repairs',
      'Customer-first support for daily riders and local vehicle owners',
    ],
    gallery: [
      {
        title: 'Precision Service Workbench',
        caption: 'Organized mechanical inspection of engine, sprocket, and brake assemblies.',
        image: vighnahartaImg,
        objectPosition: 'center',
      },
      {
        title: 'Two-Wheeler Spare Parts Inventory',
        caption: 'Dedicated shelving for genuine two-wheeler components, tyres, and consumables.',
        image: vighnahartaImg,
        objectPosition: 'right center',
      },
      {
        title: 'Workshop Service Bays',
        caption: 'Equipped servicing lifts for scheduled two-wheeler maintenance and general repairs.',
        image: vighnahartaImg,
        objectPosition: 'left center',
      },
    ],
    strengths: [
      'Dedicated Two-Wheeler Focus',
      'In-House Spare Parts Availability',
      'Thorough General Servicing',
      'Practical Mechanical Support',
    ],
    contact: {
      enquiryNote: 'Reach out through the enquiry portal for two-wheeler spare parts availability or service support.',
    },
  },

  // =====================================================================
  // FOUNDER 02: OM GUNJAL
  // =====================================================================
  {
    id: 'gunjal-poultry-farm',
    placeholder: false,
    name: 'Gunjal Poultry Farm',
    category: 'Poultry & Agriculture',
    industryLabel: 'Poultry Farming & Agriculture',
    tagline: 'Modern environmentally controlled poultry farming infrastructure in Maharashtra.',
    hue: 35,
    logo: '/assets/logos/gunjal-poultry-farm-logo.png',
    logoBg: '#F4F4F5',
    logoInitials: 'GPF',
    coverImage: poultryFarmImg,
    description:
      'Gunjal Poultry Farm is a poultry farming business operating in Maharashtra.',
    overview:
      'Operating in Maharashtra, Gunjal Poultry Farm focuses on modern environmentally controlled (EC) poultry farming practices. By combining structured housing, controlled ventilation, automated feeding and watering lines, and disciplined flock management, the farm prioritizes consistent poultry health and operational efficiency.',
    founderIds: ['om-gunjal'],
    positioningNote: 'Described by the founder as one of Maharashtra’s top 10 EC poultry farms.',
    mission:
      'To uphold clean, modern, and well-managed EC poultry farming standards that support reliable agricultural output in Maharashtra.',
    vision:
      'To continually advance modern poultry infrastructure and disciplined farm management practices across the region.',
    serviceGroups: [
      {
        title: 'Farm Infrastructure & Operations',
        subtitle: 'Core areas of modern poultry production and management',
        items: [
          'Poultry Farm Infrastructure',
          'Modern Poultry Farming (EC Systems)',
          'Structured Farm Operations',
          'Flock Health & Poultry Management',
          'Automated Feeding & Climate Control',
        ],
      },
    ],
    services: [
      {
        title: 'EC Poultry Farm Infrastructure',
        text: 'Climate-controlled farming houses engineered to regulate airflow, temperature, and clean living conditions.',
      },
      {
        title: 'Modern Poultry Management',
        text: 'Disciplined daily flock monitoring, nutrition schedules, biosecurity practices, and automated feeding systems.',
      },
      {
        title: 'Integrated Farm Operations',
        text: 'Seamless coordination between farm output, regional trading networks, and agricultural by-product utilization.',
      },
    ],
    operations: [
      'Environmentally Controlled (EC) poultry housing management in Maharashtra',
      'Climate, ventilation, and automated feeding line oversight',
      'Structured biosecurity and daily farm operations protocols',
      'Coordination with commercial broiler distribution and agricultural fertilizer channels',
    ],
    gallery: [
      {
        title: 'Environmentally Controlled (EC) Housing',
        caption: 'Climate-regulated poultry house engineered for consistent ventilation and flock wellbeing.',
        image: poultryFarmImg,
        objectPosition: 'center',
      },
      {
        title: 'Automated Feeding & Watering Lines',
        caption: 'Precision stainless feeding and nipple watering systems supporting uniform flock nutrition.',
        image: poultryFarmImg,
        objectPosition: 'right bottom',
      },
      {
        title: 'Clean Farm Infrastructure',
        caption: 'Structured floor and ventilation management across active Maharashtra farming units.',
        image: poultryFarmImg,
        objectPosition: 'left center',
      },
    ],
    strengths: [
      'Modern EC Farm Infrastructure',
      'Disciplined Daily Biosecurity',
      'Maharashtra Regional Operations',
      'Connected Farm-to-Market Value Chain',
    ],
    contact: {
      location: 'Maharashtra, India',
      enquiryNote: 'Connect with Om Gunjal via the enquiry portal for farm operations or commercial supply discussions.',
    },
    socialLinks: {
      instagram: getBusinessSocial('gunjal-poultry-farm')?.instagram,
    },
  },
  {
    id: 'family-chicken-shop',
    placeholder: false,
    name: 'Family Chicken Shop',
    category: 'Food Retail',
    industryLabel: 'Food Retail, Chicken Shops & Multi-Outlet Branding',
    tagline: 'Unified multi-outlet fresh chicken retail designed for hygiene, consistency, and expansion.',
    hue: 4,
    logo: '/assets/logos/family-chicken-shop-logo.jpg',
    logoBg: '#FFFFFF',
    logoInitials: 'FCS',
    coverImage: familyChickenImg,
    description:
      'Family Chicken Shop is a branded chicken retail business designed around multiple chicken shop locations operating under a unified brand identity.',
    overview:
      'Family Chicken Shop reimagines neighborhood poultry retail through consistent store presentation, clean counter operations, and centralized brand identity. Built specifically around a multi-outlet model, it ensures every shop location maintains unified retail standards and customer trust.',
    founderIds: ['om-gunjal'],
    mission:
      'To bring clean, reliable, and consistently branded fresh chicken retail experiences to customers across multiple locations.',
    vision:
      'To scale a recognizable multi-outlet food retail brand recognized for hygiene, consistency, and dependable daily supply.',
    serviceGroups: [
      {
        title: 'Retail & Multi-Outlet Capabilities',
        subtitle: 'Core pillars powering the Family Chicken Shop retail network',
        items: [
          'Multiple Shop Operations',
          'Centralized Branding',
          'Multiple Shop Management',
          'Retail Chicken Sales',
          'Business Expansion Model',
        ],
      },
    ],
    services: [
      {
        title: 'Centralized Retail Branding',
        text: 'Consistent storefront identity, hygienic display counters, and cohesive customer experience across all shop locations.',
      },
      {
        title: 'Multi-Outlet Operations & Management',
        text: 'Standardized daily counter procedures, inventory replenishment, and coordinated management across multiple retail outlets.',
      },
      {
        title: 'Fresh Retail Chicken Sales & Expansion',
        text: 'Customer-friendly retail cuts and a replicable store format built for steady regional business expansion.',
      },
    ],
    operations: [
      'Coordinated daily stock delivery from connected poultry farms and trading partners',
      'Standardized hygiene and retail counter presentation across multiple shop locations',
      'Centralized branding, signage, and customer service playbooks',
      'Structured expansion model for launching and managing additional outlets',
    ],
    gallery: [
      {
        title: 'Branded Retail Counter',
        caption: 'Hygienic stainless steel and chilled display setup built under a unified store identity.',
        image: familyChickenImg,
        objectPosition: 'center',
      },
      {
        title: 'Storefront Consistency',
        caption: 'Modern charcoal-and-crimson retail aesthetics designed for scalable multi-outlet branding.',
        image: familyChickenImg,
        objectPosition: 'left center',
      },
      {
        title: 'Customer-First Retail Operations',
        caption: 'Trained outlet staff focused on clean handling and fast retail service.',
        image: familyChickenImg,
        objectPosition: 'right center',
      },
    ],
    strengths: [
      'Unified Multi-Outlet Brand Identity',
      'Hygienic Modern Retail Counters',
      'Centralized Store Management',
      'Scalable Expansion Format',
    ],
    contact: {
      enquiryNote: 'Get in touch for retail partnerships, multi-outlet expansion inquiries, or business collaboration.',
    },
    socialLinks: {
      instagram: getBusinessSocial('family-chicken-shop')?.instagram,
    },
  },
  {
    id: 'unity-broiler',
    placeholder: false,
    name: 'Unity Broiler',
    category: 'Poultry & Agriculture',
    industryLabel: 'Poultry Trading & Distribution',
    tagline: 'Commercial poultry trading and distribution operations positioned across India.',
    hue: 28,
    logo: '/assets/logos/unity-broiler-logo.png',
    logoBg: '#FFFFFF',
    logoInitials: 'UB',
    coverImage: unityBroilerImg,
    description:
      'Unity Broiler is a chicken trading company focused on poultry trading and distribution operations across India.',
    overview:
      'Unity Broiler connects poultry producers with wholesale and commercial markets across India. Built around disciplined dispatch coordination, supply chain reliability, and pan-India commercial positioning, the company facilitates timely movement within the poultry trade.',
    founderIds: ['om-gunjal'],
    mission:
      'To execute dependable poultry trading and supply chain coordination connecting producers and commercial buyers efficiently.',
    vision:
      'To strengthen pan-India poultry distribution networks through reliability, fair trade relationships, and operational discipline.',
    serviceGroups: [
      {
        title: 'Trading & Distribution Scope',
        subtitle: 'Core functions driving Unity Broiler across Indian markets',
        items: [
          'Commercial Poultry Trading',
          'Chicken Distribution',
          'Supply Chain Operations',
          'Pan-India Business Positioning',
        ],
      },
    ],
    services: [
      {
        title: 'Wholesale Poultry Trading',
        text: 'Structured commercial broiler procurement and trade coordination serving wholesale market participants.',
      },
      {
        title: 'Supply Chain & Distribution Operations',
        text: 'Coordinated loading, crate handling, and scheduled movement connecting farms to regional and national buyers.',
      },
      {
        title: 'Pan-India Market Coordination',
        text: 'Broad commercial positioning designed to bridge regional poultry production with demand centers across India.',
      },
    ],
    operations: [
      'Commercial broiler sourcing and wholesale trade coordination',
      'Structured dispatch and loading operations connecting supply hubs',
      'Trade relationship management across poultry buyers and suppliers',
      'Pan-India commercial trading and distribution alignment',
    ],
    gallery: [
      {
        title: 'Commercial Dispatch & Loading Bay',
        caption: 'Coordinated dawn loading operations supporting timely commercial poultry distribution.',
        image: unityBroilerImg,
        objectPosition: 'center',
      },
      {
        title: 'Supply Chain Logistics',
        caption: 'Organized crate staging and commercial transport coordination.',
        image: unityBroilerImg,
        objectPosition: 'left bottom',
      },
      {
        title: 'Pan-India Trade Network',
        caption: 'Built to connect regional production with commercial broiler markets across India.',
        image: unityBroilerImg,
        objectPosition: 'right center',
      },
    ],
    strengths: [
      'Dedicated Poultry Trading Expertise',
      'Pan-India Commercial Positioning',
      'Coordinated Supply Chain Operations',
      'Synergy With Connected Poultry Farms',
    ],
    contact: {
      location: 'Pan-India Operations',
      enquiryNote: 'Connect through the enquiry modal for commercial poultry trading and distribution inquiries.',
    },
  },
  {
    id: 'gunjal-poultry-fertilizer',
    placeholder: false,
    name: 'Gunjal Poultry Fertilizer',
    category: 'Poultry & Agriculture',
    industryLabel: 'Agriculture & Fertilizer Sales',
    tagline: 'Supplying poultry-associated organic fertilizers to enrich farmland and crop productivity.',
    hue: 95,
    logo: '/assets/logos/gunjal-poultry-fertilizer-logo.png',
    logoBg: '#FFFFFF',
    logoInitials: 'GPZ',
    coverImage: fertilizerImg,
    description:
      'Gunjal Poultry Fertilizer is a business focused on selling fertilizers associated with the poultry and agricultural sector.',
    overview:
      'Complementing the group’s poultry farming operations, Gunjal Poultry Fertilizer bridges poultry operations and sustainable farming by supplying poultry-derived agricultural fertilizers. It turns valuable agricultural nutrients into practical soil inputs for farmers and growers.',
    founderIds: ['om-gunjal'],
    mission:
      'To supply farmers and agricultural buyers with dependable poultry-based fertilizer products that support healthy soil and cultivation.',
    vision:
      'To build an environmentally resourceful link between modern poultry operations and productive Indian agriculture.',
    serviceGroups: [
      {
        title: 'Product & Agricultural Focus',
        subtitle: 'Supporting soil enrichment and farm productivity',
        items: [
          'Poultry-Sector Fertilizers',
          'Agricultural Soil Inputs',
          'Direct & Bulk Fertilizer Sales',
          'Agricultural Supply & Distribution',
        ],
      },
    ],
    services: [
      {
        title: 'Poultry-Derived Fertilizer Sales',
        text: 'Supplying nutrient-rich fertilizers associated with the poultry sector for farms, orchards, and agricultural growers.',
      },
      {
        title: 'Bulk Agricultural Distribution',
        text: 'Structured packaging and distribution serving individual farmers as well as larger agricultural buyers.',
      },
      {
        title: 'Circular Poultry-Agri Integration',
        text: 'Responsibly repurposing poultry farm by-products into practical, soil-enriching agricultural inputs.',
      },
    ],
    operations: [
      'Sourcing and preparation of poultry-linked fertilizer output',
      'Quality handling, bagging, and storage for agricultural use',
      'Direct sales and distribution to farmers and agricultural markets',
      'Integrated alignment with Gunjal Poultry Farm operations',
    ],
    gallery: [
      {
        title: 'Nutrient-Rich Agricultural Fertilizer',
        caption: 'Dark, rich fertilizer prepared to support soil conditioning and agricultural growth.',
        image: fertilizerImg,
        objectPosition: 'center',
      },
      {
        title: 'Supporting Maharashtra Farmland',
        caption: 'Connecting poultry operations directly with vibrant agricultural fields and growers.',
        image: fertilizerImg,
        objectPosition: 'right top',
      },
      {
        title: 'Bagged Supply & Distribution',
        caption: 'Practical packaging and sales tailored for farms and agricultural buyers.',
        image: fertilizerImg,
        objectPosition: 'left bottom',
      },
    ],
    strengths: [
      'Resourceful Circular Agri Model',
      'Direct Farm Integration',
      'Consistent Agricultural Supply',
      'Practical Farmer-Focused Sales',
    ],
    contact: {
      enquiryNote: 'Send an enquiry to learn about fertilizer product availability and bulk agricultural orders.',
    },
  },

  // =====================================================================
  // FOUNDER 03: NIKHIL GUNJAL
  // =====================================================================
  {
    id: 'gunjal-enterprises-paper-distribution',
    placeholder: false,
    name: 'Gunjal Enterprises – Paper Distribution',
    category: 'Paper Distribution',
    industryLabel: 'Paper Wholesale & Retail Distribution',
    tagline: 'Wholesale and retail supply of A4, A3, A0, Legal, and commercial paper grades.',
    hue: 158,
    logo: '/assets/logos/gunjal-enterprises-red-logo.jpg',
    logoBg: '#CC0000',
    logoInitials: 'GE·D',
    coverImage: paperDistImg,
    description:
      'Gunjal Enterprises operates in the paper industry, supplying different types of paper through wholesale and retail distribution.',
    overview:
      'Serving corporate offices, print shops, educational institutions, and commercial buyers, Gunjal Enterprises – Paper Distribution maintains broad availability across essential paper sizes and categories—combining wholesale volume capability with responsive retail sales and distribution of established paper brands including JK Super Bond and B2B.',
    founderIds: ['nikhil-gunjal'],
    brandAssociation: 'Distributing paper products from brands such as JK Super Bond and B2B, as provided by the founder.',
    mission:
      'To deliver consistent, timely wholesale and retail supply across standard, wide-format, and specialized commercial paper products.',
    vision:
      'To be a dependable single-source paper distribution partner for offices, print centers, and commercial enterprises.',
    serviceGroups: [
      {
        title: 'Paper Products & Formats',
        subtitle: 'Comprehensive sizing for office, legal, architectural, and commercial printing',
        items: [
          'A4 Paper',
          'A3 Paper',
          'A0 Paper',
          'Legal Size Paper',
          'Other Paper Types',
          'Office and Commercial Paper Supplies',
        ],
      },
      {
        title: 'Distribution & Brand Operations',
        subtitle: 'Flexible commercial channels and trusted paper brands',
        items: [
          'Wholesale Distribution',
          'Retail Sales',
          'Scheduled Paper Supply',
          'JK Super Bond Product Distribution',
          'B2B Brand Product Distribution',
        ],
      },
    ],
    services: [
      {
        title: 'Wholesale Paper Distribution',
        text: 'Bulk ream and pallet supply of A4, A3, A0, Legal, and specialty sheets for institutions, print houses, and resellers.',
      },
      {
        title: 'Retail & Commercial Office Sales',
        text: 'Accessible retail quantities and recurring commercial office paper supply tailored to daily operational needs.',
      },
      {
        title: 'Branded Paper Portfolio',
        text: 'Distribution of paper products from brands such as JK Super Bond and B2B, alongside diverse commercial paper grades.',
      },
    ],
    operations: [
      'Multi-format inventory stocking across A4, A3, A0, Legal, and specialty sizes',
      'Dual wholesale bulk dispatch and direct retail counter operations',
      'Commercial paper distribution for offices, printing units, and institutional clients',
      'Coordination with established paper brands including JK Super Bond and B2B',
    ],
    gallery: [
      {
        title: 'Wholesale Paper Ream Inventory',
        caption: 'Organized stacks of A4, A3, and commercial printing reams ready for dispatch.',
        image: paperDistImg,
        objectPosition: 'left center',
      },
      {
        title: 'Multi-Format Sheet Supply',
        caption: 'Supporting A4, A3, A0, Legal, and specialized commercial sheet specifications.',
        image: paperDistImg,
        objectPosition: 'right center',
      },
      {
        title: 'Warehouse Distribution Floor',
        caption: 'Structured pallet storage enabling reliable wholesale and retail fulfillment.',
        image: paperDistImg,
        objectPosition: 'center',
      },
    ],
    strengths: [
      'Full Size Coverage (A4, A3, A0, Legal)',
      'Both Wholesale & Retail Availability',
      'Established Brand Associations',
      'Reliable Commercial Stocking',
    ],
    contact: {
      enquiryNote: 'Connect for wholesale quotes, retail paper availability, or recurring office supply enquiries.',
    },
    socialLinks: {
      instagram: getBusinessSocial('gunjal-enterprises-paper-distribution')?.instagram,
    },
  },
  {
    id: 'gunjal-enterprises-paper-manufacturing',
    placeholder: false,
    name: 'Gunjal Enterprises – Paper Manufacturing',
    category: 'Manufacturing',
    industryLabel: 'Paper Manufacturing & Production',
    tagline: 'Industrial paper roll production and manufacturing infrastructure built for scale.',
    hue: 190,
    logo: '/assets/logos/gunjal-enterprises-red-logo.jpg',
    logoBg: '#CC0000',
    logoInitials: 'GE·M',
    coverImage: paperMfgImg,
    description:
      'Gunjal Enterprises also operates a paper roll production and manufacturing unit.',
    overview:
      'Operating independently alongside the group’s distribution arm, Gunjal Enterprises – Paper Manufacturing focuses on industrial paper roll production. Equipped with dedicated rolling and winding machinery, the manufacturing facility produces uniform paper rolls supporting downstream converting, packaging, and commercial paper applications.',
    founderIds: ['nikhil-gunjal'],
    mission:
      'To maintain disciplined industrial production standards in paper roll manufacturing with consistent quality and machinery precision.',
    vision:
      'To grow domestic paper manufacturing capacity and industrial reliability as a cornerstone production enterprise.',
    serviceGroups: [
      {
        title: 'Manufacturing & Production Capabilities',
        subtitle: 'Dedicated industrial infrastructure for paper roll production',
        items: [
          'Paper Manufacturing Machinery',
          'Paper Roll Production',
          'Structured Manufacturing Process',
          'Industrial Infrastructure',
          'Scalable Production Capabilities',
        ],
      },
    ],
    services: [
      {
        title: 'Industrial Paper Roll Production',
        text: 'Dedicated production of precision-wound paper rolls engineered for uniform tension, finish, and dimensional consistency.',
      },
      {
        title: 'Machinery & Winding Operations',
        text: 'Industrial paper manufacturing lines managed for steady throughput, roller precision, and operational uptime.',
      },
      {
        title: 'Commercial Production Supply',
        text: 'Manufacturing output structured to support industrial buyers, converters, and connected distribution channels.',
      },
    ],
    operations: [
      'Operation and maintenance of industrial paper manufacturing and winding machinery',
      'Continuous paper roll production with structured winding and tension control',
      'Raw material handling, finished roll staging, and dispatch preparation',
      'Independent factory management distinct from commercial retail distribution',
    ],
    gallery: [
      {
        title: 'Precision Paper Winding Line',
        caption: 'Industrial steel rollers and winder machinery producing uniform jumbo paper rolls.',
        image: paperMfgImg,
        objectPosition: 'center',
      },
      {
        title: 'Paper Roll Output',
        caption: 'Freshly wound commercial paper rolls staged for finishing and dispatch.',
        image: paperMfgImg,
        objectPosition: 'right center',
      },
      {
        title: 'Plant & Machinery Floor',
        caption: 'Heavy industrial manufacturing infrastructure engineered for continuous production.',
        image: paperMfgImg,
        objectPosition: 'left center',
      },
    ],
    strengths: [
      'Dedicated Roll Manufacturing Unit',
      'Industrial Winding Machinery',
      'Consistent Production Process',
      'Synergy With Paper Distribution',
    ],
    contact: {
      enquiryNote: 'Submit an enquiry regarding paper roll production capabilities and industrial manufacturing orders.',
    },
    socialLinks: {
      instagram: getBusinessSocial('gunjal-enterprises-paper-manufacturing')?.instagram,
    },
  },

  // =====================================================================
  // FOUNDER 04: JAY GUNJAL
  // =====================================================================
  {
    id: 'gunjal-battery',
    placeholder: false,
    name: 'Gunjal Battery',
    category: 'Battery Services',
    industryLabel: 'Automobile Batteries & Battery Services',
    tagline: 'Exide Battery Care dealership powering two-wheelers, four-wheelers, and home inverters.',
    hue: 354,
    logo: '/assets/logos/exide-care-logo.png',
    logoBg: '#FFFFFF',
    logoInitials: 'GB',
    coverImage: gunjalBatteryImg,
    description:
      'Gunjal Battery is an Exide Battery Care and dealership business providing battery-related products and services.',
    overview:
      'Serving motorists, commercial fleets, and households, Gunjal Battery operates as an Exide Battery Care dealership offering authentic battery products alongside responsive testing, replacement, and maintenance support across two-wheeler, four-wheeler, and inverter segments.',
    founderIds: ['jay-gunjal'],
    brandAssociation: 'Exide Battery Care',
    positioningNote: 'Described by the founder as one of the top 10 dealers in Maharashtra.',
    mission:
      'To deliver reliable Exide battery products and attentive dealership service that keep vehicles and backup power systems running smoothly.',
    vision:
      'To be the most dependable automotive and inverter battery dealership and care center in the region.',
    serviceGroups: [
      {
        title: 'Battery Product Lineup & Dealership Services',
        subtitle: 'Complete Exide Battery Care coverage for vehicles and backup power',
        items: [
          'Exide Battery Products',
          'Two-Wheeler Batteries',
          'Four-Wheeler Batteries',
          'Inverter Batteries',
          'Battery Replacement & Support',
          'Dealership & Service Operations',
        ],
      },
    ],
    services: [
      {
        title: 'Two-Wheeler & Four-Wheeler Batteries',
        text: 'Genuine Exide automotive batteries sized for motorcycles, scooters, passenger cars, and utility vehicles.',
      },
      {
        title: 'Home & Commercial Inverter Batteries',
        text: 'Long-backup tubular and inverter batteries ensuring dependable power resilience for homes and offices.',
      },
      {
        title: 'Exide Battery Care & Replacement Support',
        text: 'Dealership diagnostics, battery health checks, fitment, and ongoing warranty & service assistance.',
      },
    ],
    operations: [
      'Authorized Exide Battery Care dealership counter and inventory management',
      'Selection guidance across two-wheeler, four-wheeler, and inverter battery models',
      'Battery health checking, charging support, and physical replacement',
      'Dedicated after-sales care and customer support',
    ],
    gallery: [
      {
        title: 'Exide Battery Care Showroom',
        caption: 'Organized product racks stocking genuine automotive and heavy-duty batteries.',
        image: gunjalBatteryImg,
        objectPosition: 'right center',
      },
      {
        title: 'Two-Wheeler, Car & Inverter Range',
        caption: 'Dedicated models covering personal vehicles, commercial transport, and home inverters.',
        image: gunjalBatteryImg,
        objectPosition: 'center',
      },
      {
        title: 'Dealership Service Desk',
        caption: 'Customer support counter for battery selection, testing, and replacement assistance.',
        image: gunjalBatteryImg,
        objectPosition: 'left center',
      },
    ],
    strengths: [
      'Exide Battery Care Association',
      'Two-Wheeler, Car & Inverter Stock',
      'Hands-On Dealership Support',
      'Integrated With SevigoNow Service',
    ],
    contact: {
      location: 'Maharashtra, India',
      enquiryNote: 'Enquire below for Exide battery availability, vehicle fitment guidance, or replacement support.',
    },
  },
  {
    id: 'rapidroute',
    placeholder: false,
    name: 'RapidRoute',
    category: 'Transportation',
    industryLabel: 'Transportation & Logistics Services',
    tagline: 'Focused transportation and logistics coordination engineered for dependable movement.',
    hue: 222,
    logo: null,
    logoInitials: 'RR',
    coverImage: rapidRouteImg,
    description:
      'RapidRoute is a transportation service business.',
    overview:
      'RapidRoute focuses on structured transportation and logistics operations, supporting businesses with organized goods movement and dispatch coordination. Designed around practical execution and dependable scheduling, it anchors the group’s logistics capabilities.',
    founderIds: ['jay-gunjal'],
    mission:
      'To execute straightforward, dependable transportation and logistics services that help businesses move goods smoothly.',
    vision:
      'To develop a trusted transportation brand built on operational reliability and clear communication.',
    serviceGroups: [
      {
        title: 'Transportation & Logistics Focus',
        subtitle: 'Core operational areas within RapidRoute',
        items: [
          'Commercial Transportation Services',
          'Logistics Coordination',
          'Structured Dispatch Support',
          'Business-to-Business Goods Movement',
        ],
      },
    ],
    services: [
      {
        title: 'Transportation Services',
        text: 'Organized freight and commercial goods transportation tailored to business movement requirements.',
      },
      {
        title: 'Logistics Coordination',
        text: 'Practical dispatch planning, route scheduling, and coordination between pickup and destination points.',
      },
      {
        title: 'Commercial Supply Support',
        text: 'Supporting ongoing logistics requirements for partner enterprises and regional commercial trade.',
      },
    ],
    operations: [
      'Coordinating transportation requests and dispatch scheduling',
      'Managing commercial cargo movement and logistics communication',
      'Supporting reliable handover between shippers and receivers',
    ],
    gallery: [
      {
        title: 'Commercial Freight Movement',
        caption: 'Structured highway transportation supporting business supply chains.',
        image: rapidRouteImg,
        objectPosition: 'center',
      },
      {
        title: 'Logistics Dispatch Coordination',
        caption: 'Focused corridor movement and organized goods transit.',
        image: rapidRouteImg,
        objectPosition: 'left bottom',
      },
      {
        title: 'Evening Corridor Transit',
        caption: 'Dependable scheduling across commercial logistics operations.',
        image: rapidRouteImg,
        objectPosition: 'right center',
      },
    ],
    strengths: [
      'Dedicated Transportation Focus',
      'Clear Dispatch Communication',
      'Practical Logistics Execution',
      'Founder-Led Accountability',
    ],
    contact: {
      enquiryNote: 'Submit a direct enquiry to discuss transportation requirements and logistics coordination with RapidRoute.',
    },
  },
  {
    id: 'sevigonow',
    placeholder: false,
    name: 'SevigoNow',
    category: 'Battery Services',
    industryLabel: 'On-Demand Automobile Battery Services',
    tagline: 'On-demand doorstep battery testing, jumpstart, servicing, and replacement for vehicles & home inverters.',
    hue: 200,
    logo: '/assets/logos/sevigonow-logo.png',
    logoBg: '#FFFFFF',
    logoInitials: 'SN',
    coverImage: sevigoNowImg,
    description:
      'SevigoNow is an on-demand doorstep battery service platform providing convenient battery-related assistance for vehicles and home inverters.',
    overview:
      'Battery breakdowns rarely happen at a convenient workshop. SevigoNow eliminates towing delays and showroom queues by delivering trained battery assistance directly to your vehicle or home—handling testing, emergency jumpstarts, servicing, and full battery replacement on site.',
    founderIds: ['jay-gunjal'],
    mission:
      'To make battery testing, jumpstarts, and replacements effortless by bringing expert battery care straight to the customer’s doorstep.',
    vision:
      'To establish on-demand doorstep battery support as the everyday standard for two-wheeler, four-wheeler, and home inverter owners.',
    serviceGroups: [
      {
        title: 'Doorstep Battery Services',
        subtitle: 'Immediate on-site diagnostics, recovery, and maintenance',
        items: [
          'Doorstep Battery Testing',
          'Battery Jumpstart',
          'Battery Replacement',
          'Battery Servicing',
        ],
      },
      {
        title: 'Supported Vehicle & Power Categories',
        subtitle: 'Complete doorstep coverage across mobility and home backup power',
        items: [
          'Two-Wheeler Battery Services',
          'Four-Wheeler Battery Services',
          'Home Inverter Battery Services',
        ],
      },
    ],
    services: [
      {
        title: 'Doorstep Testing & Jumpstart',
        text: 'On-site voltage and health diagnostics paired with quick battery jumpstart assistance wherever your vehicle is parked.',
      },
      {
        title: 'Two-Wheeler & Four-Wheeler Battery Care',
        text: 'Convenient doorstep servicing and exact-fit battery replacement for motorcycles, scooters, and cars.',
      },
      {
        title: 'Home Inverter Battery Services',
        text: 'In-home inspection, maintenance, and replacement for residential inverter backup batteries without hauling heavy units.',
      },
    ],
    operations: [
      'On-demand service booking via SevigoNow platform',
      'Dispatching equipped battery technicians directly to customer locations',
      'On-site diagnostic testing before recommending jumpstart, servicing, or replacement',
      'Clean installation and post-service health verification for vehicles and home inverters',
    ],
    serviceProcess: [
      {
        step: '01',
        title: 'Request Service Online',
        text: 'Select your vehicle type or home inverter need via sevigonow.com or submit a direct request.',
      },
      {
        step: '02',
        title: 'Doorstep Diagnostic Testing',
        text: 'A technician arrives at your location to perform accurate battery load and voltage testing.',
      },
      {
        step: '03',
        title: 'Jumpstart, Service, or Replace',
        text: 'Based on test results, receive an instant jumpstart, maintenance servicing, or fresh battery installation on site.',
      },
    ],
    gallery: [
      {
        title: 'On-Site Diagnostic Testing',
        caption: 'Precision digital multimeter inspection performed directly at the customer’s vehicle.',
        image: sevigoNowImg,
        objectPosition: 'center',
      },
      {
        title: 'Roadside & Doorstep Assistance',
        caption: 'Mobile service kit equipped for jumpstarts, terminal care, and replacements.',
        image: sevigoNowImg,
        objectPosition: 'right center',
      },
      {
        title: 'Vehicle & Inverter Coverage',
        caption: 'Supporting two-wheelers, four-wheelers, and residential inverter batteries.',
        image: sevigoNowImg,
        objectPosition: 'left bottom',
      },
    ],
    strengths: [
      'Doorstep Convenience Without Towing',
      'Diagnostics Before Replacement',
      'Vehicles & Home Inverters Covered',
      'Backed by Deep Battery Industry Expertise',
    ],
    contact: {
      website: 'https://sevigonow.com/',
      enquiryNote: 'Book doorstep battery assistance directly on sevigonow.com or submit an enquiry below.',
    },
    socialLinks: {
      instagram: getBusinessSocial('sevigonow')?.instagram,
    },
  },
];

const LEGACY_BUSINESS_MAP: Record<string, string> = {
  'business-1': 'axentra-technologies',
  'business-2': 'finaura-capital',
  'business-3': 'gunjal-battery',
  'business-4': 'rapidroute',
  'business-5': 'gunjal-enterprises-paper-distribution',
  'business-6': 'gunjal-enterprises-paper-manufacturing',
  'business-7': 'gunjal-poultry-farm',
  'business-8': 'sevigonow',
};

export const getBusiness = (id: string): Business | undefined => {
  const normalizedId = LEGACY_BUSINESS_MAP[id] || id;
  return businesses.find((b) => b.id === normalizedId);
};
