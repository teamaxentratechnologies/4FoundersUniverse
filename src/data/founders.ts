import { Founder } from '../types';
import { getFounderSocial } from './socialLinks';

export const founders: Founder[] = [
  {
    id: 'shubham-dalvi',
    placeholder: false,
    name: 'Shubham Dalvi',
    designation: 'Technology Entrepreneur, Financial Services Entrepreneur & Business Owner',
    tagline: 'Building Practical Ventures Across Technology, Finance & Mobility',
    hue: 350,
    profileImage: '/images/founders/shubham-dalvi.png',
    faceDirection: 'left',
    introduction:
      'A multi-sector entrepreneur leading ventures across personal wealth & insurance solutions, custom software & IT systems, and two-wheeler automobile care.',
    biography:
      'Shubham Dalvi operates across three high-utility sectors—personal finance, digital technology, and everyday automobile care. Through FinAura Capital, he helps individuals navigate mutual funds, equities, and protection plans with clarity. Through Axentra Technologies, he partners with small and growing businesses to build websites, custom software, and business management systems. Alongside his digital ventures, he owns Vighnaharta Automobile and Service Centre, delivering dependable two-wheeler spare parts and servicing.',
    focusAreas: [
      'Wealth & Investment Advisory',
      'Custom Software & Web Systems',
      'Data Analytics & Digital Transformation',
      'Two-Wheeler Service Operations',
    ],
    journey: [
      {
        year: 'Foundation',
        title: 'Technology & Systems Mindset',
        text: 'Built core expertise in software engineering, web applications, and structured business management systems tailored for practical business needs.',
      },
      {
        year: 'Technology',
        title: 'Launching Axentra Technologies',
        text: 'Established Axentra Technologies to help small and growing businesses turn operational ideas into custom software, analytics, and digital platforms, alongside training & internship programs.',
      },
      {
        year: 'Finance',
        title: 'Founding FinAura Capital',
        text: 'Expanded into financial services with FinAura Capital, guiding individuals toward goal-oriented investment and insurance planning.',
      },
      {
        year: 'Mobility',
        title: 'Vighnaharta Automobile and Service Centre',
        text: 'Added real-world retail and service execution through Vighnaharta Automobile and Service Centre for two-wheeler spare parts and maintenance.',
      },
    ],
    skills: [
      'Investment & Insurance Solutions',
      'Custom Software Development',
      'Web Application Architecture',
      'Business Management Systems',
      'Data Analytics',
      'Two-Wheeler Service Operations',
    ],
    highlights: [
      'Leads three active businesses spanning Finance, IT & Technology, and Automobile Services',
      'Connects digital software transformation with practical consumer & financial services',
      'Supports emerging talent through Axentra Technologies internship & training initiatives',
    ],
    socialLinks: {
      portfolio: getFounderSocial('shubham-dalvi')?.portfolio,
      instagram: getFounderSocial('shubham-dalvi')?.instagram,
    },
    businesses: [
      'finaura-capital',
      'axentra-technologies',
      'vighnaharta-automobile',
    ],
  },
  {
    id: 'om-gunjal',
    placeholder: false,
    name: 'Om Gunjal',
    designation: 'Entrepreneur, Poultry Industry & Business Operations',
    tagline: 'Scaling Integrated Poultry Farming, Retail & Agricultural Operations',
    hue: 32,
    profileImage: '/images/founders/om-gunjal.png',
    faceDirection: 'right',
    introduction:
      'An industry-focused entrepreneur overseeing an integrated poultry value chain across modern farming in Maharashtra, multi-outlet retail branding, pan-India broiler trading, and agricultural fertilizers.',
    biography:
      'Om Gunjal has built an integrated ecosystem across the poultry and agricultural value chain. Starting with modern environmentally controlled infrastructure at Gunjal Poultry Farm in Maharashtra, his portfolio extends into pan-India poultry trading through Unity Broiler, unified multi-outlet food retail under Family Chicken Shop, and agricultural fertilizer supply via Gunjal Poultry Fertilizer.',
    focusAreas: [
      'Environmentally Controlled (EC) Poultry Farming',
      'Multi-Outlet Retail Branding',
      'Pan-India Broiler Trading & Distribution',
      'Poultry & Agricultural Fertilizers',
    ],
    journey: [
      {
        year: 'Farming',
        title: 'Modern Poultry Infrastructure',
        text: 'Developed structured farm operations and modern poultry management systems in Maharashtra at Gunjal Poultry Farm.',
      },
      {
        year: 'Trading',
        title: 'Expanding With Unity Broiler',
        text: 'Built Unity Broiler to handle commercial poultry trading and distribution operations across India.',
      },
      {
        year: 'Retail',
        title: 'Multi-Outlet Concept: Family Chicken Shop',
        text: 'Launched Family Chicken Shop as a centralized retail brand designed to operate and scale across multiple chicken shop locations.',
      },
      {
        year: 'Agriculture',
        title: 'Closing the Loop: Gunjal Poultry Fertilizer',
        text: 'Established Gunjal Poultry Fertilizer to supply poultry-linked agricultural fertilizers to the farming community.',
      },
    ],
    skills: [
      'EC Poultry Farm Operations',
      'Multi-Outlet Retail Management',
      'Agricultural Supply Chain',
      'Broiler Trading & Distribution',
      'Centralized Retail Branding',
      'Agricultural Fertilizer Sales',
    ],
    highlights: [
      'Manages four interconnected ventures spanning farming, trading, retail, and agriculture',
      'Positioned Gunjal Poultry Farm among Maharashtra’s top 10 EC poultry farms as described by the founder',
      'Built an end-to-end poultry ecosystem from farm production to consumer retail and organic crop inputs',
    ],
    socialLinks: {
      instagram: getFounderSocial('om-gunjal')?.instagram,
    },
    businesses: [
      'gunjal-poultry-farm',
      'family-chicken-shop',
      'unity-broiler',
      'gunjal-poultry-fertilizer',
    ],
  },
  {
    id: 'nikhil-gunjal',
    placeholder: false,
    name: 'Nikhil Gunjal',
    designation: 'Entrepreneur, Paper Distribution & Manufacturing',
    tagline: 'Connecting Commercial Paper Supply With Industrial Roll Production',
    hue: 150,
    profileImage: '/images/founders/nikhil-gunjal.png',
    faceDirection: 'left',
    introduction:
      'An industrial and distribution entrepreneur leading Gunjal Enterprises across both wholesale & retail paper distribution and dedicated paper roll manufacturing.',
    biography:
      'Nikhil Gunjal directs Gunjal Enterprises across two distinct operational pillars: commercial paper distribution and industrial paper manufacturing. On the distribution front, Gunjal Enterprises supplies A4, A3, A0, legal, and specialty commercial papers from brands including JK Super Bond and B2B across wholesale and retail channels. On the production front, a separate manufacturing unit focuses on industrial paper roll production and processing machinery.',
    focusAreas: [
      'Wholesale & Retail Paper Distribution',
      'Office & Commercial Paper Supply',
      'Paper Roll Manufacturing & Machinery',
      'Industrial Production Operations',
    ],
    journey: [
      {
        year: 'Distribution',
        title: 'Gunjal Enterprises – Paper Distribution',
        text: 'Built dependable wholesale and retail paper supply channels delivering standard and large-format paper grades for offices, print houses, and commercial buyers.',
      },
      {
        year: 'Brand Supply',
        title: 'Commercial & Branded Paper Portfolio',
        text: 'Expanded distribution lines covering A4, A3, A0, and legal-size sheets alongside established commercial paper brands including JK Super Bond and B2B.',
      },
      {
        year: 'Manufacturing',
        title: 'Gunjal Enterprises – Paper Manufacturing',
        text: 'Established an independent paper roll manufacturing unit equipped for industrial paper roll production and processing.',
      },
    ],
    skills: [
      'Wholesale Paper Distribution',
      'Retail & Commercial Supply',
      'Paper Manufacturing Operations',
      'Paper Roll Production',
      'Inventory & Channel Management',
      'Industrial Infrastructure Oversight',
    ],
    highlights: [
      'Operates dual verticals spanning commercial distribution and industrial manufacturing under Gunjal Enterprises',
      'Supplies full-spectrum office and commercial formats including A4, A3, A0, and Legal sizes',
      'Distributes paper products from brands including JK Super Bond and B2B as provided by the founder',
    ],
    socialLinks: {
      instagram: getFounderSocial('nikhil-gunjal')?.instagram,
    },
    businesses: [
      'gunjal-enterprises-paper-distribution',
      'gunjal-enterprises-paper-manufacturing',
    ],
  },
  {
    id: 'jay-gunjal',
    placeholder: false,
    name: 'Jay Gunjal',
    designation: 'Entrepreneur, Automobile Battery Industry & Transportation Technology',
    tagline: 'Powering Vehicles, Homes & Logistics With Accessible Mobility Services',
    hue: 210,
    profileImage: '/images/founders/jay-gunjal.png',
    faceDirection: 'left',
    introduction:
      'An entrepreneur transforming automotive power, roadside convenience, and freight movement through Gunjal Battery, RapidRoute, and SevigoNow.',
    biography:
      'Jay Gunjal operates at the intersection of automotive energy, doorstep service technology, and transportation. Through Gunjal Battery—an Exide Battery Care dealership—he provides two-wheeler, four-wheeler, and inverter battery products and support. Extending that domain into on-demand convenience, SevigoNow brings battery testing, jumpstarts, and replacements directly to customers’ doorsteps, while RapidRoute serves commercial transportation and logistics needs.',
    focusAreas: [
      'Automobile & Inverter Battery Dealership',
      'On-Demand Doorstep Battery Services',
      'Exide Battery Care Operations',
      'Transportation & Logistics',
    ],
    journey: [
      {
        year: 'Dealership',
        title: 'Gunjal Battery & Exide Battery Care',
        text: 'Built a dedicated automotive and inverter battery dealership offering two-wheeler, four-wheeler, and home backup batteries with hands-on service support.',
      },
      {
        year: 'Logistics',
        title: 'Launching RapidRoute',
        text: 'Expanded into transportation services with RapidRoute to support structured goods movement and logistics operations.',
      },
      {
        year: 'On-Demand Tech',
        title: 'Building SevigoNow',
        text: 'Created SevigoNow to bring testing, jumpstarts, servicing, and replacements directly to vehicles and homes on demand.',
      },
    ],
    skills: [
      'Battery Dealership Operations',
      'On-Demand Service Platforms',
      'Doorstep Vehicle Support',
      'Home Inverter Power Solutions',
      'Transportation Operations',
      'Customer Service Delivery',
    ],
    highlights: [
      'Leads three complementary ventures across automotive batteries, doorstep service, and transportation',
      'Associated with Exide Battery Care through Gunjal Battery, positioned by the founder among the top 10 dealers in Maharashtra',
      'Launched SevigoNow (sevigonow.com) to modernize doorstep battery testing, jumpstart, and replacement',
    ],
    socialLinks: {
      instagram: getFounderSocial('jay-gunjal')?.instagram,
    },
    businesses: [
      'gunjal-battery',
      'rapidroute',
      'sevigonow',
    ],
  },
];

const LEGACY_FOUNDER_MAP: Record<string, string> = {
  'founder-1': 'shubham-dalvi',
  'founder-4': 'om-gunjal',
  'founder-3': 'nikhil-gunjal',
  'founder-2': 'jay-gunjal',
};

export const getFounder = (id: string): Founder | undefined => {
  const normalizedId = LEGACY_FOUNDER_MAP[id] || id;
  return founders.find((f) => f.id === normalizedId);
};
