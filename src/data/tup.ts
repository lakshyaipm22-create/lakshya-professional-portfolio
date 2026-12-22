/**
 * Content for the dedicated TUP page (#/competition/tup).
 * Result facts (2026, 21,000+ registrations, third position via the People's Choice Award, National Finalist) come from items.ts.
 * The pitch content is taken from the finals deck of the idea presented, BioBloom
 * (source: BioBloom_SCMHRD_Finals_compressed.pdf, 10 slides). Figures are the deck's own claims and projections,
 * reproduced as presented and not independently verified. The deck names no individual team members, so none are listed.
 */
export const TUP_HASH = '#/competition/tup'
/** Item ids whose card should open the TUP page instead of the detail dialog. */
export const TUP_ITEM_IDS = ['reliance']

export const TUP_PHOTOS = [
  { src: './tup/stage.jpg', w: 892, h: 666, alt: 'On stage at Reliance TUP: the team holding The Ultimate People\'s Choice board, beside Reliance representatives' },
  { src: './tup/selfie.jpg', w: 540, h: 405, alt: 'Selfie with the People\'s Choice trophy at the Reliance TUP event' },
]

export interface PitchBlock { title: string; items: string[] }
export interface PitchTable { caption: string; head: string[]; rows: string[][] }
export interface PitchSection {
  id: string
  label: string
  /** Deck slide this section summarises. */
  slide: string
  headline: string
  stats?: { v: string; l: string }[]
  blocks?: PitchBlock[]
  table?: PitchTable
  note?: string
}

export const TUP_IDEA = {
  name: 'BioBloom',
  line: 'Remove algae from urban water bodies, and sell it on as biomass.',
  summary:
    'BioBloom, the idea presented at the finals, tackles two problems at once: algal overgrowth that degrades lakes, ponds and industrial water bodies, and India\'s biomass demand, which far exceeds supply.',
}

export const TUP_PITCH: PitchSection[] = [
  {
    id: 'problem',
    label: 'Problem',
    slide: 'Slides 1 and 2',
    headline: 'Algae is ruining water bodies, and it is also an unused resource.',
    stats: [
      { v: '69,000', l: 'polluted water bodies in India' },
      { v: '3x', l: 'rise in India\'s eutrophication since 2000' },
      { v: 'Up to 90%', l: 'cut in dissolved oxygen from algal blooms' },
      { v: '15 to 25%', l: 'lower crop yields for affected farmers' },
    ],
    blocks: [
      { title: 'Two problem statements', items: ['Across lakes, ponds and industrial water bodies, algae overgrowth degrades water quality and ecosystems.', 'India\'s biomass demand far exceeds supply, so algal waste is a missed opportunity to convert into valuable biomass.'] },
      { title: 'Who is affected', items: ['Bangalore spends about ₹90 crore a month pumping Cauvery water and buys water at ₹32/KL while local lakes lie unused.', '37+ million Indians fall ill from polluted water every year, with an economic burden of $8.7 billion a year in healthcare cost.', 'One hectare of polluted lake produces methane equal to about 50 cars a year, and methane is 25 times more potent than CO2.'] },
      { title: 'Why we cannot ignore it', items: ['Algal blooms breed drug-resistant bacteria, risking a new health crisis.', 'Toxins travel 1.5 km in the air and can damage lungs.', 'Dead lakes lose their cooling effect and raise urban temperatures by 2 to 4 °C.', 'Chronic exposure to algal blooms is linked to ALS and Alzheimer\'s.'] },
      { title: 'Case study: Jakkur Lake vs Bellandur Lake, Bangalore', items: ['Jakkur, a healthy lake: higher real estate value, and societies command a ₹12,000+ per sq ft premium.', 'Bellandur, a polluted lake: toxic froth, fires and smell, a devaluation of about 25% and long-term capital stagnation.'] },
    ],
    table: {
      caption: 'Urban wetland lost over 30 years, as charted in the deck',
      head: ['City', 'Wetland lost'],
      rows: [['South Delhi', '97%'], ['Chennai', '85%'], ['Mumbai', '71%'], ['Bangalore', '56%'], ['Hyderabad', '55%']],
    },
    note: 'The deck also compares water pollution damage of $80 billion with a defence budget of $81 billion, and maps nine major coastal algae hotspots in India.',
  },
  {
    id: 'research',
    label: 'Field research',
    slide: 'Slide 2',
    headline: 'Three site visits in and around Pune shaped where to start.',
    blocks: [
      { title: 'Pinewood Golf Club, Pune', items: ['₹2 to 2.5 lakh per cleaning cycle, four cycles a year.', 'About 200 tons of algae a year from just one site, thrown away.', 'Pain points: foul smell, poor customer experience, waste dumping.', 'The manager showed high interest in an automated machine that extracts algae without draining the pond.'] },
      { title: 'MIDC Water Treatment Plant, Hinjewadi, Pune', items: ['Weekly bleaching is used to kill algae, not to remove it.', 'Removed algae is discarded as waste because there is no recovery mechanism.', 'Existing systems are reactive and chemical-heavy, not preventive or regenerative.'] },
      { title: 'Pimpri Chinchwad Municipal Corporation, Pune', items: ['Bleaching powder (TCL) is used to kill algae temporarily.', 'Algae management is split across several departments, so ownership is fragmented and innovation is slow.', 'Regulatory pressure creates forced demand for algae and stagnant-water solutions on private land.'] },
    ],
    note: 'Conclusion in the deck: municipal bodies manage algae reactively, so the initial focus is on private operators with direct incentives.',
  },
  {
    id: 'solution',
    label: 'Solution',
    slide: 'Slide 3',
    headline: 'Monitor the water, extract the algae, sell it as a resource.',
    blocks: [
      { title: '1. Smart water monitoring', items: ['Real-time water quality tracking with IoT sensors and AI analytics.', 'Detects an algae bloom before visible damage occurs.', 'Helps cities act before water turns toxic and saves lakhs in clean-up and chemical treatment.'] },
      { title: '2. Smart algae extraction', items: ['Efficient removal of algae from affected water bodies.', 'Reduces the impact on tourism, fisheries and agriculture.', 'Cuts foul smell, toxins and public health risk, and restores water quality quickly and safely.'] },
      { title: '3. Bio-circular marketplace', items: ['Sells extracted algae to fertiliser and biofuel companies.', 'Adds revenue and carbon credit potential.', 'Turns waste algae into revenue instead of landfill, and lowers municipal disposal costs.'] },
      { title: 'Vision and mission', items: ['Vision: to be the world\'s leading force in transforming lake ecosystems through innovative, nature-positive technology.', 'Mission: to restore clean water, protect ecosystems and create sustainable value for communities through innovative algae management.'] },
      { title: 'Product prototype components', items: ['Algae detection sensor, buoyancy ring and alert for water return.', 'Water intake (suction) system and filtration system.', 'Algae collection chamber and a power system for sensors and battery.'] },
    ],
    table: {
      caption: 'Market size as stated in the deck',
      head: ['Level', 'Basis', 'Size'],
      rows: [
        ['TAM, total addressable', '69,485 urban water bodies (Jal Shakti census 2023) × ₹25 lakh average annual service fee', '₹17,371 crore a year'],
        ['SAM, serviceable available', 'Top 8 metro cities, about 2,500 critical lakes × ₹50 lakh (higher Tier-1 budget)', '₹1,250 crore'],
        ['SOM, serviceable obtainable', 'Year 3 target: 50 lakes in Bangalore and Chennai, starting with Bellandur and pilot sites, plus biomass revenue from algae sales', '₹25 to 30 crore'],
      ],
    },
  },
  {
    id: 'model',
    label: 'Business model',
    slide: 'Slide 4',
    headline: 'A business model canvas built around services plus biomass sales.',
    blocks: [
      { title: 'Value proposition', items: ['Removes tonnes of algae with automated, cost-efficient harvesting.', 'Reduces lake odour and improves water quality within a short span of time.', 'Converts 100% of collected biomass into bio-products with revenue recovery.'] },
      { title: 'Customer segments', items: ['Municipalities and water treatment plants, fisheries and aquaculture businesses.', 'Tourism and recreational industries, agricultural enterprises, private lake and pond owners.', 'Research institutions, industrial facilities, government agencies and environmental organisations.'] },
      { title: 'Revenue streams', items: ['Platform-as-a-service (B2G), extraction services (B2B and B2G).', 'Biomass sales (B2B), CSR and sponsorships.'] },
      { title: 'Channels and relationships', items: ['Direct sales force, government e-Marketplace (GeM) and tenders, digital dashboard, strategic partnerships and a biomass logistics network.', 'Before-and-after water quality analytics, monthly algae tonnage reports, real-time client dashboards and annual renewal with impact KPIs.'] },
      { title: 'Key partners, activities and resources', items: ['Partners: environmental engineering firms, aquacultural farmers, lake restoration NGOs, municipalities and Jal boards, pollution control boards, CSR departments, bioplastic makers, biochar buyers.', 'Activities: R&D and product fabrication, autonomous swarm deployment, biomass collection and logistics, real-time water quality monitoring, fleet maintenance, B2G tender bidding.', 'Resources: autonomous bot fleet, proprietary AI and algorithms, IoT and cloud infrastructure, biomass processing units.'] },
      { title: 'Benefits stated in the deck', items: ['Boosts dissolved oxygen by about 30% and reduces algal blooms by 40 to 70% within 2 to 4 weeks.', 'Cuts mosquito breeding risk by about 60% and revives local fisheries.', 'SDGs impacted: 13 Climate Action, 12 Responsible Consumption and Production, 14 Life Below Water, 6 Clean Water and Sanitation, 3 Good Health and Well-being.'] },
    ],
  },
  {
    id: 'gtm',
    label: 'Go-to-market',
    slide: 'Slides 5 and 6',
    headline: 'Win private sites first, then CSR and smart cities, then municipal scale.',
    blocks: [
      { title: 'Attention to action', items: ['Attention: "Your lake isn\'t dying, it\'s warning you", shown with drone shots and resident complaints.', 'Interest: show what they lose if they ignore it, such as property value drop, fish mortality and regulatory penalties.', 'Desire: "Your lake can turn blue again in 30 to 60 days."', 'Action: book a 30-day pilot with a free water-quality assessment and visible results.'] },
      { title: 'Marketing campaigns', items: ['Campaign 1, Lake of the Month: a monthly spotlight on one restored water body with before-and-after visuals.', 'Campaign 2, BioBloom Heroes: monthly recognition of workers, volunteers, fishers and eco-clubs.', 'Tagline: "Jal ko Jeevan Do!"'] },
    ],
    table: {
      caption: 'Phase-wise growth plan',
      head: ['Phase', 'Primary customers', 'Why them'],
      rows: [
        ['Phase 1, 0 to 18 months', 'Private townships and RWAs, industrial effluent lagoons, aqua farms, golf courses', 'Direct ROI, visible impact, no tender cycles, good for case studies and validation'],
        ['Phase 2, 18 to 36 months', 'Corporate CSR units, smart cities, lake authorities', 'They want measurable ESG impact and have dedicated budgets for water bodies'],
        ['Phase 3, 36 to 60 months', 'Municipal scale, state water boards', 'Tender-backed 3 to 5 year AMCs; the largest recurring revenue once the model is proven'],
      ],
    },
  },
  {
    id: 'market',
    label: 'Biomass market',
    slide: 'Slides 1 and 7',
    headline: 'Biomass demand is growing faster than supply, and wet algae fits what plants need.',
    stats: [
      { v: '~100,000', l: 'tonnes/day biomass demand' },
      { v: '~7,000', l: 'tonnes/day actual supply' },
      { v: '~₹32,000 cr', l: 'expected Indian biomass market by FY31 (US$3.86B)' },
      { v: '10% CAGR', l: 'anticipated market growth' },
    ],
    blocks: [
      { title: 'Demand and supply', items: ['India aims for 5 to 7% biomass co-firing in thermal power plants by 2030.', 'Installed biomass power capacity is about 10.2 GW, against a potential of 18 GW.', 'Existing biomass such as crop residue and municipal solid waste is seasonal and decentralised.'] },
      { title: 'Who buys wet biomass', items: ['CBG and biogas plants, which prioritise volume and moisture.', 'HTL and advanced biofuel plants, where no drying is needed.', 'Composting, as a secondary route.'] },
      { title: 'Industry trends', items: ['Large corporates are making long-term biomass investments. Reliance is already developing RCAT-HTL, suitable for wet biomass streams such as algae, sludge and organic wet waste.', 'In November 2025, PRESPL signed an MoU with ORSL, a waste-valorisation and bioenergy solutions firm, to jointly develop bio-gas and CBG projects across India.'] },
      { title: 'BioBloom\'s role: the urban aggregator', items: ['Aggregates urban algae from lakes and ponds.', 'Supplies reliable wet slurry to HTL and CBG pilots.', 'Creates dual value: clean-up and energy.'] },
    ],
  },
  {
    id: 'financials',
    label: 'Financials',
    slide: 'Slides 8 and 9',
    headline: 'Projected EBIT turns positive in year 3, with a positive NPV at a 12% discount rate.',
    stats: [
      { v: '₹69.3 lakh', l: 'year 1 revenue (projected)' },
      { v: '₹20.2 crore', l: 'year 5 revenue (projected)' },
      { v: '~40 months', l: 'payback period per machine, or about 3 years 4 months' },
      { v: '₹159 crore', l: 'total NPV at 12% (1,59,15,62,626)' },
    ],
    blocks: [
      { title: 'Revenue model, year 1', items: ['Monitoring and extraction revenue of ₹56,16,000 and biomass monetisation of ₹13,15,200, which together equal the ₹69,31,200 shown as year 1 revenue in the projections.', 'Pricing: monitoring ₹3,000 plus cleaning ₹6,000 per acre a month, assuming six cycles a year; algae sold at ₹4 per kg.', 'Effort-based pricing uses an Extraction Difficulty Index of biomass thickness, accessibility and safety, assumed at 2.'] },
      { title: 'Unit economics', items: ['Revenue per machine ₹4,62,080, cost per machine ₹2,46,000, contribution per machine ₹2,16,080.', 'Machinery for 15 units costs ₹22,50,000 and annual opex is ₹14,40,000, a total of ₹36,90,000.'] },
      { title: 'Assumptions', items: ['Average revenue per lake grows 15% a year, operating expenses 6% a year.', 'Lake growth accelerates from year 4 onward, supported by government and institutional tenders.', 'Each machine has a useful life of five years. R&D falls after year 1, then rises 6% a year.'] },
    ],
    table: {
      caption: 'Five-year projection, ₹ (revenue and EBIT as in the deck)',
      head: ['', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Targeted lakes', '15', '30', '50', '120', '250'],
        ['Revenue', '69,31,200', '1,59,41,760', '3,05,55,040', '8,43,31,910', '20,20,45,202'],
        ['Gross profit', '32,41,200', '1,22,51,760', '2,56,35,040', '6,71,11,910', '17,00,65,202'],
        ['EBIT', '-1,01,58,800', '-5,78,240', '1,20,17,640', '5,26,58,106', '15,47,22,874'],
      ],
    },
    note: 'These are the deck\'s projections, not results. The deck\'s revenue-model slide also prints a total annual revenue of ₹89,04,000 and a fixed-cost figure that do not match its own components, so those two figures are not repeated here.',
  },
  {
    id: 'impact',
    label: 'Green impact',
    slide: 'Slide 10',
    headline: 'Planet, people and profit, framed as a triple bottom line.',
    stats: [
      { v: '3,00,000 kg', l: 'algae removed a year (projected)' },
      { v: '40 to 70%', l: 'water quality improvement (projected)' },
      { v: '24/7', l: 'IoT monitoring for 15 lakes' },
      { v: '₹50 to 90 lakh', l: 'algae biomass value created (projected)' },
    ],
    blocks: [
      { title: 'Planet', items: ['Restore polluted water bodies into vibrant aquatic ecosystems.', 'Active carbon sequestration as algae absorbs CO2 while it grows.', 'Generate renewable, low-carbon algal biofuels, and recycle wastewater and CO2 streams as inputs.'] },
      { title: 'People', items: ['Reduce health risks by removing toxic algal blooms from public water bodies.', 'Turn odour-emitting lakes into pleasant urban spaces and build community engagement through awareness programmes.', 'Commit to safe working conditions.'] },
      { title: 'Profit', items: ['Dual revenue streams from high-demand biofuels and bio-fertilisers.', 'A zero-waste, circular economy model where waste becomes a resource.', 'A scalable business that delivers long-term economic growth.'] },
      { title: 'Focused SDGs', items: ['SDG 13 climate action, SDG 11 sustainable cities, SDG 6 clean water, SDG 12 responsible consumption, SDG 14 life below water, SDG 7 clean energy, SDG 3 good health.'] },
    ],
    note: 'The deck states its impact numbers are projections based on standard lake sizes of 5 to 10 acres, moderate to heavy algal load and a 15-machine deployment.',
  },
]
