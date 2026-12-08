export const GENERATED_ASSETS = {
  heroSolarRooftop: '/src/assets/images/hero_solar_rooftop_1796599350555.jpg',
  residentialSolar: '/src/assets/images/segment_residential_solar_1796599350999.jpg',
  commercialSolar: '/src/assets/images/segment_commercial_solar_1796599351008.jpg',
  industrialSolar: '/src/assets/images/segment_industrial_solar_1796599350656.jpg',
  agriculturalSolar: '/src/assets/images/segment_agriculture_solar_1796599352040.jpg',
  solutionSolarSystem: '/src/assets/images/solution_solar_system_1796599352567.jpg',
  founderPortrait: '/src/assets/images/anand_yadav_portrait.png',
} as const;

export interface CustomerSegment {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  to: string;
  image: string;
  imageAlt: string;
}

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    id: 'home',
    title: 'Solar for Home (Residential)',
    description:
      'Residential solar solutions for independent houses, villas, apartments and rooftops.',
    ctaLabel: 'Explore Residential Solar',
    to: '/industries/housing',
    image: GENERATED_ASSETS.residentialSolar,
    imageAlt: 'Modern independent residential villa rooftop equipped with solar panels in sunlight',
  },
  {
    id: 'business',
    title: 'Solar for Business',
    description:
      'Commercial solar solutions for offices, shops, restaurants and businesses.',
    ctaLabel: 'Explore Commercial Solar',
    to: '/industries/commercial-buildings',
    image: GENERATED_ASSETS.commercialSolar,
    imageAlt: 'Contemporary commercial office building rooftop with structured solar PV arrays',
  },
  {
    id: 'industry',
    title: 'Solar for Industry',
    description:
      'Scalable solar solutions for factories and industrial facilities.',
    ctaLabel: 'Explore Industrial Solar',
    to: '/industries/manufacturing',
    image: GENERATED_ASSETS.industrialSolar,
    imageAlt: 'Large industrial factory roof outfitted with high-capacity solar photovoltaic panels',
  },
  {
    id: 'agriculture',
    title: 'Solar for Agriculture',
    description:
      'Solar energy solutions for agricultural requirements.',
    ctaLabel: 'Explore Agricultural Solar',
    to: '/services',
    image: GENERATED_ASSETS.agriculturalSolar,
    imageAlt: 'Ground-mounted solar panels powering agricultural irrigation beside green crops',
  },
  {
    id: 'government',
    title: 'Solar for Government Projects',
    description:
      'Solar infrastructure solutions for government departments and public institutions.',
    ctaLabel: 'Discuss Government Projects',
    to: '/industries/government-psus',
    image: GENERATED_ASSETS.heroSolarRooftop,
    imageAlt: 'Institutional building rooftop solar installation engineered for public sector facilities',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconName: 'Sliders' | 'Wrench' | 'ShieldCheck' | 'Cpu' | 'Headphones' | 'HeartHandshake';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Customized Solar Solutions',
    description:
      'Every rooftop and load profile is evaluated individually so system sizing aligns with actual site geometry and power demand.',
    iconName: 'Sliders',
  },
  {
    number: '02',
    title: 'Professional Installation',
    description:
      'Structured mounting, tidy DC/AC cabling, earthing, and safety compliance handled by trained installation personnel.',
    iconName: 'Wrench',
  },
  {
    number: '03',
    title: 'Quality-Focused Approach',
    description:
      'Emphasis on proven tier-one solar modules, compliant inverters, and weather-resilient structural components.',
    iconName: 'ShieldCheck',
  },
  {
    number: '04',
    title: 'Technical Assistance',
    description:
      'Guidance across site feasibility, net-metering documentation, system architecture selection, and utility coordination.',
    iconName: 'Cpu',
  },
  {
    number: '05',
    title: 'Maintenance and Support',
    description:
      'Ongoing preventive inspection, performance checks, and responsive repair assistance to keep arrays operating reliably.',
    iconName: 'Headphones',
  },
  {
    number: '06',
    title: 'Customer-Centric Service',
    description:
      'Transparent proposals, clear timelines, and direct communication from initial site visit in Lucknow through commissioning.',
    iconName: 'HeartHandshake',
  },
];

export interface SolarFlowStep {
  step: string;
  title: string;
  desc: string;
}

export interface SolarComponentSpec {
  name: string;
  role: string;
}

export interface SolarSolutionFaq {
  q: string;
  a: string;
}

export interface SolarSolutionItem {
  slug: 'on-grid' | 'off-grid' | 'hybrid';
  title: string;
  shortName: string;
  intro: string;
  description: string;
  benefits: string[];
  idealApplication: string;
  image: string;
  imageAlt: string;
  architectureSummary: string;
  subsidyStatus: string;
  gridOutageBehavior: string;
  batteryRequirement: string;
  typicalPayback: string;
  upfrontCostTier: string;
  stepByStepFlow: SolarFlowStep[];
  coreComponents: SolarComponentSpec[];
  considerations: string[];
  bestSuitedFor: string[];
  faqs: SolarSolutionFaq[];
}

export const SOLAR_SOLUTIONS: SolarSolutionItem[] = [
  {
    slug: 'on-grid',
    shortName: 'On-Grid Solar',
    title: 'On-Grid Solar',
    intro:
      'Grid-tied solar photovoltaic systems that synchronize directly with your local electricity utility through net metering.',
    description:
      'An On-Grid (grid-tied) solar system connects directly to your UPPCL or MVVNL electricity line without needing heavy batteries. During sunny hours, your appliances consume rooftop solar power first, and any surplus electricity automatically flows into the utility grid via a bidirectional net meter—earning unit credits that offset your nighttime electricity consumption.',
    benefits: [
      'Lowest upfront cost and fastest payback because expensive battery banks are not required',
      'Eligible for up to ₹78,000 central subsidy under PM Surya Ghar: Muft Bijli Yojana for residential homes',
      'Bidirectional net metering lets you bank daytime surplus electricity against evening AC and home use',
      'Very low ongoing maintenance—only periodic panel water cleaning and annual connection checks',
    ],
    idealApplication: 'Urban homes, offices, schools, and commercial buildings with reliable grid availability.',
    image: GENERATED_ASSETS.residentialSolar,
    imageAlt: 'On-grid residential rooftop solar array under clear daytime sky',
    architectureSummary: 'Solar Modules -> Grid-Tied Inverter -> Bidirectional Net Meter -> Utility Grid',
    subsidyStatus: 'Eligible (PM Surya Ghar DBT up to ₹78,000 for homes)',
    gridOutageBehavior: 'Auto-pauses during power cuts (Anti-islanding safety)',
    batteryRequirement: 'None required (Utility grid acts as virtual bank)',
    typicalPayback: '3 to 4 Years (with net metering)',
    upfrontCostTier: 'Most Economical',
    stepByStepFlow: [
      {
        step: '01',
        title: 'Daytime Sunlight Harvest',
        desc: 'Rooftop Mono-PERC or TOPCon panels generate direct current (DC) electricity whenever daylight hits the array.',
      },
      {
        step: '02',
        title: 'Grid-Synced AC Conversion',
        desc: 'The On-Grid inverter converts solar DC into pure 230V/415V AC matched precisely to your UPPCL grid voltage and phase.',
      },
      {
        step: '03',
        title: 'Home or Business Load First',
        desc: 'Running daytime fans, ACs, motors, and refrigerators automatically draw solar power before pulling a single unit from the grid.',
      },
      {
        step: '04',
        title: 'Net-Meter Export & Bill Offset',
        desc: 'Extra units produced while you are out flow to the grid through a bidirectional net meter, trimming your monthly bill up to 80–95%.',
      },
    ],
    coreComponents: [
      {
        name: 'DCR / ALMM Solar PV Modules',
        role: 'Captures sunlight across a 25-year performance warranty horizon.',
      },
      {
        name: 'On-Grid String Inverter',
        role: 'High-efficiency MPPT inverter that synchronizes cleanly with UPPCL supply and includes anti-islanding safety.',
      },
      {
        name: 'Bidirectional Net Meter',
        role: 'Utility-calibrated meter tracking both imported grid units and exported solar units.',
      },
      {
        name: 'ACDB / DCDB, Earthing & Arrestor',
        role: 'Industrial surge protection, DC isolators, chemical earthing pits, and lightning safety.',
      },
    ],
    considerations: [
      'Due to mandatory anti-islanding safety laws, On-Grid inverters stop exporting if utility grid power fails (your existing home inverter/battery continues running backup fans/lights separately).',
      'Your UPPCL / MVVNL sanctioned load should match or exceed the planned solar capacity before net-meter commissioning.',
      'Requires residential DCR-compliant panels billed by an empanelled vendor to claim PM Surya Ghar central subsidy.',
    ],
    bestSuitedFor: [
      'Lucknow city homes with steady grid power wanting near-zero monthly bills',
      'Commercial showrooms, offices & schools operating 9 AM – 6 PM',
      'Factories & cold storages looking for 3-year payback and 40% Accelerated Depreciation',
      'Homeowners planning PM Surya Ghar central subsidy + low-interest JanSamarth EMI',
    ],
    faqs: [
      {
        q: 'Why does an On-Grid solar system stop working during a grid power cut?',
        a: 'Every certified On-Grid inverter must include anti-islanding protection so electricity is never fed back onto dead utility poles while DISCOM linemen are repairing faults. If you want solar power during grid cuts too, choose a Hybrid Solar System.',
      },
      {
        q: 'Can I still use my existing home inverter/battery with On-Grid solar?',
        a: 'Yes! Your existing home inverter/UPS remains plugged into your main distribution board and stays charged via daytime solar power, giving you normal backup during occasional power cuts.',
      },
      {
        q: 'How do I get the PM Surya Ghar subsidy on an On-Grid residential plant?',
        a: 'Our team handles portal registration, UPPCL technical feasibility, DCR panel serial verification, and commissioning upload so ₹30,000 (1 kW), ₹60,000 (2 kW), or ₹78,000 (3 kW+) goes directly to your bank via DBT.',
      },
    ],
  },
  {
    slug: 'off-grid',
    shortName: 'Off-Grid Solar',
    title: 'Off-Grid Solar',
    intro:
      'Autonomous solar power generation paired with dedicated battery storage for complete independence from utility lines.',
    description:
      'An Off-Grid solar system operates completely independently of the electricity grid. Solar panels generate electricity during the day to run your daytime appliances directly while charging a dedicated battery bank (deep-cycle tubular or Lithium LiFePO4). After sunset or during utility blackouts, the inverter draws stored power from the batteries to keep critical loads running uninterrupted.',
    benefits: [
      'True energy independence—delivers electricity even in areas with zero grid line or 8–12 hour outages',
      'Replaces expensive, noisy diesel generators with quiet, fuel-free stored solar energy',
      'Battery bank capacity can be customized for overnight fans, lights, routers, computers, or water pumps',
      'Simple standalone setup without requiring DISCOM net-metering approvals or export permissions',
    ],
    idealApplication: 'Rural properties, farmhouses, agricultural installations, and remote sites.',
    image: GENERATED_ASSETS.agriculturalSolar,
    imageAlt: 'Off-grid solar panel array powering rural agricultural operations',
    architectureSummary: 'Solar Modules -> Charge Controller -> Battery Bank -> Off-Grid Inverter -> Loads',
    subsidyStatus: 'Not eligible under PM Surya Ghar (Standalone battery)',
    gridOutageBehavior: 'Works 24×7 independently even with zero grid supply',
    batteryRequirement: 'Mandatory (C10 Tubular or LiFePO4 battery bank)',
    typicalPayback: '4.5 to 6 Years (vs diesel / frequent outage cost)',
    upfrontCostTier: 'Moderate (Includes Battery Bank)',
    stepByStepFlow: [
      {
        step: '01',
        title: 'Daytime Solar Capture',
        desc: 'Rooftop or ground-mounted panels generate DC electricity even at remote farms or peripheral sites.',
      },
      {
        step: '02',
        title: 'MPPT Charge Regulation',
        desc: 'Built-in MPPT solar charge controllers maximize sunlight harvest and prevent battery overcharging.',
      },
      {
        step: '03',
        title: 'Energy Storage in Battery Bank',
        desc: 'Surplus daytime kWh charges your C10 solar tubular batteries or fast-charging Lithium LiFePO4 rack.',
      },
      {
        step: '04',
        title: 'Uninterrupted Day & Night Power',
        desc: 'Pure sine-wave inverter feeds lights, fans, fridge, computers, and pumps seamlessly 24×7 without utility dependency.',
      },
    ],
    coreComponents: [
      {
        name: 'High-Efficiency Solar Modules',
        role: 'Generates steady DC current even in hazy morning and late-afternoon light.',
      },
      {
        name: 'MPPT Off-Grid Solar PCU / Inverter',
        role: 'Combines charge regulation, battery management, and pure sine-wave AC inversion.',
      },
      {
        name: 'Solar Battery Bank (C10 Tubular / LiFePO4)',
        role: 'Deep-cycle energy reserve sized for your required evening/night backup hours.',
      },
      {
        name: 'DC Protection & Earthing Kit',
        role: 'High-amperage battery fuses, DC MCBs, surge arrestors, and dedicated earthing pits.',
      },
    ],
    considerations: [
      'Pure Off-Grid systems cannot export surplus units back to UPPCL, so energy generated after batteries reach 100% is not monetized as bill credits.',
      'Not covered under the grid-tied PM Surya Ghar DBT residential subsidy scheme.',
      'Lead-acid C10 tubular batteries require periodic distilled water top-ups and typically need replacement after 4–6 years (Lithium LiFePO4 lasts 8–12+ years with zero water maintenance).',
    ],
    bestSuitedFor: [
      'Farmhouses, highway resorts & agricultural establishments outside municipal feeders',
      'Rural homes, shops & clinics facing prolonged daily power cuts',
      'Remote godowns, construction offices & telecom/CCTV outposts',
      'Properties wanting zero utility paperwork or instant standalone power',
    ],
    faqs: [
      {
        q: 'Can an Off-Grid solar system run air conditioners and water pumps?',
        a: 'Yes, provided the inverter kVA rating (typically 5 kVA to 15 kVA+) and Lithium or C10 battery bank are sized for motor starting surge currents and night-hour draw. Our engineers calculate your exact running wattage first.',
      },
      {
        q: 'Should I choose C10 Tubular batteries or Lithium (LiFePO4) for Off-Grid solar?',
        a: 'C10 Solar Tubular batteries have a lower upfront cost and work reliably for basic home backup, while Lithium LiFePO4 packs charge 2–3× faster, take a fraction of the space, need zero water refilling, and last much longer.',
      },
      {
        q: 'Does an Off-Grid system need UPPCL net-metering permission?',
        a: 'No. Because an Off-Grid plant does not feed electricity back into utility lines, you can install and switch it on immediately without waiting for net-meter testing.',
      },
    ],
  },
  {
    slug: 'hybrid',
    shortName: 'Hybrid Solar System',
    title: 'Hybrid Solar System',
    intro:
      'Intelligent combined architecture uniting utility grid connectivity with lithium or tubular battery energy storage.',
    description:
      'A Hybrid Solar System gives you the best of both worlds—combining On-Grid net-metering savings with Off-Grid battery backup security. During the day, solar runs your building and keeps your battery bank charged while exporting leftover surplus to the utility grid. When a grid outage hits, the hybrid inverter automatically isolates the grid and switches critical circuits to battery within milliseconds.',
    benefits: [
      'Uninterrupted automatic backup during grid blackouts alongside full net-metering bill savings',
      'Intelligent energy routing—prioritizes solar -> battery reserve -> grid export based on your preference',
      'Protects sensitive hospital, lab, server, and WFH office equipment with fast automatic changeover',
      'Modular battery bank allows expanding backup hours later as your energy needs grow',
    ],
    idealApplication: 'Hospitals, clinics, modern villas, IT offices, and critical facilities.',
    image: GENERATED_ASSETS.solutionSolarSystem,
    imageAlt: 'Hybrid solar inverter and modular battery storage wall system',
    architectureSummary: 'Solar Modules -> Hybrid Inverter <-> Battery Storage + Bidirectional Grid',
    subsidyStatus: 'Eligible when Grid-Tied with Net Metering (subject to portal norms)',
    gridOutageBehavior: 'Seamless battery backup (< 10–20 ms) when grid fails',
    batteryRequirement: 'Included (Modular LiFePO4 or Tubular reserve)',
    typicalPayback: '4 to 5.5 Years (Savings + Outage Security)',
    upfrontCostTier: 'Premium All-in-One Architecture',
    stepByStepFlow: [
      {
        step: '01',
        title: 'Power Loads + Charge Battery',
        desc: 'Morning solar electricity runs daytime appliances while simultaneously charging your Lithium or C10 battery reserve.',
      },
      {
        step: '02',
        title: 'Export Surplus to UPPCL Grid',
        desc: 'Once your battery bank hits full charge, extra daytime electricity exports through the bidirectional meter for bill credits.',
      },
      {
        step: '03',
        title: 'Millisecond Outage Switchover',
        desc: 'When grid power drops, internal solid-state relays isolate the grid safely and keep critical rooms running from solar + battery.',
      },
      {
        step: '04',
        title: 'Nighttime Load Optimization',
        desc: 'Evening appliances draw cheap stored solar energy first and pull grid power only if battery reserves reach your preset safety floor.',
      },
    ],
    coreComponents: [
      {
        name: 'DCR / TOPCon High-Yield Panels',
        role: 'Maximizes daily kWh generation to support both home loads and battery recharge.',
      },
      {
        name: 'Smart Bidirectional Hybrid Inverter',
        role: 'Programmable brain managing PV MPPT, battery BMS communication, grid export, and UPS-grade backup.',
      },
      {
        name: 'LiFePO4 Wall / Rack Battery Bank',
        role: 'Compact, maintenance-free high-cycle lithium storage (or tubular solar bank) for critical backup feeders.',
      },
      {
        name: 'Critical-Load Sub-DB & Net Meter',
        role: 'Separates backed-up circuits (lights, Wi-Fi, fridge, diagnostics, ACs) plus bidirectional utility metering.',
      },
    ],
    considerations: [
      'Higher initial investment than an On-Grid-only system due to hybrid inverter electronics and battery storage.',
      'Usually wired with a dedicated Critical Load distribution panel so non-essential heavy loads don’t drain battery backup unexpectedly during long outages.',
      'Requires proper configuration of export limits and battery reserve thresholds during commissioning.',
    ],
    bestSuitedFor: [
      'Hospitals, dental clinics & pathology labs needing clean, zero-break critical power',
      'Modern Lucknow villas & work-from-home residences experiencing summer voltage drops/cuts',
      'IT workspaces, banking counters & security systems needing UPS-grade continuity',
      'Hotels & peripheral resorts balancing daytime utility bills with backup assurance',
    ],
    faqs: [
      {
        q: 'How is a Hybrid Solar System better than keeping a separate On-Grid plant + regular home inverter?',
        a: 'A single Hybrid system charges batteries directly from DC rooftop solar (avoiding double AC-DC conversion losses), switches over in under 10–20 milliseconds for computers/medical gear, and can still power backed-up loads directly from sunlight during daytime grid blackouts.',
      },
      {
        q: 'Do Hybrid grid-tied systems qualify for PM Surya Ghar subsidy?',
        a: 'Eligible residential grid-tied hybrid installations meeting MNRE DCR module standards and bidirectional net-metering norms can apply on the portal; note that the subsidy is calculated on solar kW capacity—battery bank cost is borne separately.',
      },
      {
        q: 'Can I start with a small battery bank on a Hybrid system and add more batteries later?',
        a: 'Yes! Modular Lithium LiFePO4 battery packs can typically be stacked in parallel later if your backup hours or evening appliance loads increase.',
      },
    ],
  },
];

export interface IndustryApplication {
  title: string;
  desc: string;
}

export interface IndustryFaq {
  q: string;
  a: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  summary: string;
  challenges: string;
  solarApproach: string;
  image: string;
  typicalCapacity: string;
  recommendedSystem: string;
  typicalPayback: string;
  peakLoadWindow: string;
  keyBenefits: string[];
  applications: IndustryApplication[];
  engineeringHighlights: string[];
  faqs: IndustryFaq[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    summary:
      'High-capacity rooftop and ground-mounted arrays engineered to offset daytime industrial production loads.',
    challenges:
      'Manufacturing units across Lucknow, Amausi, Nadarganj, Chinhat, and Barabanki face steep commercial/industrial LMV-6 and HV tariffs, maximum-demand surcharges, and costly diesel generator usage during peak production shifts. Unutilized factory tin sheds and warehouse terraces also radiate heat onto shop floors.',
    solarApproach:
      'We engineer three-phase On-Grid and DG-synchronized industrial PV plants directly tied into your main LT or HT distribution panel. Non-penetrating aluminium seam clamps preserve galvanized PEB roof warranties, while solar shading also lowers indoor shed ambient temperatures.',
    image: GENERATED_ASSETS.industrialSolar,
    typicalCapacity: '25 kW – 500 kW+',
    recommendedSystem: 'Three-Phase On-Grid / DG-Synced Industrial PV',
    typicalPayback: '3 to 4 Years (with Accelerated Depreciation)',
    peakLoadWindow: '9:00 AM – 6:30 PM Production Shifts',
    keyBenefits: [
      'Cuts daytime factory grid electricity bills and diesel generator fuel consumption',
      'Eligible for 40% Accelerated Depreciation tax benefits for registered businesses',
      'Protects against rising industrial power tariffs with predictable 25-year solar generation',
      'Reduces tin-shed roof thermal load on assembly and packaging floors below',
    ],
    applications: [
      {
        title: 'CNC, Lathe & Heavy Machining Units',
        desc: 'High-efficiency daytime power offset for continuous motors, compressors, and shop-floor machinery.',
      },
      {
        title: 'PEB Metal Shed Warehouses & Logistics',
        desc: 'Non-penetrating standing-seam or trapezoidal clamp mounting designed without drilling roof sheets.',
      },
      {
        title: 'Cold Storage, Flour Mills & Agro Units',
        desc: 'Handles steady daytime refrigeration compressors and grain-milling loads cleanly.',
      },
      {
        title: 'Packaging, Plastics & Food Processing',
        desc: 'Lowers energy cost per produced unit across extrusion, moulding, and automated packaging lines.',
      },
    ],
    engineeringHighlights: [
      'CEIG inspection drawings, single-line diagrams, and structural load certification',
      'Smart DG-PV reverse power relay integration for hybrid grid-generator sites',
      'Surge protection devices (DC/AC SPD), lightning arrestors, and chemical earthing pits',
      'Real-time string-level SCADA and mobile generation telemetry per kW installed',
    ],
    faqs: [
      {
        q: 'Can solar panels be safely mounted on corrugated or pre-engineered tin factory sheds?',
        a: 'Yes. We use specialized anodized aluminium seam clamps and EPDM waterproof gaskets fastened to structural purlins rather than bare metal sheets, preventing leaks and wind-uplift fatigue.',
      },
      {
        q: 'What happens when the grid goes down and our factory switches to a Diesel Generator (DG)?',
        a: 'Standard grid-tied inverters shut off automatically for anti-islanding safety. When required, we integrate an optional DG-PV synchronization controller with zero-export logic so solar continues reducing diesel burn during grid outages.',
      },
    ],
  },
  {
    slug: 'housing',
    name: 'Housing',
    summary:
      'Clean rooftop installations tailored for independent homes, villas, and residential housing societies.',
    challenges:
      'Rising summer air-conditioning usage, water pumps, home appliances, and EV home charging push Lucknow residential households into higher UPPCL / MVVNL billing slabs. Apartments and RWAs also face heavy common-area elevator, corridor lighting, and STP pumping expenses.',
    solarApproach:
      'We design neat, shadow-mapped residential rooftop systems using high-efficiency DCR Mono-PERC / TOPCon modules paired with UPPCL net metering. Homeowners get end-to-end PM Surya Ghar Muft Bijli Yojana subsidy coordination, while RWA societies benefit from dedicated common-load solar structures.',
    image: GENERATED_ASSETS.residentialSolar,
    typicalCapacity: '2 kW – 10 kW (Homes) · 25 kW – 100 kW (RWAs)',
    recommendedSystem: 'On-Grid Net-Metered / Hybrid Backup Rooftop',
    typicalPayback: '3 to 4.5 Years (after Subsidy)',
    peakLoadWindow: 'Daytime Export + Evening AC/Appliance Netting',
    keyBenefits: [
      'Up to ₹78,000 central subsidy under PM Surya Ghar Yojana for eligible residential roofs',
      'Elevated GI pergola mounting keeps the terrace usable for family seating and drying',
      'Bidirectional net metering offsets nighttime AC electricity against daytime solar export',
      'Optional Hybrid Lithium battery backup keeps lights, fans, and Wi-Fi running in outages',
    ],
    applications: [
      {
        title: 'Independent Bungalows & Duplex Homes',
        desc: '3 kW to 10 kW neat terrace or raised-pergola solar installations matched to AC and home loads.',
      },
      {
        title: 'Gated Villas & Row Houses',
        desc: 'Flush aesthetic layouts that preserve architectural facades while slashing monthly power bills.',
      },
      {
        title: 'Housing Societies & Apartment RWAs',
        desc: 'Dedicated common-meter solar for elevators, booster pumps, basement lighting, and security gates.',
      },
      {
        title: 'EV-Ready Residences',
        desc: 'Sized to accommodate overnight electric scooter or car charging credits via net-metered daytime export.',
      },
    ],
    engineeringHighlights: [
      'DCR-compliant solar modules and registered UP vendor billing for PM Surya Ghar DBT',
      'Hot-dip galvanized (HDG) corrosion-resistant mounting structures rated for monsoon winds',
      'Complete UPPCL / MVVNL online feasibility, net-meter file tracking, and commissioning',
      'App-based daily kWh generation tracking right from your smartphone',
    ],
    faqs: [
      {
        q: 'Will installing solar block access to my home terrace?',
        a: 'Not at all. For active family roofs we offer high-rise pergola structures (7–8 ft clearance) so you can continue using the shaded floor space below while generating full solar power above.',
      },
      {
        q: 'How much roof space do I need for a 3 kW or 5 kW home solar system?',
        a: 'A 3 kW residential array typically needs around 220 to 260 sq. ft. of shadow-free terrace area, while a 5 kW system requires roughly 380 to 430 sq. ft.',
      },
    ],
  },
  {
    slug: 'hospitals',
    name: 'Hospitals',
    summary:
      'Dependable solar and hybrid backup solutions supporting critical healthcare environments around the clock.',
    challenges:
      'Hospitals, diagnostic labs, nursing homes, and clinics operate 24/7 with sensitive medical imaging equipment, OT lighting, chillers, oxygen concentrators, and HVAC loads. Even short grid sags force reliance on expensive diesel generators or overload conventional UPS banks.',
    solarApproach:
      'We engineer high-reliability On-Grid systems to drastically trim daytime hospital utility bills, or segmented Hybrid solar-plus-LiFePO4 storage architectures that prioritize life-safety circuits, ICU distribution boards, and cold-chain vaccine refrigerators without switching delays.',
    image: GENERATED_ASSETS.solutionSolarSystem,
    typicalCapacity: '15 kW – 200 kW+',
    recommendedSystem: 'Commercial On-Grid / Critical-Load Hybrid Solar',
    typicalPayback: '3.5 to 4.5 Years',
    peakLoadWindow: 'Continuous OPD, Lab, Diagnostic & HVAC Hours',
    keyBenefits: [
      'Substantially lowers daytime electricity costs for OPD, pathology, and ward cooling loads',
      'Clean, silent solar-plus-battery backup reduces diesel generator fumes and noise near wards',
      'Sub-10 ms hybrid changeover capability protects sensitive diagnostic and lab analyzers',
      'Strengthens green healthcare ESG credentials and operational cost predictability',
    ],
    applications: [
      {
        title: 'Multi-Specialty Hospitals & Nursing Homes',
        desc: 'Offsetting centralized air-conditioning, elevators, autoclaves, and inpatient ward consumption.',
      },
      {
        title: 'Diagnostic Centres, CT/MRI & Pathology Labs',
        desc: 'Stabilized power supplementation for high-draw daytime imaging and automated lab analyzers.',
      },
      {
        title: 'Dental, Eye & Maternity Clinics',
        desc: 'Compact 10 kW–25 kW hybrid solar setups assuring uninterrupted clinic chairs and OT lamps.',
      },
      {
        title: 'Pharma Storage & Vaccine Cold Chains',
        desc: 'Solar-backed refrigeration protection safeguarding temperature-sensitive medicines.',
      },
    ],
    engineeringHighlights: [
      'Isolation between critical medical backup feeders and non-essential HVAC feeders',
      'High-purity sine-wave inverters with low total harmonic distortion (< 3% THD)',
      'Dedicated earthing grid and hospital-grade ACDB/DCDB surge protection assemblies',
      'Scheduled preventive thermal-imaging and string diagnostics with minimal site disruption',
    ],
    faqs: [
      {
        q: 'Can solar interfere with sensitive ICU or diagnostic lab machines?',
        a: 'No. Tier-1 pure sine-wave grid-tied and hybrid inverters synchronize precisely to grid frequency and maintain ultra-low harmonic distortion, keeping diagnostic equipment safe.',
      },
      {
        q: 'What if our clinic already has an online UPS and DG set?',
        a: 'We audit your existing Main LT panel, online UPS feeders, and DG ATS setup first so solar integrates cleanly upstream without conflicting with UPS synchronization.',
      },
    ],
  },
  {
    slug: 'educational-institutions',
    name: 'Educational Institutions',
    summary:
      'Campus solar installations for schools, colleges, and universities whose peak electricity demand aligns with daylight hours.',
    challenges:
      'Schools, coaching campuses, engineering colleges, and universities experience peak electricity consumption between 8:00 AM and 4:00 PM—exactly when air-conditioned classrooms, computer labs, auditoriums, and water coolers are running at full capacity on commercial tariffs.',
    solarApproach:
      'Because academic demand mirrors the sun’s daily generation curve, self-consumption exceeds 80–90% on working days while weekends/holidays earn net-metering export credits. We deploy structurally certified academic-block rooftop arrays or shaded solar parking carports.',
    image: GENERATED_ASSETS.commercialSolar,
    typicalCapacity: '15 kW – 300 kW+',
    recommendedSystem: 'Campus On-Grid Net-Metered PV',
    typicalPayback: '3 to 4 Years',
    peakLoadWindow: '8:00 AM – 4:00 PM Academic Campus Hours',
    keyBenefits: [
      'Peak solar generation matches school and college classroom hours almost 1:1',
      'Weekend and summer vacation generation banks units via UPPCL net metering',
      'Shaded rooftop structures protect top-floor classrooms from direct summer heat',
      'Serves as a live clean-energy demonstration lab for students with dashboard displays',
    ],
    applications: [
      {
        title: 'K-12 Schools & Boarding Campuses',
        desc: 'Powers classroom fans, smart-boards, computer labs, drinking-water chillers, and hostels.',
      },
      {
        title: 'Universities & Engineering Colleges',
        desc: 'Multi-building interconnected solar across academic blocks, libraries, and workshops.',
      },
      {
        title: 'Coaching Institutes & Exam Centres',
        desc: 'Trims heavy daytime auditorium and HVAC cooling tariffs across multi-storey buildings.',
      },
      {
        title: 'Campus Solar Carports & Walkways',
        desc: 'Dual-purpose steel canopies creating shaded faculty parking while generating clean kWh.',
      },
    ],
    engineeringHighlights: [
      'Child-safe elevated conduit routing, lockable isolator enclosures, and perimeter clearances',
      'Installation timed during weekends or school breaks to avoid classroom disturbance',
      'Optional foyer monitor dashboard showing live campus solar savings and CO₂ avoided',
      'Periodic cleaning schedules tailored around dusty dry-season academic calendars',
    ],
    faqs: [
      {
        q: 'What happens to generated solar power during Sunday holidays and summer vacations?',
        a: 'During holidays or low-occupancy vacation months, unused solar electricity exports directly into the UPPCL grid under net metering and offsets bills when full classes resume.',
      },
      {
        q: 'Do registered educational trusts qualify for institutional solar schemes?',
        a: 'Yes. Educational trusts and institutions can connect under standard commercial/institutional UPPCL net-metering norms and utilize project finance options tailored for school trusts.',
      },
    ],
  },
  {
    slug: 'hotels',
    name: 'Hotels',
    summary:
      'Commercial rooftop solar infrastructure for hotels, resorts, banquet halls, and hospitality venues.',
    challenges:
      'Hotels, resorts, and marriage lawns carry heavy continuous loads from central chillers, guest-room split ACs, commercial induction kitchens, laundry boilers, decorative façade lighting, and elevators. High commercial electricity rates plus DG backup during evening banquet events significantly erode per-room hospitality margins.',
    solarApproach:
      'We engineer discreet, high-efficiency rooftop solar plants and elevated terrace canopies that keep guest pool decks and rooftop dining zones unobstructed while cutting daytime HVAC and kitchen energy draw. Under net metering, daytime solar generation also creates energy credits against evening banquet and room occupancy peaks.',
    image: GENERATED_ASSETS.heroSolarRooftop,
    typicalCapacity: '20 kW – 250 kW+',
    recommendedSystem: 'Commercial On-Grid / Elevated Canopy PV',
    typicalPayback: '3 to 4 Years',
    peakLoadWindow: 'Daytime HVAC/Laundry + Evening Banquet Credits',
    keyBenefits: [
      'Slashes heavy hospitality commercial power bills by offsetting daytime AC and kitchen loads',
      'Net-metered daytime export builds unit credits that balance evening room and event demand',
      'Raised terrace structures double as shaded rooftop service or parking canopies',
      'Clean-energy sustainability badge appeals to corporate guests and destination wedding bookings',
    ],
    applications: [
      {
        title: 'Business & Boutique City Hotels',
        desc: 'High-efficiency mono-facial or bifacial arrays mounted cleanly over top-floor service slabs.',
      },
      {
        title: 'Banquet Halls & Marriage Lawns',
        desc: 'Banks daytime electricity units across non-event weekdays to cushion heavy wedding-night loads.',
      },
      {
        title: 'Resorts, Cottages & Eco-Retreats',
        desc: 'Hybrid solar-plus-battery readiness for peripheral cottages in low-voltage rural or highway feeders.',
      },
      {
        title: 'Central Kitchens & Commercial Laundries',
        desc: 'Supports daytime cold rooms, dishwashers, steam irons, and ventilation exhaust systems.',
      },
    ],
    engineeringHighlights: [
      'Zero visual intrusion—neat perimeter alignment preserving rooftop lounge and terrace aesthetics',
      'Salt/moisture and kitchen-exhaust resistant anodized mounting hardware',
      'Optional dual-fuel DG-PV integration for rural highway resorts and marriage gardens',
      'Commercial project ROI sheet and accelerated depreciation readiness for hospitality groups',
    ],
    faqs: [
      {
        q: 'Our marriage lawn consumes most power at night during events. Does solar still save money?',
        a: 'Yes. Through UPPCL bidirectional net metering, solar power generated during sunny daytime hours is exported to the grid and credited against units consumed during evening events.',
      },
      {
        q: 'Can solar panels be installed above our hotel rooftop restaurant or parking area?',
        a: 'Yes. We regularly design raised structural pergolas and parking carports that add usable guest/vehicle shade underneath while maximizing roof area.',
      },
    ],
  },
  {
    slug: 'commercial-buildings',
    name: 'Commercial Buildings',
    summary:
      'Corporate office parks, showrooms, and retail complexes lowering daytime operational electricity costs.',
    challenges:
      'Commercial complexes, auto showrooms, IT offices, and shopping plazas face some of Uttar Pradesh’s highest commercial electricity tariff slabs alongside constant 10:00 AM – 8:00 PM lighting, VRV air-conditioning, display signage, and elevator loads.',
    solarApproach:
      'We maximize limited urban terrace footprints in Gomti Nagar, Hazratganj, Alambagh, and Vibhuti Khand using high-wattage N-type TOPCon or bifacial panels and elevated super-structures engineered around rooftop HVAC outdoor units and water tanks.',
    image: GENERATED_ASSETS.commercialSolar,
    typicalCapacity: '10 kW – 200 kW',
    recommendedSystem: 'Commercial Three-Phase On-Grid PV',
    typicalPayback: '3 to 4 Years',
    peakLoadWindow: '9:30 AM – 7:30 PM Business & Retail Hours',
    keyBenefits: [
      'Immediately reduces high commercial slab grid charges during business hours',
      'Tax savings via 40% Accelerated Depreciation plus GST input credit where eligible',
      'Bifacial modules on light-colored roof tiles capture extra reflected terrace irradiance',
      'Low maintenance footprint with automated web/mobile performance alerts for facility teams',
    ],
    applications: [
      {
        title: 'Corporate Offices & IT Workspaces',
        desc: 'Synchronizes cleanly with 9-to-6 workstation, server-room cooling, and UPS charging loads.',
      },
      {
        title: 'Automobile & Jewellery Showrooms',
        desc: 'Offsets high showroom spotlighting, glass-façade heat gain, and continuous central AC.',
      },
      {
        title: 'Retail Malls, Supermarkets & Banks',
        desc: 'Supports deep freezers, POS counters, escalators, and ATM kiosk continuous power.',
      },
      {
        title: 'Petrol Pumps & Highway Service Stations',
        desc: 'Canopy-mounted solar powering dispensing pumps, air compressors, and high-mast lighting.',
      },
    ],
    engineeringHighlights: [
      '3D shadow simulation accounting for lift machine rooms, chillers, and parapet walls',
      'High-clearance galvanized frames clearing rooftop VRV chiller airflow paths',
      'Non-disruptive weekend/after-hours electrical tie-in to main commercial LT panels',
      'Full UPPCL commercial net-metering coordination and metering compliance',
    ],
    faqs: [
      {
        q: 'Can our showroom roof fit solar if half the terrace is occupied by AC outdoor units?',
        a: 'Yes. We design raised steel super-structures that bridge cleanly above VRV/AC outdoor units while maintaining full service access and airflow clearance.',
      },
      {
        q: 'What tax and financial advantages apply to commercial buildings?',
        a: 'Businesses purchasing commercial solar plants can typically claim Accelerated Depreciation under Section 32 of the Income Tax Act along with applicable GST input tax credit on business assets.',
      },
    ],
  },
  {
    slug: 'government-psus',
    name: 'Government & PSUs',
    summary:
      'Compliant solar infrastructure planning and execution for government departments, offices, and public sector units.',
    challenges:
      'Government secretariats, municipal bodies, public universities, police/defence establishments, and PSU complexes require strict adherence to MNRE / UPNEDA technical specifications, ALMM-listed module compliance, transparent billing, and multi-year maintenance accountability.',
    solarApproach:
      'Satya Solar Solution prepares tender-ready technical bills of quantities (BOQ), structural stability certificates, ALMM-compliant DCR module documentation, and full SCADA/remote monitoring packages aligned with state nodal agency and utility guidelines.',
    image: GENERATED_ASSETS.heroSolarRooftop,
    typicalCapacity: '25 kW – 500 kW+',
    recommendedSystem: 'ALMM / DCR Compliant Grid-Tied & Hybrid PV',
    typicalPayback: '3.5 to 4.5 Years (Public Budget Savings)',
    peakLoadWindow: 'Daytime Administrative & Institutional Operations',
    keyBenefits: [
      '100% alignment with ALMM-approved module lists and BIS/IEC hardware standards',
      'Supports central and UP state government solar saturation mandates on public roofs',
      'Comprehensive documentation: SLD, structural stability report, earthing test logs, and warranties',
      'Long-term Annual Maintenance Contract (AMC) readiness with local Lucknow field engineers',
    ],
    applications: [
      {
        title: 'District Offices, Secretariats & Collectorates',
        desc: 'Grid-tied administrative rooftop plants reducing recurring departmental power budgets.',
      },
      {
        title: 'Public Hospitals, PHCs & Nodal Centres',
        desc: 'Solar-plus-storage hybrid installations assuring uninterrupted rural/urban healthcare services.',
      },
      {
        title: 'PSU Residential Colonies & Guest Houses',
        desc: 'Standardized rooftop arrays across staff quarters, street-lighting feeders, and officer clubs.',
      },
      {
        title: 'Municipal Water Works & Pumping Stations',
        desc: 'High-capacity solar reducing public utility grid draw for urban water supply infrastructure.',
      },
    ],
    engineeringHighlights: [
      'Certified ALMM / BIS IEC 61215 & 61730 solar panels with full factory serial traceability',
      'Hot-dip galvanized structures exceeding IS 875 wind-load safety codes',
      'Dedicated ACDB/DCDB protection, Type-2/Type-1+2 SPDs, and dual copper/GI earthing pits',
      'Handover dossier including as-built drawings, commissioning certificates, and O&M manuals',
    ],
    faqs: [
      {
        q: 'Do you supply MNRE ALMM-listed modules and valid test certificates?',
        a: 'Yes. All modules, string inverters, cables, and safety switchgear supplied for institutional and government projects carry current BIS/IEC certifications and serial-number traceability.',
      },
      {
        q: 'Do you support post-installation AMC and scheduled cleaning for public buildings?',
        a: 'Yes. Our Lucknow service division provides structured preventive maintenance, quarterly health reports, and responsive troubleshooting under multi-year O&M agreements.',
      },
    ],
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'installations',
    number: '01',
    title: 'Solar System Installations',
    summary:
      'End-to-end rooftop and ground-mounted solar photovoltaic installation for homes, businesses, industries, farms, and institutions across Lucknow and Uttar Pradesh.',
    deliverables: [
      'Physical rooftop structural assessment and shading evaluation',
      'Galvanized or anodized mounting structures engineered for wind loads',
      'Clean DC/AC wiring, surge protection, lightning arrestors, and earthing',
      'Commissioning, safety testing, and net-meter coordination',
    ],
    image: GENERATED_ASSETS.heroSolarRooftop,
  },
  {
    id: 'custom-solutions',
    number: '02',
    title: 'Custom Solar Solutions',
    summary:
      'Tailored system architecture engineered around your exact electricity bill history, sanctioned load, roof orientation, and backup priorities.',
    deliverables: [
      'Load profile analysis and kW capacity sizing',
      'On-Grid, Off-Grid, or Hybrid topology recommendation',
      'Shadow-free 3D layout planning and array orientation optimization',
      'Future expansion readiness for EV charging or battery storage',
    ],
    image: GENERATED_ASSETS.solutionSolarSystem,
  },
  {
    id: 'maintenance-repair',
    number: '03',
    title: 'Solar Maintenance and Repair',
    summary:
      'Structured preventive maintenance, module inspection, inverter diagnostics, and corrective repair services to protect long-term energy generation.',
    deliverables: [
      'Scheduled panel cleaning and mounting fastener inspection',
      'Inverter health diagnostics, string voltage, and thermal checks',
      'Earthing continuity and surge protection verification',
      'Prompt troubleshooting and component replacement assistance',
    ],
    image: GENERATED_ASSETS.commercialSolar,
  },
  {
    id: 'government-financing',
    number: '04',
    title: 'Government Financing Assistance',
    summary:
      'Clear step-by-step assistance for navigating eligible government rooftop solar schemes, documentation requirements, and solar financing pathways.',
    deliverables: [
      'Information support for PM Surya Ghar Yojana portal registration',
      'Checklist guidance for identity, electricity bill, and bank records',
      'Assistance connecting with participating solar loan desks where required',
      'Transparent updates without unverified subsidy promises',
    ],
    image: GENERATED_ASSETS.residentialSolar,
  },
];

export const INSTALLATION_PROCESS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    description:
      'Share your property type, location in Lucknow or nearby regions, and recent electricity consumption via phone, WhatsApp, or our website form.',
  },
  {
    step: '02',
    title: 'Book Your Site Visit',
    description:
      'Our technical team visits your property to measure usable roof area, inspect shading patterns, and verify your existing electrical panel.',
  },
  {
    step: '03',
    title: 'Get a Customized Proposal',
    description:
      'Receive a transparent engineering proposal detailing recommended kW capacity, system type, component specifications, and clear timelines.',
  },
  {
    step: '04',
    title: 'Installation & Commissioning',
    description:
      'Trained technicians complete structural mounting, module wiring, inverter setup, safety earthing, and utility inspection coordination.',
  },
  {
    step: '05',
    title: 'After-Sales Support',
    description:
      'Continued monitoring guidance, preventive maintenance schedules, and responsive technical assistance long after handover.',
  },
];

export interface PortfolioTemplate {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Agricultural' | 'Institutional' | 'Government';
  location: string;
  systemType: string;
  statusNote: string;
  image: string;
}

export const PORTFOLIO_TEMPLATES: PortfolioTemplate[] = [
  {
    id: 'proj-res-template',
    title: 'Residential Rooftop Solar Showcase (Template)',
    category: 'Residential',
    location: 'Lucknow, Uttar Pradesh',
    systemType: 'On-Grid / Hybrid Residential PV',
    statusNote: 'Placeholder template - awaiting verified site photographs and commissioned capacity details.',
    image: GENERATED_ASSETS.residentialSolar,
  },
  {
    id: 'proj-com-template',
    title: 'Commercial Office Rooftop Showcase (Template)',
    category: 'Commercial',
    location: 'Lucknow, Uttar Pradesh',
    systemType: 'Commercial On-Grid PV',
    statusNote: 'Placeholder template - verified commercial installation records will be published here.',
    image: GENERATED_ASSETS.commercialSolar,
  },
  {
    id: 'proj-ind-template',
    title: 'Industrial Manufacturing Facility (Template)',
    category: 'Industrial',
    location: 'Uttar Pradesh',
    systemType: 'High-Capacity Industrial Solar',
    statusNote: 'Placeholder template - awaiting verified industrial project specifications.',
    image: GENERATED_ASSETS.industrialSolar,
  },
  {
    id: 'proj-agr-template',
    title: 'Agricultural Solar Deployment (Template)',
    category: 'Agricultural',
    location: 'Uttar Pradesh',
    systemType: 'Off-Grid / Solar Pumping Architecture',
    statusNote: 'Placeholder template - verified agricultural site case study pending upload.',
    image: GENERATED_ASSETS.agriculturalSolar,
  },
  {
    id: 'proj-inst-template',
    title: 'Educational & Healthcare Campus (Template)',
    category: 'Institutional',
    location: 'Lucknow, Uttar Pradesh',
    systemType: 'Institutional Rooftop Solar',
    statusNote: 'Placeholder template - verified institutional case study pending client release.',
    image: GENERATED_ASSETS.solutionSolarSystem,
  },
  {
    id: 'proj-gov-template',
    title: 'Public Infrastructure Solar Project (Template)',
    category: 'Government',
    location: 'Uttar Pradesh',
    systemType: 'Government & PSU Solar Infrastructure',
    statusNote: 'Placeholder template - verified public project documentation pending clearance.',
    image: GENERATED_ASSETS.heroSolarRooftop,
  },
];

export interface TestimonialTemplate {
  id: string;
  clientName: string;
  image: string;
  slotTitle?: string;
  segment: string;
  quotePlaceholder: string;
  attributionPlaceholder: string;
}

export const TESTIMONIAL_TEMPLATES: TestimonialTemplate[] = [
  {
    id: 'test-anita-devi',
    clientName: 'Anita Devi',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/LM4fSkznmgWZjldSEE2Z/image.png',
    slotTitle: 'Smooth Home Installation & Clear Guidance',
    segment: 'Residential Rooftop · Lucknow',
    quotePlaceholder:
      'Satya Solar Solution explained every step clearly during our home site visit and completed the rooftop mounting and wiring neatly on schedule.',
    attributionPlaceholder: 'Anita Devi · Homeowner, Gomti Nagar, Lucknow',
  },
  {
    id: 'test-rajesh-sharma',
    clientName: 'Rajesh Sharma',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/hu0AsyJjWpmFAK2yGW1P/image.png',
    slotTitle: 'Dependable Commercial Solar Execution',
    segment: 'Commercial Building · Lucknow',
    quotePlaceholder:
      'Their engineering team sized our rooftop solar setup based on our daytime electricity load and coordinated the documentation smoothly from start to finish.',
    attributionPlaceholder: 'Rajesh Sharma · Business Owner, Vibhuti Khand, Lucknow',
  },
  {
    id: 'test-ankit-singh',
    clientName: 'Ankit Singh',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/O86bhH3wRf1lxufHesnj/image.png',
    slotTitle: 'Reliable Hybrid Power & Clean Cabling',
    segment: 'Hybrid Solar · Lucknow',
    quotePlaceholder:
      'We wanted dependable power backup alongside grid connectivity. The installation team maintained high safety standards and walked us through system monitoring.',
    attributionPlaceholder: 'Ankit Singh · Residential Client, Indira Nagar, Lucknow',
  },
  {
    id: 'test-mahesh-agarwal',
    clientName: 'Mahesh Agarwal',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/TGZfFW7JOaFGQoJxkdzE/image.png',
    slotTitle: 'Transparent Proposal & Technical Support',
    segment: 'Commercial & Industrial · Uttar Pradesh',
    quotePlaceholder:
      'From structure quality to inverter setup, everything matched the technical proposal. Their local support team remains responsive whenever we have questions.',
    attributionPlaceholder: 'Mahesh Agarwal · Facility Partner, Lucknow Region',
  },
  {
    id: 'test-sunita-mishra',
    clientName: 'Sunita Mishra',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/RY6HYnFJMehPJqRXyvDQ/image.png',
    slotTitle: 'Helpful PM Surya Ghar Registration Support',
    segment: 'PM Surya Ghar Consultation · Lucknow',
    quotePlaceholder:
      'The team guided our family patiently through the rooftop assessment, net-metering steps, and portal checklist without any confusion.',
    attributionPlaceholder: 'Sunita Mishra · Homeowner, Aliganj, Lucknow',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  titleNote?: string;
  category: string;
  status: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
  disclaimer?: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'hotels-and-marriage-halls-india',
    title: 'By Hotels and Marriage Halls in India',
    titleNote: 'Working Title - Pending Final Editorial Clarification',
    category: 'Hospitality & Commercial',
    status: 'Editorial Draft Placeholder',
    readTime: '4 min read',
    excerpt:
      'Draft framework exploring how hotels, resorts, and marriage halls in India evaluate rooftop solar to balance continuous hospitality electricity loads.',
    image: GENERATED_ASSETS.heroSolarRooftop,
    sections: [
      {
        heading: 'Editorial Note',
        body: 'This article title is currently marked as pending clarification prior to final publication. The structure below outlines the planned informational guide for hospitality owners in Lucknow and across India.',
      },
      {
        heading: 'Understanding Hospitality Power Profiles',
        body: 'Hotels and banquet venues experience concentrated electricity demand across air-conditioning, lighting, kitchen operations, and guest rooms. Evaluating hourly load curves helps determine whether On-Grid or Hybrid solar architecture fits best.',
      },
      {
        heading: 'Site Assessment & Structural Readiness',
        body: 'Before installing solar arrays on commercial hospitality roofs, engineers review usable terrace area, parapet shading, roof waterproofing integrity, and existing transformer or DG synchronization requirements.',
      },
    ],
  },
  {
    slug: 'switching-to-solar-panels-for-restaurants',
    title: 'Switching to Solar Panels for Restaurants',
    category: 'Commercial Solar',
    status: 'Draft Guide',
    readTime: '5 min read',
    excerpt:
      'Key considerations for restaurant and cafe owners assessing rooftop solar capacity, daytime cooling loads, and commercial net-metering feasibility.',
    image: GENERATED_ASSETS.commercialSolar,
    sections: [
      {
        heading: 'Why Restaurants Look at Rooftop Solar',
        body: 'Restaurants operate refrigeration, HVAC, ventilation, and kitchen appliances through peak daytime hours - aligning closely with solar generation windows.',
      },
      {
        heading: 'Evaluating Roof Space & Sanctioned Load',
        body: 'Many dining establishments operate within multi-tenant plazas or independent buildings. A physical site survey confirms roof rights, shadow clearance from exhaust ducts, and utility connection capacity.',
      },
      {
        heading: 'Next Steps in Lucknow',
        body: 'Schedule a complimentary site inspection with Satya Solar Solution to review your recent commercial electricity bills and receive a customized technical assessment.',
      },
    ],
  },
  {
    slug: 'how-to-compare-solar-quotes-in-india',
    title: 'How to Compare Solar Quotes in India',
    category: 'Buyer Guide',
    status: 'Draft Guide',
    readTime: '6 min read',
    excerpt:
      'A structured checklist for comparing solar proposals beyond headline price - covering module technology, inverter warranty, mounting steel, and after-sales service.',
    image: GENERATED_ASSETS.solutionSolarSystem,
    sections: [
      {
        heading: '1. Compare Total System Design, Not Just kW Price',
        body: 'Two quotes for the same kilowatt capacity can differ significantly in module efficiency, inverter topology, DC cable gauge, and mounting structure durability.',
      },
      {
        heading: '2. Inspect Balance of System & Safety Gear',
        body: 'Verify whether ACDB/DCDB protection boxes, surge protection devices (SPDs), lightning arrestors, and dedicated earthing pits are explicitly itemized in the proposal.',
      },
      {
        heading: '3. Clarify Warranty Terms & Maintenance Scope',
        body: 'Check manufacturer product vs. linear performance warranties alongside the installer’s workmanship coverage and local after-sales response commitment.',
      },
    ],
  },
  {
    slug: 'pm-surya-ghar-2-2-2027-lucknow-solar-rooftop-guide',
    title: 'PM Surya Ghar 2.2 in 2027: Solar Rooftop Price List in Lucknow With and Without Subsidy',
    category: 'Policy & Consumer Guide',
    status: 'Placeholder - Awaiting Verified Official 2027 Figures',
    readTime: '5 min read',
    excerpt:
      'Structured placeholder guide prepared for verified 2027 MNRE/UPNEDA pricing benchmarks and official PM Surya Ghar scheme updates in Lucknow.',
    image: GENERATED_ASSETS.residentialSolar,
    sections: [
      {
        heading: 'Verification Notice',
        body: 'Verified 2027 rooftop pricing schedules, official subsidy slabs, and any updates referenced as PM Surya Ghar 2.2 will only be published after formal notification by MNRE and relevant Uttar Pradesh state authorities.',
      },
      {
        heading: 'What Influences Rooftop Solar Pricing in Lucknow',
        body: 'System pricing depends on selected kW capacity, On-Grid vs. Hybrid configuration, elevated vs. standard roof structure height, module technology, and inverter brand specifications.',
      },
      {
        heading: 'Request a Current Site-Specific Estimate',
        body: 'For accurate, up-to-date guidance tailored to your Lucknow residence and active government portal norms, contact Satya Solar Solution directly for a free site consultation.',
      },
    ],
    disclaimer:
      'No unverified 2027 pricing or subsidy figures are published in this draft placeholder. Final costs and scheme benefits are subject to official government notifications and site evaluation.',
  },
];

export interface SolarPartnerShowcaseItem {
  id: string;
  category: string;
  title: string;
  focus: string;
  statusLabel: string;
}

export const SOLAR_PARTNER_SHOWCASE: SolarPartnerShowcaseItem[] = [
  {
    id: 'partner-modules',
    category: 'Solar PV Modules',
    title: 'Tier-1 Solar Panel Manufacturers',
    focus: 'High-efficiency Mono-PERC & TOPCon bifacial solar modules sourced for residential and commercial rooftops.',
    statusLabel: 'Authorized OEM Slot',
  },
  {
    id: 'partner-inverters',
    category: 'Solar Inverters',
    title: 'Grid-Tied & Hybrid Inverter Partners',
    focus: 'BIS-compliant string, micro, and hybrid inverters engineered for Indian grid conditions.',
    statusLabel: 'Technology Partner Slot',
  },
  {
    id: 'partner-storage',
    category: 'Energy Storage & BOS',
    title: 'Battery & Balance-of-System Partners',
    focus: 'Lithium/tubular storage banks, galvanized mounting structures, and ACDB/DCDB protection gear.',
    statusLabel: 'System Partner Slot',
  },
  {
    id: 'partner-finance',
    category: 'Financing & Channel',
    title: 'Solar Financing & Channel Associates',
    focus: 'Coordinated banking desks and regional channel associates supporting Lucknow & UP deployments.',
    statusLabel: 'Channel Network Slot',
  },
];

export const PM_SURYA_GHAR_FAQS = [
  {
    question: 'What is PM Surya Ghar 2.0 (2027) / Muft Bijli Yojana?',
    answer:
      'It is the Government of India’s flagship residential rooftop solar program and its upcoming 2027 roadmap designed to help eligible households install grid-connected rooftop solar systems through the official national portal.',
  },
  {
    question: 'Who is generally eligible to apply under the scheme?',
    answer:
      'Eligibility norms are governed by official MNRE and DISCOM guidelines - typically covering Indian residential homeowners with a valid domestic electricity connection and suitable unshaded roof space. Final eligibility is subject to official portal verification.',
  },
  {
    question: 'Does Satya Solar Solution guarantee subsidy approval or fixed 2027 subsidy amounts?',
    answer:
      'No. Subsidy amounts, slabs, and disbursement timelines - including any PM Surya Ghar 2.0 updates for 2027 - are determined solely by official government notifications, DISCOM feasibility, and portal verification. We assist with accurate documentation and process guidance.',
  },
  {
    question: 'How does Satya Solar Solution assist Lucknow homeowners?',
    answer:
      'We conduct your physical roof assessment, recommend an appropriately sized On-Grid or Hybrid system, guide you through national portal registration steps, and handle compliant installation, net-metering coordination, and commissioning.',
  },
];

export const GENERAL_FAQS = [
  {
    question: 'Which areas does Satya Solar Solution serve?',
    answer:
      'Our primary market is Lucknow, Uttar Pradesh, and surrounding regions, supporting residential, commercial, industrial, agricultural, and government solar requirements.',
  },
  {
    question: 'Does installing solar guarantee a ₹0 electricity bill?',
    answer:
      'No. Actual electricity bills and savings depend on electricity consumption, system capacity, tariffs, applicable net-metering regulations, weather, and fixed utility charges. Zero billing is not guaranteed.',
  },
  {
    question: 'What is the difference between On-Grid, Off-Grid, and Hybrid solar?',
    answer:
      'On-Grid systems connect directly to the utility grid without batteries and export surplus daytime power via net metering. Off-Grid systems run independently using battery storage. Hybrid systems combine utility grid connectivity with battery backup.',
  },
  {
    question: 'How much roof space is required for a rooftop solar system?',
    answer:
      'Typically, around 80 to 100 sq. ft. of shadow-free rooftop area is needed per kW of solar capacity, depending on module wattage and mounting structure layout.',
  },
  {
    question: 'What maintenance does a solar plant require after installation?',
    answer:
      'Solar systems require periodic module surface cleaning, inverter health checks, and electrical connection inspections. Satya Solar Solution offers dedicated preventive maintenance and support tracking.',
  },
  {
    question: 'How do I book a free solar site visit in Lucknow?',
    answer:
      'You can submit our online consultation form, call +91 9889285285, or message us on WhatsApp at +91 9889285285 to schedule a complimentary site assessment.',
  },
];

export interface BrandPartnerEntry {
  id: string;
  name: string;
  logo: string;
  category: string;
  specialty: string;
}

export const BRAND_COLLABORATORS: BrandPartnerEntry[] = [
  {
    id: 'tata-power-solar',
    name: 'Tata Power Solaroof',
    logo: '/images/partners/tata-power-solar.png',
    category: 'Tier-1 Solar OEM',
    specialty: 'High-efficiency rooftop solar modules and turnkey residential & commercial kits.',
  },
  {
    id: 'waaree',
    name: 'Waaree Solar',
    logo: '/images/partners/waaree.png',
    category: 'Solar PV Modules',
    specialty: 'ALMM-listed Mono-PERC and TOPCon bifacial DCR panels engineered for Indian climate.',
  },
  {
    id: 'adani-solar',
    name: 'Adani Solar',
    logo: '/images/partners/adani-solar.png',
    category: 'Solar PV Modules',
    specialty: 'High-wattage monocrystalline and DCR modules eligible under central subsidy slabs.',
  },
  {
    id: 'renewsys',
    name: 'RenewSys',
    logo: '/images/partners/renewsys.png',
    category: 'Solar PV Modules',
    specialty: 'Indian-manufactured PV modules engineered with high-durability encapsulants.',
  },
  {
    id: 'polycab',
    name: 'Polycab Solar',
    logo: '/images/partners/polycab.png',
    category: 'Inverters & DC/AC Cabling',
    specialty: 'Grid-tied solar inverters and UV-stabilized DC/AC solar cabling infrastructure.',
  },
  {
    id: 'utl-solar',
    name: 'UTL Solar',
    logo: '/images/partners/utl-solar.png',
    category: 'Solar Inverters & Batteries',
    specialty: 'MPPT hybrid solar inverters, rMPPT PCUs, and tubular solar battery systems.',
  },
  {
    id: 'luminous-energy',
    name: 'Luminous Energy',
    logo: '/images/partners/luminous-energy.png',
    category: 'Hybrid & Storage Systems',
    specialty: 'On-grid, hybrid inverters, and reliable home/commercial energy backup banks.',
  },
  {
    id: 'novasys',
    name: 'Novasys Solar',
    logo: '/images/partners/novasys.png',
    category: 'Solar PV Modules',
    specialty: 'High-efficiency poly and mono-PERC solar PV modules for residential & industrial arrays.',
  },
  {
    id: 'apl-apollo',
    name: 'APL Apollo',
    logo: '/images/partners/apl-apollo.png',
    category: 'Mounting Structures',
    specialty: 'Corrosion-resistant galvanized structural steel pipes for wind-rated rooftop frames.',
  },
  {
    id: 'microtek',
    name: 'Microtek',
    logo: '/images/partners/microtek.png',
    category: 'Power Conditioning',
    specialty: 'Off-grid & hybrid solar power conditioning units and deep-cycle solar batteries.',
  },
  {
    id: 'havells',
    name: 'Havells',
    logo: '/images/partners/havells.png',
    category: 'Switchgear & Protection',
    specialty: 'BIS-certified ACDB/DCDB switchgear, surge protection, earthing, and solar inverters.',
  },
];

export const INSTITUTIONAL_PARTNERS: BrandPartnerEntry[] = [
  {
    id: 'upneda',
    name: 'UPNEDA — Uttar Pradesh New & Renewable Energy Development Agency',
    logo: '/images/partners/upneda.png',
    category: 'State Nodal Agency',
    specialty: 'Uttar Pradesh state renewable energy policy, net-metering, and empanelled subsidy compliance.',
  },
  {
    id: 'mnre',
    name: 'Ministry of New and Renewable Energy (MNRE)',
    logo: '/images/partners/mnre.png',
    category: 'Central Government',
    specialty: 'National PM Surya Ghar: Muft Bijli Yojana framework, ALMM quality standards, and DBT norms.',
  },
  {
    id: 'msme',
    name: 'MSME — Micro, Small & Medium Enterprises',
    logo: '/images/partners/msme.png',
    category: 'Enterprise Registration',
    specialty: 'Registered Indian MSME enterprise supporting transparent commercial and residential execution.',
  },
];

export interface PartnerCategoryProgram {
  id: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const FINANCE_PARTNERS: PartnerCategoryProgram[] = [
  {
    id: 'jansamarth-psu-banks',
    tag: 'PM Surya Ghar Portal Financing',
    title: 'JanSamarth & Public-Sector Bank Desks',
    summary:
      'End-to-end paperwork coordination for collateral-free residential rooftop solar loans linked with the national JanSamarth portal and major public-sector banks.',
    highlights: [
      'Up to 3 kW collateral-free residential solar loan documentation assistance',
      'Aligned with PM Surya Ghar subsidy disbursement schedules',
      'Guidance on KYC, electricity bill, and quotation submission',
    ],
  },
  {
    id: 'easy-emi-residential',
    tag: 'Homeowner EMI Facilitation',
    title: 'Low-Interest & Easy Monthly EMI Options',
    summary:
      'Flexible consumer installment structuring so Lucknow homeowners can offset monthly EMI outflows directly against reduced UPPCL electricity bills.',
    highlights: [
      'Minimal down-payment planning matched to household savings',
      'Quick eligibility screening before site commissioning',
      'Transparent cost breakup with zero hidden processing surprises',
    ],
  },
  {
    id: 'commercial-msme-finance',
    tag: 'Business & Industrial Credit',
    title: 'Commercial, MSME & Institutional Solar Finance',
    summary:
      'Project report and ROI preparation supporting capital expenditure loans for factories, hospitals, schools, hotels, and MSMEs across Uttar Pradesh.',
    highlights: [
      'Cash-flow and payback modeling for bank credit appraisal',
      'Accelerated depreciation & tax benefit documentation readiness',
      'Support for 10 kW to MW-scale commercial project proposals',
    ],
  },
];

export const WORKING_PARTNERS: PartnerCategoryProgram[] = [
  {
    id: 'discom-utility-liaison',
    tag: 'Utility & Regulatory Execution',
    title: 'UPNEDA & DISCOM (UPPCL / MVVNL) Coordination',
    summary:
      'Seamless handling of technical feasibility checks, bidirectional net-meter installation, inspection sign-offs, and subsidy portal uploads across Lucknow and nearby districts.',
    highlights: [
      'Accurate Single Line Diagrams (SLD) and DCR module serial verification',
      'Timely follow-up for bidirectional net-metering activation',
      'Full adherence to CEA safety and earthing regulations',
    ],
  },
  {
    id: 'epc-installation-crews',
    tag: 'On-Ground Engineering Teams',
    title: 'Certified Civil, Mounting & Electrical Working Crews',
    summary:
      'Trained structural fabricators, solar PV technicians, and licensed electrical teams executing weather-proof installations with neat conduit routing.',
    highlights: [
      'Site-specific wind-load and shadow-free structure fabrication',
      'DC string protection, lightning arresters, and chemical earthing',
      'Thorough post-installation testing and homeowner handover',
    ],
  },
  {
    id: 'channel-service-associates',
    tag: 'Regional Network & Support',
    title: 'Channel Sales & Preventive Maintenance Associates',
    summary:
      'Trusted local channel associates, roof surveyors, and periodic maintenance teams extending rapid response across Lucknow and surrounding Uttar Pradesh regions.',
    highlights: [
      'Local 24–48 hour rooftop survey scheduling across Lucknow',
      'Preventive module cleaning and inverter health check support',
      'Open collaboration model via our Channel Partner program',
    ],
  },
];

