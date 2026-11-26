/**
 * Aurelia Statistical Office (ASO) — Canonical National & Regional Dataset (2016–2026)
 * All figures are locally bundled static series with zero external network dependencies.
 */

export const INSTITUTION = {
  name: 'Aurelia Statistical Office',
  abbr: 'ASO',
  motto: 'Official Statistics for Public Policy & Civic Transparency',
  edition: 'Statistical Bulletin · Release Cycle 2026-Q3',
  lastUpdated: '2026-11-26',
  nextRelease: '2026-12-10 · Labour Productivity Flash (Q3)',
  baseYear: '2021 = 100 (Chain-Linked Volume)',
};

export const RELEASE_TICKER = [
  { date: '2026-11-26', code: 'ASO-NA-Q3', title: 'Quarterly National Accounts: Real GDP +2.5% YoY', tag: 'Published' },
  { date: '2026-11-19', code: 'ASO-CPI-10', title: 'Consumer Price Index (Oct): Headline 2.0% YoY', tag: 'Published' },
  { date: '2026-11-12', code: 'ASO-LFS-Q3', title: 'Labour Force Survey: ILO Unemployment 3.8%', tag: 'Published' },
  { date: '2026-11-05', code: 'ASO-NRG-Q3', title: 'Grid & Renewables Monitor: Clean Share 77.4%', tag: 'Published' },
  { date: '2026-12-10', code: 'ASO-PRD-Q3', title: 'Multi-Factor Productivity Estimate (Q3)', tag: 'Scheduled' },
  { date: '2026-12-18', code: 'ASO-POP-26', title: 'Mid-Year Population & Migration Reconciliation', tag: 'Scheduled' },
];

export const TOPICS = [
  { id: 'overview', label: 'Overview', short: 'All Domains', summary: 'Cross-domain macroeconomic, price, labour, demographic, and clean-energy synthesis.' },
  { id: 'economy', label: 'Economy & GDP', short: 'National Accounts', summary: 'Chain-linked real GDP growth, gross value added, capital formation, and public debt ratios.' },
  { id: 'inflation', label: 'Inflation & Prices', short: 'CPI & Core', summary: 'Consumer Price Index (COICOP 2018), core inflation excluding energy/food, and basket weights.' },
  { id: 'labour', label: 'Labour Market', short: 'Employment', summary: 'ILO unemployment rate, prime-age participation, real wage growth, and regional vacancies.' },
  { id: 'demographics', label: 'Demographics', short: 'Population', summary: 'Resident population structure by 10-year age cohort, dependency ratio, and regional density.' },
  { id: 'energy', label: 'Energy & Net Zero', short: 'Clean Power', summary: 'Electricity generation mix, clean power share, grid intensity, and renewable capacity.' },
];

export const HORIZONS = [
  { id: '1Y', label: '1Y', quarters: 4, description: 'Last 4 quarters (2025 Q4 – 2026 Q3)' },
  { id: '5Y', label: '5Y', quarters: 20, description: '5-year window (2021 Q4 – 2026 Q3)' },
  { id: '10Y', label: '10Y', quarters: 40, description: '10-year window (2016 Q4 – 2026 Q3)' },
  { id: 'all', label: 'All 2016–2026', quarters: 43, description: 'Full archive (2016 Q1 – 2026 Q3)' },
];

// 43 quarterly periods: 2016 Q1 through 2026 Q3
export const QUARTERS = [
  '2016 Q1', '2016 Q2', '2016 Q3', '2016 Q4',
  '2017 Q1', '2017 Q2', '2017 Q3', '2017 Q4',
  '2018 Q1', '2018 Q2', '2018 Q3', '2018 Q4',
  '2019 Q1', '2019 Q2', '2019 Q3', '2019 Q4',
  '2020 Q1', '2020 Q2', '2020 Q3', '2020 Q4',
  '2021 Q1', '2021 Q2', '2021 Q3', '2021 Q4',
  '2022 Q1', '2022 Q2', '2022 Q3', '2022 Q4',
  '2023 Q1', '2023 Q2', '2023 Q3', '2023 Q4',
  '2024 Q1', '2024 Q2', '2024 Q3', '2024 Q4',
  '2025 Q1', '2025 Q2', '2025 Q3', '2025 Q4',
  '2026 Q1', '2026 Q2', '2026 Q3',
];

// National quarterly series aligned to QUARTERS (length 43)
// Final values at 2026 Q3 match exact headline KPI figures:
// Real GDP Growth: +2.5%, CPI Inflation: 2.0%, ILO Unemployment: 3.8%,
// Population: 60.50M, Debt-to-GDP: 80.7%, Clean Power Share: 77.4%
export const NATIONAL_SERIES = {
  gdpGrowth: [
    2.1, 2.0, 2.2, 2.3,
    2.4, 2.5, 2.4, 2.6,
    2.3, 2.2, 2.1, 1.9,
    1.8, 1.7, 1.8, 1.6,
    -1.8, -8.4, -4.1, -2.2,
    0.8, 5.6, 4.9, 4.2,
    3.1, 2.4, 1.9, 1.4,
    1.2, 1.3, 1.5, 1.7,
    1.9, 2.0, 2.1, 2.2,
    2.2, 2.3, 2.2, 2.3,
    2.4, 2.4, 2.5,
  ],
  cpiInflation: [
    1.4, 1.5, 1.6, 1.8,
    1.9, 2.0, 2.1, 2.2,
    2.1, 2.2, 2.0, 1.9,
    1.8, 1.7, 1.6, 1.5,
    1.3, 0.8, 0.9, 1.1,
    1.6, 2.3, 3.1, 4.2,
    5.4, 6.8, 7.6, 7.1,
    5.9, 4.8, 3.9, 3.3,
    2.9, 2.6, 2.4, 2.4,
    2.3, 2.2, 2.4, 2.2,
    2.1, 2.0, 2.0,
  ],
  unemployment: [
    5.2, 5.1, 5.0, 4.9,
    4.8, 4.7, 4.6, 4.5,
    4.4, 4.3, 4.3, 4.2,
    4.1, 4.1, 4.0, 4.0,
    4.5, 5.9, 5.6, 5.3,
    5.0, 4.7, 4.5, 4.3,
    4.1, 4.0, 3.9, 4.0,
    4.1, 4.2, 4.1, 4.1,
    4.0, 4.0, 4.0, 3.9,
    4.0, 3.9, 4.0, 3.9,
    3.9, 3.9, 3.8,
  ],
  populationM: [
    57.42, 57.50, 57.58, 57.66,
    57.74, 57.82, 57.90, 57.98,
    58.06, 58.14, 58.22, 58.30,
    58.38, 58.46, 58.54, 58.62,
    58.68, 58.71, 58.75, 58.80,
    58.87, 58.95, 59.04, 59.13,
    59.22, 59.31, 59.40, 59.48,
    59.56, 59.64, 59.72, 59.80,
    59.88, 59.95, 60.02, 60.09,
    60.16, 60.22, 60.25, 60.31,
    60.37, 60.44, 60.50,
  ],
  debtToGdp: [
    74.2, 74.5, 74.8, 75.0,
    74.7, 74.4, 74.0, 73.6,
    73.2, 72.9, 72.5, 72.1,
    71.8, 71.5, 71.3, 71.1,
    73.8, 82.6, 85.4, 86.9,
    87.4, 86.2, 85.5, 84.9,
    84.4, 84.0, 83.7, 83.4,
    83.1, 82.9, 82.6, 82.4,
    82.2, 82.0, 81.9, 81.8,
    81.8, 81.7, 81.8, 81.5,
    81.2, 81.0, 80.7,
  ],
  cleanPower: [
    44.2, 45.6, 46.1, 47.4,
    48.8, 50.1, 51.0, 52.3,
    53.5, 54.8, 55.9, 57.1,
    58.2, 59.4, 60.3, 61.5,
    62.8, 64.1, 63.9, 64.6,
    65.2, 66.0, 66.4, 67.3,
    68.1, 69.0, 69.5, 70.2,
    70.9, 71.6, 72.1, 72.8,
    73.2, 73.6, 73.4, 73.5,
    73.6, 73.8, 73.6, 74.7,
    75.5, 76.2, 77.4,
  ],
};

export const KPI_DEFINITIONS = [
  {
    id: 'gdpGrowth',
    topic: 'economy',
    label: 'Real GDP Growth',
    unit: '%',
    signed: true,
    decimals: 1,
    yoyLabel: '+0.3 pp YoY',
    qoqLabel: '+0.1 pp QoQ',
    yoyDir: 'up',
    color: '#0f4c81',
    period: '2026 Q3 (YoY)',
    code: 'ASO-NA-Q3',
    methodologyId: 'meth-gdp',
  },
  {
    id: 'cpiInflation',
    topic: 'inflation',
    label: 'CPI Inflation',
    unit: '%',
    signed: false,
    decimals: 1,
    yoyLabel: '-0.4 pp YoY',
    qoqLabel: '0.0 pp QoQ',
    yoyDir: 'down',
    color: '#b45309',
    period: '2026 Q3 (12m)',
    code: 'ASO-CPI-10',
    methodologyId: 'meth-cpi',
  },
  {
    id: 'unemployment',
    topic: 'labour',
    label: 'ILO Unemployment',
    unit: '%',
    signed: false,
    decimals: 1,
    yoyLabel: '-0.2 pp YoY',
    qoqLabel: '-0.1 pp QoQ',
    yoyDir: 'down',
    color: '#0d7a5f',
    period: '2026 Q3 (SA)',
    code: 'ASO-LFS-Q3',
    methodologyId: 'meth-lfs',
  },
  {
    id: 'populationM',
    topic: 'demographics',
    label: 'Population',
    unit: 'M',
    signed: false,
    decimals: 2,
    yoyLabel: '+0.41% YoY',
    qoqLabel: '+60k QoQ',
    yoyDir: 'up',
    color: '#4338ca',
    period: 'Mid-2026 Est.',
    code: 'ASO-POP-26',
    methodologyId: 'meth-pop',
  },
  {
    id: 'debtToGdp',
    topic: 'economy',
    label: 'Debt-to-GDP',
    unit: '%',
    signed: false,
    decimals: 1,
    yoyLabel: '-1.1 pp YoY',
    qoqLabel: '-0.3 pp QoQ',
    yoyDir: 'down',
    color: '#7c2d12',
    period: '2026 Q3 (Gross)',
    code: 'ASO-FIS-Q3',
    methodologyId: 'meth-debt',
  },
  {
    id: 'cleanPower',
    topic: 'energy',
    label: 'Clean Power Share',
    unit: '%',
    signed: false,
    decimals: 1,
    yoyLabel: '+3.8 pp YoY',
    qoqLabel: '+1.2 pp QoQ',
    yoyDir: 'up',
    color: '#047857',
    period: '2026 Q3 (Grid)',
    code: 'ASO-NRG-Q3',
    methodologyId: 'meth-nrg',
  },
];

// 12 Territories of Aurelia (sum of populationM = 60.50M)
export const TERRITORIES = [
  {
    id: 'northmarch',
    code: 'NMC',
    name: 'Northmarch',
    macroArea: 'Northern Highlands',
    hex: { col: 1, row: 0 },
    gdpGrowth: 2.1,
    cpiInflation: 1.9,
    unemployment: 4.1,
    populationM: 3.12,
    debtToGdp: 78.4,
    cleanPower: 91.2,
    medianAge: 42.8,
    gvaPerCapita: 46200,
    ageShift: 0.08,
  },
  {
    id: 'calderia',
    code: 'CAL',
    name: 'Calderia',
    macroArea: 'Northern Highlands',
    hex: { col: 2, row: 0 },
    gdpGrowth: 2.4,
    cpiInflation: 1.8,
    unemployment: 3.6,
    populationM: 4.18,
    debtToGdp: 76.9,
    cleanPower: 88.6,
    medianAge: 41.2,
    gvaPerCapita: 49800,
    ageShift: 0.04,
  },
  {
    id: 'solis-coast',
    code: 'SLC',
    name: 'Solis Coast',
    macroArea: 'Eastern Seaboard',
    hex: { col: 3, row: 0 },
    gdpGrowth: 2.8,
    cpiInflation: 2.1,
    unemployment: 3.9,
    populationM: 4.85,
    debtToGdp: 79.5,
    cleanPower: 84.1,
    medianAge: 43.5,
    gvaPerCapita: 51400,
    ageShift: 0.11,
  },
  {
    id: 'westgate',
    code: 'WGT',
    name: 'Westgate',
    macroArea: 'Atlantic Corridor',
    hex: { col: 0, row: 1 },
    gdpGrowth: 2.2,
    cpiInflation: 2.0,
    unemployment: 4.3,
    populationM: 3.94,
    debtToGdp: 82.1,
    cleanPower: 79.5,
    medianAge: 40.9,
    gvaPerCapita: 45100,
    ageShift: 0.02,
  },
  {
    id: 'aurelia-metro',
    code: 'AUR',
    name: 'Aurelia Metro',
    macroArea: 'Capital Basin',
    hex: { col: 1, row: 1 },
    gdpGrowth: 3.1,
    cpiInflation: 2.3,
    unemployment: 3.3,
    populationM: 9.84,
    debtToGdp: 74.2,
    cleanPower: 71.8,
    medianAge: 36.4,
    gvaPerCapita: 71200,
    ageShift: -0.14,
  },
  {
    id: 'midhaven',
    code: 'MID',
    name: 'Midhaven',
    macroArea: 'Central Plains',
    hex: { col: 2, row: 1 },
    gdpGrowth: 2.3,
    cpiInflation: 1.9,
    unemployment: 3.7,
    populationM: 5.42,
    debtToGdp: 81.3,
    cleanPower: 74.6,
    medianAge: 40.1,
    gvaPerCapita: 48600,
    ageShift: -0.01,
  },
  {
    id: 'veridian',
    code: 'VER',
    name: 'Veridian Valley',
    macroArea: 'Central Plains',
    hex: { col: 3, row: 1 },
    gdpGrowth: 2.6,
    cpiInflation: 2.0,
    unemployment: 3.5,
    populationM: 5.10,
    debtToGdp: 79.0,
    cleanPower: 80.4,
    medianAge: 39.2,
    gvaPerCapita: 53900,
    ageShift: -0.04,
  },
  {
    id: 'ironridge',
    code: 'IRN',
    name: 'Ironridge',
    macroArea: 'Industrial Belt',
    hex: { col: 0, row: 2 },
    gdpGrowth: 1.9,
    cpiInflation: 1.8,
    unemployment: 4.5,
    populationM: 4.36,
    debtToGdp: 84.8,
    cleanPower: 66.2,
    medianAge: 41.8,
    gvaPerCapita: 43700,
    ageShift: 0.05,
  },
  {
    id: 'halcyon',
    code: 'HAL',
    name: 'Halcyon Bay',
    macroArea: 'Southern Peninsula',
    hex: { col: 1, row: 2 },
    gdpGrowth: 2.5,
    cpiInflation: 2.1,
    unemployment: 3.8,
    populationM: 5.68,
    debtToGdp: 81.6,
    cleanPower: 76.9,
    medianAge: 40.4,
    gvaPerCapita: 50300,
    ageShift: 0.0,
  },
  {
    id: 'silverford',
    code: 'SLV',
    name: 'Silverford',
    macroArea: 'Southern Peninsula',
    hex: { col: 2, row: 2 },
    gdpGrowth: 2.7,
    cpiInflation: 2.0,
    unemployment: 3.4,
    populationM: 5.21,
    debtToGdp: 77.8,
    cleanPower: 75.3,
    medianAge: 38.7,
    gvaPerCapita: 55100,
    ageShift: -0.06,
  },
  {
    id: 'eastreach',
    code: 'EST',
    name: 'Eastreach',
    macroArea: 'Eastern Seaboard',
    hex: { col: 3, row: 2 },
    gdpGrowth: 2.3,
    cpiInflation: 1.9,
    unemployment: 4.0,
    populationM: 4.92,
    debtToGdp: 82.4,
    cleanPower: 82.0,
    medianAge: 42.1,
    gvaPerCapita: 47900,
    ageShift: 0.06,
  },
  {
    id: 'auris-isles',
    code: 'AIS',
    name: 'Auris Isles',
    macroArea: 'Maritime Territory',
    hex: { col: 1, row: 3 },
    gdpGrowth: 2.0,
    cpiInflation: 2.2,
    unemployment: 4.2,
    populationM: 3.88,
    debtToGdp: 83.2,
    cleanPower: 89.4,
    medianAge: 44.1,
    gvaPerCapita: 44800,
    ageShift: 0.13,
  },
];

// National population pyramid (thousands, sums to 60,500k = 60.50M)
export const NATIONAL_PYRAMID = [
  { band: '0–9', male: 3090, female: 2940 },
  { band: '10–19', male: 3340, female: 3180 },
  { band: '20–29', male: 3820, female: 3690 },
  { band: '30–39', male: 4210, female: 4140 },
  { band: '40–49', male: 4060, female: 4090 },
  { band: '50–59', male: 3980, female: 4120 },
  { band: '60–69', male: 3420, female: 3680 },
  { band: '70–79', male: 2410, female: 2790 },
  { band: '80+', male: 1460, female: 2080 },
];

// CPI Basket (COICOP 2018 weights sum to 100.0%, weighted contribution sums to 2.00 pp)
export const CPI_BASKET = [
  { code: '04', label: 'Housing, Water & Fuels', weight: 24.5, rate: 2.4, contribution: 0.59 },
  { code: '01', label: 'Food & Non-Alcoholic Bev.', weight: 16.8, rate: 2.1, contribution: 0.35 },
  { code: '07', label: 'Transport & Mobility', weight: 13.4, rate: 1.1, contribution: 0.15 },
  { code: '09', label: 'Recreation & Culture', weight: 11.2, rate: 2.2, contribution: 0.25 },
  { code: '11', label: 'Restaurants & Hotels', weight: 9.6, rate: 3.1, contribution: 0.30 },
  { code: '06', label: 'Health & Medical Care', weight: 7.5, rate: 2.4, contribution: 0.18 },
  { code: '03', label: 'Clothing & Footwear', weight: 5.8, rate: 0.7, contribution: 0.04 },
  { code: '08', label: 'Communications & Digital', weight: 11.2, rate: 1.25, contribution: 0.14 },
];

// Clean Power & Generation Mix (Clean sources sum to 77.4%)
export const ENERGY_MIX = [
  { id: 'wind', label: 'Offshore & Onshore Wind', share: 31.8, yoy: '+2.4 pp', clean: true, color: '#0f766e' },
  { id: 'nuclear', label: 'Nuclear Baseload', share: 19.6, yoy: '+0.2 pp', clean: true, color: '#0f4c81' },
  { id: 'solar', label: 'Utility & Rooftop Solar', share: 15.2, yoy: '+1.5 pp', clean: true, color: '#ca8a04' },
  { id: 'hydro', label: 'Hydro & Pumped Storage', share: 10.8, yoy: '-0.3 pp', clean: true, color: '#0369a1' },
  { id: 'gas', label: 'Natural Gas (CCGT)', share: 18.4, yoy: '-2.9 pp', clean: false, color: '#9a3412' },
  { id: 'bio', label: 'Biomass & Peaking', share: 4.2, yoy: '-0.9 pp', clean: false, color: '#64748b' },
];

export const STATISTICAL_RELEASES = [
  {
    code: 'ASO-NA-2026-Q3',
    title: 'Quarterly National Accounts: GDP & Expenditure',
    topic: 'Economy & GDP',
    topicId: 'economy',
    period: '2026 Q3',
    published: '2026-11-26',
    status: 'Published',
    records: 4320,
    headlineValue: '+2.5% YoY',
    methodologyId: 'meth-gdp',
    summary: 'Chain-linked GDP expanded 0.6% QoQ and 2.5% YoY, led by business investment and clean-tech exports.',
  },
  {
    code: 'ASO-CPI-2026-10',
    title: 'Consumer Price Index & Core Inflation Bulletin',
    topic: 'Inflation & Prices',
    topicId: 'inflation',
    period: 'Oct 2026',
    published: '2026-11-19',
    status: 'Published',
    records: 18650,
    headlineValue: '2.0% YoY',
    methodologyId: 'meth-cpi',
    summary: 'Headline CPI held steady at 2.0% target; core inflation excluding energy & food eased to 2.1%.',
  },
  {
    code: 'ASO-LFS-2026-Q3',
    title: 'Labour Force Survey & Earnings Indicators',
    topic: 'Labour Market',
    topicId: 'labour',
    period: '2026 Q3',
    published: '2026-11-12',
    status: 'Published',
    records: 94200,
    headlineValue: '3.8% ILO',
    methodologyId: 'meth-lfs',
    summary: 'Unemployment declined 0.2 pp YoY to 3.8%, with prime-age (25–54) employment reaching 83.4%.',
  },
  {
    code: 'ASO-NRG-2026-Q3',
    title: 'Electricity Grid & Net-Zero Generation Accounts',
    topic: 'Energy & Net Zero',
    topicId: 'energy',
    period: '2026 Q3',
    published: '2026-11-05',
    status: 'Published',
    records: 6180,
    headlineValue: '77.4% Clean',
    methodologyId: 'meth-nrg',
    summary: 'Low-carbon generation supplied 77.4% of domestic electricity demand, lowering grid intensity to 94 gCO2/kWh.',
  },
  {
    code: 'ASO-FIS-2026-Q3',
    title: 'Public Sector Finance & Maastricht Debt Bulletin',
    topic: 'Economy & GDP',
    topicId: 'economy',
    period: '2026 Q3',
    published: '2026-10-30',
    status: 'Published',
    records: 2940,
    headlineValue: '80.7% GDP',
    methodologyId: 'meth-debt',
    summary: 'General government gross debt moderated to 80.7% of nominal GDP, down 1.1 pp from 2025 Q3.',
  },
  {
    code: 'ASO-POP-2026-M06',
    title: 'Mid-Year Resident Population & Age Structure',
    topic: 'Demographics',
    topicId: 'demographics',
    period: '2026 Mid',
    published: '2026-10-18',
    status: 'Published',
    records: 12480,
    headlineValue: '60.50M',
    methodologyId: 'meth-pop',
    summary: 'Resident population rose 250,000 (+0.41%) over twelve months across all 12 territories.',
  },
  {
    code: 'ASO-REG-2026-Q3',
    title: 'Regional Gross Value Added & Household Income',
    topic: 'Economy & GDP',
    topicId: 'economy',
    period: '2026 Q3',
    published: '2026-10-14',
    status: 'Provisional',
    records: 5760,
    headlineValue: '12 Territories',
    methodologyId: 'meth-gdp',
    summary: 'Aurelia Metro (+3.1%) and Solis Coast (+2.8%) recorded the fastest real regional GVA expansion.',
  },
  {
    code: 'ASO-PPI-2026-10',
    title: 'Producer Price Index: Manufacturing & Services',
    topic: 'Inflation & Prices',
    topicId: 'inflation',
    period: 'Oct 2026',
    published: '2026-10-08',
    status: 'Published',
    records: 7340,
    headlineValue: '1.4% YoY',
    methodologyId: 'meth-cpi',
    summary: 'Factory-gate output prices rose 1.4% YoY as industrial electricity costs eased on higher wind output.',
  },
  {
    code: 'ASO-VAC-2026-Q3',
    title: 'Job Vacancies & Sectoral Skill Shortages',
    topic: 'Labour Market',
    topicId: 'labour',
    period: '2026 Q3',
    published: '2026-10-02',
    status: 'Published',
    records: 3890,
    headlineValue: '2.7% Rate',
    methodologyId: 'meth-lfs',
    summary: 'Vacancy ratio stabilized at 2.7 jobs per 100 filled posts, concentrated in grid engineering and healthcare.',
  },
  {
    code: 'ASO-TRD-2026-Q3',
    title: 'Balance of Payments & Goods/Services Trade',
    topic: 'Economy & GDP',
    topicId: 'economy',
    period: '2026 Q3',
    published: '2026-09-25',
    status: 'Published',
    records: 4110,
    headlineValue: '+1.3% GDP',
    methodologyId: 'meth-gdp',
    summary: 'Current account posted a surplus of 1.3% of GDP, supported by digital services and turbine exports.',
  },
  {
    code: 'ASO-FER-2026-Q2',
    title: 'Vital Statistics: Births, Mortality & Life Expectancy',
    topic: 'Demographics',
    topicId: 'demographics',
    period: '2026 Q2',
    published: '2026-09-12',
    status: 'Provisional',
    records: 6420,
    headlineValue: '82.6 yrs',
    methodologyId: 'meth-pop',
    summary: 'Period life expectancy at birth reached 82.6 years; old-age dependency ratio stands at 29.4%.',
  },
  {
    code: 'ASO-EVG-2026-Q3',
    title: 'Transport Electrification & Industrial Emissions',
    topic: 'Energy & Net Zero',
    topicId: 'energy',
    period: '2026 Q3',
    published: '2026-09-04',
    status: 'Published',
    records: 3250,
    headlineValue: '-6.8% CO2',
    methodologyId: 'meth-nrg',
    summary: 'Territorial greenhouse gas emissions declined 6.8% YoY on power-sector decarbonisation and heat pumps.',
  },
];

export const METHODOLOGIES = {
  'meth-gdp': {
    id: 'meth-gdp',
    title: 'National Accounts & Real GDP (SNA 2008 / ESA 2010)',
    code: 'ASO-METH-01',
    standard: 'UN SNA 2008 / Chain-Linked Laspeyres Volume (2021 = 100)',
    frequency: 'Quarterly, seasonally adjusted via X-13ARIMA-SEATS',
    coverage: 'All 12 territories; reconciled across output, income, and expenditure approaches.',
    notes: 'Preliminary estimates are published at T+42 days and reconciled in the T+85 comprehensive national accounts release. Regional GVA follows a bottom-up establishment register.',
  },
  'meth-cpi': {
    id: 'meth-cpi',
    title: 'Consumer Price Index (COICOP 2018)',
    code: 'ASO-METH-02',
    standard: 'COICOP 2018 Basket, annually chain-linked each January',
    frequency: 'Monthly price collection (18,650+ quotes & scanner feeds)',
    coverage: 'Private resident households across urban and rural strata in all 12 territories.',
    notes: 'Weights reflect prior-year Household Budget Survey expenditure shares. Quality adjustments use hedonic regressions for electronics, vehicles, and telecommunications.',
  },
  'meth-lfs': {
    id: 'meth-lfs',
    title: 'Labour Force Survey (ILO Resolution I)',
    code: 'ASO-METH-03',
    standard: 'ILO 19th ICLS Labour Underutilization Framework',
    frequency: 'Continuous rolling quarterly sample of 94,200 adults (15+)',
    coverage: 'Civilian non-institutional population; seasonally adjusted headline unemployment.',
    notes: 'Individuals are classified as unemployed if without work during the reference week, actively seeking work in the prior four weeks, and available to start within two weeks.',
  },
  'meth-pop': {
    id: 'meth-pop',
    title: 'Demographic Accounts & Population Register',
    code: 'ASO-METH-04',
    standard: 'UN Principles & Recommendations for Population & Housing Censuses',
    frequency: 'Quarterly administrative cohort-component projection',
    coverage: 'Usually resident population (12-month residence criterion) across 12 territories.',
    notes: 'Cohort projections combine civil vital registration (births and deaths) with municipal residence transfers and international border-crossings administrative records.',
  },
  'meth-debt': {
    id: 'meth-debt',
    title: 'General Government Gross Debt (Maastricht Definition)',
    code: 'ASO-METH-05',
    standard: 'IMF GFSM 2014 / ESA 2010 Excessive Deficit Procedure',
    frequency: 'Quarterly consolidated central, regional, and social security funds',
    coverage: 'Nominal face value of currency/deposits, debt securities, and loans.',
    notes: 'Intra-governmental holdings are consolidated out. Ratio denominator uses rolling four-quarter nominal GDP at current market prices.',
  },
  'meth-nrg': {
    id: 'meth-nrg',
    title: 'Electricity Grid & Net-Zero Generation Telemetry',
    code: 'ASO-METH-06',
    standard: 'IEA / UN IRES Energy Balances (MWh metered output)',
    frequency: 'Quarterly settlement reconciliation of 15-minute SCADA meters',
    coverage: 'Transmission-connected generators plus estimated embedded rooftop solar PV.',
    notes: 'Clean Power Share sums wind, solar PV, hydro/pumped storage, and nuclear baseload divided by total net domestic electricity generation.',
  },
};

/**
 * Derive regional quarterly series cleanly from the national baseline and territory profile.
 */
export function getTerritoryProfile(regionId) {
  if (!regionId || regionId === 'all') {
    return {
      id: 'all',
      code: 'NAT',
      name: 'National (All 12 Territories)',
      macroArea: 'Aurelia Sovereign Federation',
      isNational: true,
      latest: {
        gdpGrowth: NATIONAL_SERIES.gdpGrowth.at(-1),
        cpiInflation: NATIONAL_SERIES.cpiInflation.at(-1),
        unemployment: NATIONAL_SERIES.unemployment.at(-1),
        populationM: NATIONAL_SERIES.populationM.at(-1),
        debtToGdp: NATIONAL_SERIES.debtToGdp.at(-1),
        cleanPower: NATIONAL_SERIES.cleanPower.at(-1),
      },
      medianAge: 40.3,
      gvaPerCapita: 52400,
      ageShift: 0,
    };
  }
  const found = TERRITORIES.find((t) => t.id === regionId);
  if (!found) return getTerritoryProfile('all');
  return {
    ...found,
    isNational: false,
    latest: {
      gdpGrowth: found.gdpGrowth,
      cpiInflation: found.cpiInflation,
      unemployment: found.unemployment,
      populationM: found.populationM,
      debtToGdp: found.debtToGdp,
      cleanPower: found.cleanPower,
    },
  };
}

/**
 * Return quarterly series sliced to horizon and adjusted for selected territory.
 */
export function getSeriesForSelection(regionId, horizonId) {
  const horizon = HORIZONS.find((h) => h.id === horizonId) ?? HORIZONS[3];
  const count = horizon.quarters;
  const start = QUARTERS.length - count;
  const labels = QUARTERS.slice(start);
  const profile = getTerritoryProfile(regionId);

  const adjust = (arr, key) => {
    const slice = arr.slice(start);
    if (profile.isNational) return slice;
    const natEnd = arr.at(-1);
    const regEnd = profile.latest[key];
    if (key === 'populationM') {
      const ratio = regEnd / natEnd;
      return slice.map((v) => Number((v * ratio).toFixed(2)));
    }
    const delta = regEnd - natEnd;
    return slice.map((v, idx) => {
      // Smoothly converge from historical spread to exact current regional figure
      const weight = 0.65 + (0.35 * idx) / Math.max(1, slice.length - 1);
      const val = v + delta * weight;
      return Number(Math.max(key === 'cleanPower' ? 5 : -12, Math.min(key === 'cleanPower' ? 99.5 : 120, val)).toFixed(1));
    });
  };

  return {
    labels,
    horizon,
    profile,
    series: {
      gdpGrowth: adjust(NATIONAL_SERIES.gdpGrowth, 'gdpGrowth'),
      cpiInflation: adjust(NATIONAL_SERIES.cpiInflation, 'cpiInflation'),
      unemployment: adjust(NATIONAL_SERIES.unemployment, 'unemployment'),
      populationM: adjust(NATIONAL_SERIES.populationM, 'populationM'),
      debtToGdp: adjust(NATIONAL_SERIES.debtToGdp, 'debtToGdp'),
      cleanPower: adjust(NATIONAL_SERIES.cleanPower, 'cleanPower'),
    },
  };
}

/**
 * Compute regional/national population pyramid bands.
 */
export function getPyramidForTerritory(regionId) {
  const profile = getTerritoryProfile(regionId);
  if (profile.isNational) return NATIONAL_PYRAMID;
  const scale = profile.latest.populationM / 60.50;
  const shift = profile.ageShift || 0;
  return NATIONAL_PYRAMID.map((row, idx) => {
    // Younger bands decrease and older bands increase when ageShift > 0
    const ageFactor = 1 + shift * ((idx - 4) / 4);
    return {
      band: row.band,
      male: Math.round(row.male * scale * ageFactor),
      female: Math.round(row.female * scale * ageFactor),
    };
  });
}

/**
 * Compute CPI basket adjusted for regional inflation delta.
 */
export function getCpiBasketForTerritory(regionId) {
  const profile = getTerritoryProfile(regionId);
  if (profile.isNational) return CPI_BASKET;
  const delta = profile.latest.cpiInflation - 2.0;
  return CPI_BASKET.map((item) => {
    const rate = Number(Math.max(0.1, item.rate + delta).toFixed(2));
    const contribution = Number(((item.weight * rate) / 100).toFixed(2));
    return { ...item, rate, contribution };
  });
}

/**
 * Compute Clean Energy mix adjusted so clean sources sum to territory cleanPower share.
 */
export function getEnergyMixForTerritory(regionId) {
  const profile = getTerritoryProfile(regionId);
  if (profile.isNational) return ENERGY_MIX;
  const targetClean = profile.latest.cleanPower;
  const baseClean = 77.4;
  const baseFossil = 22.6;
  const targetFossil = Number((100 - targetClean).toFixed(1));

  return ENERGY_MIX.map((item) => {
    const share = item.clean
      ? Number(((item.share / baseClean) * targetClean).toFixed(1))
      : Number(((item.share / baseFossil) * targetFossil).toFixed(1));
    return { ...item, share };
  });
}
