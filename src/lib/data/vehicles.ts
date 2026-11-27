import {
  CameraPreset,
  NewsArticle,
  PaintFinish,
  StoryChapter,
  VehicleModelSpec,
} from '../../types/automotive';

export const ASSETS = {
  heroFlagship: '/src/assets/images/hero_valmora_flagship_1795778352462.jpg',
  v12Stradale: '/src/assets/images/model_v12_stradale_1795778351806.jpg',
  corsaV8: '/src/assets/images/model_corsa_v8_1795778352302.jpg',
  barchettaSpyder: '/src/assets/images/model_barchetta_spyder_1795778353254.jpg',
  carbonCraft: '/src/assets/images/editorial_carbon_craft_1795778353408.jpg',
} as const;

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'grigio-titans',
    name: 'Grigio Titans Satin',
    code: 'VM-01',
    hex: '#64686e',
    metalness: 0.78,
    roughness: 0.34,
    clearcoat: 0.45,
  },
  {
    id: 'giallo-valmora',
    name: 'Giallo Valmora',
    code: 'VM-02',
    hex: '#d99b26',
    metalness: 0.75,
    roughness: 0.16,
    clearcoat: 1.0,
  },
  {
    id: 'nero-nemesis',
    name: 'Nero Nemesis Matte',
    code: 'VM-03',
    hex: '#1c1d21',
    metalness: 0.55,
    roughness: 0.48,
    clearcoat: 0.25,
  },
  {
    id: 'rosso-efesto',
    name: 'Rosso Efesto',
    code: 'VM-04',
    hex: '#9e2618',
    metalness: 0.85,
    roughness: 0.14,
    clearcoat: 1.0,
  },
  {
    id: 'verde-selvans',
    name: 'Verde Selvans',
    code: 'VM-05',
    hex: '#184735',
    metalness: 0.82,
    roughness: 0.18,
    clearcoat: 1.0,
  },
];

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'hero',
    label: 'Front 3/4',
    azimuth: 0.68,
    elevation: 0.24,
    distance: 6.2,
    targetY: 0.55,
  },
  {
    id: 'profile',
    label: 'Side Silhouette',
    azimuth: Math.PI / 2,
    elevation: 0.14,
    distance: 6.4,
    targetY: 0.52,
  },
  {
    id: 'rear',
    label: 'Rear Diffuser',
    azimuth: Math.PI - 0.55,
    elevation: 0.26,
    distance: 5.8,
    targetY: 0.56,
  },
  {
    id: 'engine',
    label: 'V12 Deck',
    azimuth: Math.PI + 0.35,
    elevation: 0.72,
    distance: 4.5,
    targetY: 0.62,
  },
];

export const VEHICLES: VehicleModelSpec[] = [
  {
    slug: 'valmora-v12-stradale',
    name: 'Valmora V12 Stradale',
    subtitle: 'Naturally Aspirated V12 Plug-In Hybrid Flagship',
    category: 'V12 Hybrid',
    year: '2026',
    powertrain: '6.5L NA V12 + Triple Axial-Flux E-Motors',
    horsepower: '1,015 CV',
    acceleration: '2.5 s',
    topSpeed: '350+ km/h',
    dryWeight: '1,772 kg',
    basePrice: 'From €608,000',
    shortDescription:
      'A full carbon monofuselage architecture pairing a 9,500 RPM naturally aspirated twelve-cylinder engine with instant front-axle electric torque vectoring.',
    overview:
      'Engineered around a single-piece aeronautical carbon-fiber monofuselage, the Valmora V12 Stradale redefines mechanical immediacy. Three compact axial-flux electric machines amplify the 6.5-liter dry-sump V12, achieving instantaneous throttle response alongside whisper-silent urban zero-emission transit.',
    designStory:
      'Every surface obeys high-speed airflow management. Dual hexagonal air curtains feed the side radiators while a sculpted roof channel guides high-energy air straight onto the active three-position rear aero wing.',
    heroImage: ASSETS.v12Stradale,
    galleryImages: [ASSETS.heroFlagship, ASSETS.v12Stradale, ASSETS.carbonCraft],
    accentColor: '#E5A93C',
    telemetry: [
      { label: 'Combined Output', value: '1,015', unit: 'CV' },
      { label: '0–100 km/h', value: '2.5', unit: 's' },
      { label: 'Maximum Speed', value: '350+', unit: 'km/h' },
      { label: 'Redline', value: '9,500', unit: 'RPM' },
    ],
    specs: [
      {
        category: 'Powertrain & Hybrid Architecture',
        items: [
          { label: 'Internal Combustion Engine', value: '6,498 cc 65° Naturally Aspirated V12' },
          { label: 'Electric Drive', value: '3× Axial-Flux Permanent Magnet Motors (110 kW each)' },
          { label: 'Combined Peak Output', value: '1,015 CV (746 kW) @ 9,250 RPM' },
          { label: 'Transmission', value: '8-Speed Transverse Dual-Clutch (Wet)' },
        ],
      },
      {
        category: 'Chassis & Aerodynamics',
        items: [
          { label: 'Monocoque Structure', value: 'Forged Composite Carbon Monofuselage' },
          { label: 'Torsional Stiffness', value: '40,000 Nm/deg' },
          { label: 'Front / Rear Weight Distribution', value: '44% / 56%' },
          { label: 'Braking System', value: 'CCB Plus Carbon-Ceramic (410 mm Front / 390 mm Rear)' },
        ],
      },
    ],
  },
  {
    slug: 'corsa-v8-evo',
    name: 'Corsa V8 Twin-Turbo',
    subtitle: 'High-Revving Track-Homologated Coupe',
    category: 'Track Series',
    year: '2026',
    powertrain: '4.0L Flat-Plane Twin-Turbo V8 + E-Axle',
    horsepower: '920 CV',
    acceleration: '2.7 s',
    topSpeed: '343 km/h',
    dryWeight: '1,690 kg',
    basePrice: 'From €412,000',
    shortDescription:
      'A 10,000 RPM flat-plane crankshaft V8 matched to sculpted ground-effect Venturi tunnels and fixed-mount swan-neck rear downforce.',
    overview:
      'Built for relentless lap consistency, the Corsa V8 Twin-Turbo introduces a hollow-titanium valvetrain allowing the twin-turbocharged eight-cylinder engine to spin cleanly to 10,000 RPM without turbo lag, supported by an axial electric motor sandwiched within the gearbox bellhousing.',
    designStory:
      'Sharp front fender louvers evacuate wheel-arch pressure at 280 km/h while an aggressive underfloor diffuser generates 420 kg of peak aerodynamic downforce without parasitic drag.',
    heroImage: ASSETS.corsaV8,
    galleryImages: [ASSETS.corsaV8, ASSETS.heroFlagship, ASSETS.carbonCraft],
    accentColor: '#D97706',
    telemetry: [
      { label: 'Combined Output', value: '920', unit: 'CV' },
      { label: '0–100 km/h', value: '2.7', unit: 's' },
      { label: 'Peak Downforce', value: '420', unit: 'kg' },
      { label: 'Redline', value: '10,000', unit: 'RPM' },
    ],
    specs: [
      {
        category: 'Powertrain & Telemetry',
        items: [
          { label: 'Engine Configuration', value: '3,996 cc Hot-V Flat-Plane Twin-Turbo V8' },
          { label: 'Turbocharger Boost', value: '2.5 bar Absolute Peak Pressure' },
          { label: 'Combined System Power', value: '920 CV @ 9,750 RPM' },
          { label: '0–200 km/h', value: '7.1 s' },
        ],
      },
      {
        category: 'Track Hardware',
        items: [
          { label: 'Suspension', value: 'Double-Wishbone Pushrod Active Dampers' },
          { label: 'Wheels', value: '20" Front / 21" Rear Forged Center-Lock Magnesium' },
          { label: 'Tires', value: '265/35 ZR20 Front · 345/30 ZR21 Rear Semi-Slick' },
          { label: 'Steering', value: 'Active Rear-Wheel Vectoring' },
        ],
      },
    ],
  },
  {
    slug: 'barchetta-v12-aperta',
    name: 'Barchetta V12 Aperta',
    subtitle: 'Limited-Edition Open-Cockpit Speedster',
    category: 'Open Cockpit',
    year: '2026',
    powertrain: '6.5L Naturally Aspirated V12',
    horsepower: '830 CV',
    acceleration: '2.8 s',
    topSpeed: '335 km/h',
    dryWeight: '1,240 kg',
    basePrice: 'From €2,150,000',
    shortDescription:
      'Pure roofless analog sculpture limited to 18 bespoke commissions worldwide, featuring an integrated aerodynamic windscreen blade.',
    overview:
      'Stripped of acoustic insulation and roof structure, the Barchetta V12 Aperta places two occupants directly inside the laminar slipstream. An internal carbon air curtain deflects high-velocity turbulence smoothly overhead, allowing helmetless grand touring or full track commitment.',
    designStory:
      'Finished in bare-weave Emerald Carbon with hand-laid brass pinstripe accents, every exterior panel is autoclave-cured from pre-preg aerospace carbon.',
    heroImage: ASSETS.barchettaSpyder,
    galleryImages: [ASSETS.barchettaSpyder, ASSETS.carbonCraft, ASSETS.heroFlagship],
    accentColor: '#34D399',
    telemetry: [
      { label: 'Engine Output', value: '830', unit: 'CV' },
      { label: 'Dry Weight', value: '1,240', unit: 'kg' },
      { label: 'Production Run', value: '18', unit: 'Units' },
      { label: 'Weight-to-Power', value: '1.49', unit: 'kg/CV' },
    ],
    specs: [
      {
        category: 'Analog Powertrain',
        items: [
          { label: 'Engine', value: '6.5L Naturally Aspirated V12 (Non-Hybrid)' },
          { label: 'Peak Torque', value: '720 Nm @ 6,750 RPM' },
          { label: 'Exhaust System', value: 'Inconel 625 Thin-Wall Acoustic Headers' },
          { label: 'Gearbox', value: '7-Speed Single-Clutch Automated Manual' },
        ],
      },
      {
        category: 'Bespoke Carbon Body',
        items: [
          { label: 'Body Panels', value: '100% Exposed Autoclave Twill Carbon Fiber' },
          { label: 'Cockpit Trim', value: 'Waterproof Heritage Alcantara & Billet Titanium' },
          { label: 'Wind Management', value: 'Patented Front Carbon Aero Air-Curtain Blade' },
          { label: 'Homologation', value: 'Road-Legal Bespoke Collector Series' },
        ],
      },
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'aerodynamics',
    index: '01',
    title: 'Active Aero Architecture',
    subtitle: 'Laminar Pressure Control',
    description:
      'Twin front Y-duct splitters channel turbulent wheel-wake cleanly outside the flank while our rear hydraulic wing shifts across three calibrated downforce maps in 120 milliseconds.',
    metricLabel: 'Peak Aerodynamic Load',
    metricValue: '420 kg @ 280 km/h',
    image: ASSETS.heroFlagship,
    scrollStart: 0,
    scrollEnd: 0.25,
  },
  {
    id: 'monofuselage',
    index: '02',
    title: 'Carbon Monofuselage',
    subtitle: 'Forged Composite Core',
    description:
      'Developed using high-pressure resin-transfer molding and aerospace pre-preg carbon tub construction, reducing structural mass by 10% while boosting torsional stiffness by 25%.',
    metricLabel: 'Chassis Rigidity',
    metricValue: '40,000 Nm/deg',
    image: ASSETS.carbonCraft,
    scrollStart: 0.25,
    scrollEnd: 0.5,
  },
  {
    id: 'hybrid-v12',
    index: '03',
    title: '9,500 RPM Hybrid Heart',
    subtitle: 'Mechanical + Axial-Flux Synergy',
    description:
      'A dry-sump naturally aspirated V12 breathes through CNC-ported titanium intakes, reinforced by dual front axial-flux motors delivering instantaneous yaw vectoring through every apex.',
    metricLabel: 'Combined Output',
    metricValue: '1,015 CV / 1,000+ Nm',
    image: ASSETS.v12Stradale,
    scrollStart: 0.5,
    scrollEnd: 0.75,
  },
  {
    id: 'track-telemetry',
    index: '04',
    title: 'Precision Track Dynamics',
    subtitle: 'Sub-Millisecond Chassis Logic',
    description:
      'Real-time predictive traction algorithms fuse wheel-speed telemetry, steering angle, and longitudinal G-loads 1,000 times per second to lock the line before slip begins.',
    metricLabel: '0–100 km/h Launch',
    metricValue: '2.5 Seconds',
    image: ASSETS.corsaV8,
    scrollStart: 0.75,
    scrollEnd: 1.0,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'valmora-v12-imola-record',
    date: 'November 14, 2026',
    category: 'Motorsport',
    readTime: '4 min read',
    title: 'Valmora Corsa V8 Completes 24-Hour High-Speed Endurance Validation at Imola',
    excerpt:
      'Following 4,800 kilometers of continuous telemetry testing in wet and twilight conditions, the flat-plane V8 hybrid powertrain confirmed zero thermal derating.',
    image: ASSETS.corsaV8,
    content: [
      'Over four consecutive days at Autodromo Enzo e Dino Ferrari, Automobili Valmora engineering crews subjected two pre-production Corsa V8 development chassis to simulated 24-hour endurance loads.',
      'Continuous datalogging across the dual-circuit battery cooling manifold showed peak cell temperatures stabilizing 11°C below limit thresholds even under sustained 320 km/h main-straight pulls.',
      'Customer deliveries for the initial European allocation commence in Q2 2027 following private dynamic handovers at our Sant’Agata design pavilion.',
    ],
  },
  {
    id: 'forged-carbon-sustainability',
    date: 'October 28, 2026',
    category: 'Innovation',
    readTime: '5 min read',
    title: 'Next-Generation Closed-Loop Carbon Reclamation in the Monofuselage Program',
    excerpt:
      'Short-fiber forged composite components repurpose aerospace offcuts into structural suspension rockers and interior bulkhead architecture.',
    image: ASSETS.carbonCraft,
    content: [
      'Traditional autoclave carbon layup produces precision offcuts that historically exited the production cycle. Valmora’s Materials Lab now compresses reclaimed high-modulus fibers into isotropic forged billets.',
      'By aligning chopped carbon tow lengths around load-bearing aluminum inserts, engineers achieved comparable fatigue endurance at 18% lower tooling energy.',
    ],
  },
  {
    id: 'nordic-barchetta-shakedown',
    date: 'October 09, 2026',
    category: 'Design',
    readTime: '3 min read',
    title: 'Barchetta V12 Aperta: Sculpting Open-Air Calm Across Norwegian Mountain Passes',
    excerpt:
      'Wind-tunnel and coastal road trials validate the frameless front carbon air curtain at alpine highway speeds.',
    image: ASSETS.barchettaSpyder,
    content: [
      'Designing a windshield-free hypercar demands orchestrating air pressure well ahead of the driver’s helmet. Our recessed nose duct accelerates incoming flow upward, forming an invisible laminar canopy over the cockpit.',
      'Limited strictly to 18 bespoke units, every Barchetta commission includes a tailored anatomical carbon seat mold sculpted directly at the Valmora Atelier.',
    ],
  },
];
