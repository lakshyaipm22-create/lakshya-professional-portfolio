export interface Skill { n: string; e?: string }
export interface SkillCat { id: string; label: string; blurb: string; skills: Skill[] }
/** `e` = where the skill is used on this site. Only set it when a case page states it. */
export const SKILL_CATS: SkillCat[] = [
  { id: 'ib', label: 'Investment Banking', blurb: 'Fundraising workstreams from research to investor targeting.', skills: [
    { n: 'Capital Raising', e: 'Three PE mandates' }, { n: 'Investor Screening', e: '120+ investors screened' }, { n: 'Pitchbook Preparation', e: '50+ pages of collateral' },
    { n: 'Trading Comparables', e: '10+ peers benchmarked' }, { n: 'Peer Benchmarking', e: 'IB mandates, CG Power' }, { n: 'Investor Memorandum Drafting', e: '~15 pages on one mandate' },
    { n: 'Market-Share Analysis', e: 'PM-KUSUM Component B' }, { n: 'Incentive Scheme Research', e: 'PLI, interest subvention' },
    { n: 'Precedent Transactions' }, { n: 'Crunchbase', e: 'Investor screening' }, { n: 'Tracxn', e: 'Investor screening' } ] },
  { id: 'cf', label: 'Corporate Finance', blurb: 'Capital structure, planning and cost of capital.', skills: [
    { n: 'Corporate Finance' }, { n: 'Financial Planning' }, { n: 'WACC and CAPM', e: 'CG Power DCF' }, { n: 'Financial Forecasting', e: 'Tata Motors, Sun Pharma, CG Power' },
    { n: 'Free Cash Flow Projection', e: 'Tata Motors, Sun Pharma' }, { n: 'Budget Management', e: 'FMA, 180DC' }, { n: 'Sensitivity and Scenario Analysis', e: 'WACC x growth grid, CG Power' } ] },
  { id: 'fm', label: 'Financial Modelling', blurb: 'Models in Excel, built to be audited.', skills: [
    { n: 'Financial Modelling (Excel)', e: 'DCF models, IB workbooks' }, { n: 'Three-Statement Modelling', e: 'Tata Motors, Sun Pharma' }, { n: 'DCF Valuation', e: 'Tata Motors, Sun Pharma, CG Power, Fintrinsic' },
    { n: 'Segment Build-up Forecast', e: 'CG Power' }, { n: 'Sensitivity Tables', e: '25 outcomes, CG Power; Fintrinsic matrix' }, { n: 'Model Review', e: 'Existing models, IB mandates' },
    { n: 'LBO Modelling' }, { n: 'Merger Modelling (Accretion / Dilution)' }, { n: 'VBA / Excel Macros' }, { n: 'Solver and Goal Seek' }, { n: 'What-If Analysis' } ] },
  { id: 'val', label: 'Valuation', blurb: 'Intrinsic and relative methods, with their limits stated.', skills: [
    { n: 'DCF Valuation', e: 'Fintrinsic DCF workbench' }, { n: 'Comparable Company Analysis', e: 'Forward multiples, CG Power; Fintrinsic comps' }, { n: 'Precedent Transactions' }, { n: 'Sum-of-the-Parts Valuation', e: 'CG Power' },
    { n: 'Enterprise Valuation', e: 'Tata Motors, Sun Pharma' }, { n: 'WACC and CAPM' }, { n: 'Regression Beta', e: 'vs Nifty 500, CG Power' },
    { n: 'Terminal Value Analysis', e: 'Tata Motors, Sun Pharma' }, { n: 'Blended Target Price', e: '30/40/30 weighting, CG Power' } ] },
  { id: 'er', label: 'Equity Research', blurb: 'Business, ratios and earnings quality in one view.', skills: [
    { n: 'Financial Statement Analysis', e: 'Tata Motors, Sun Pharma' }, { n: 'Financial Ratio Analysis', e: 'Five-year ratios, CG Power; Fintrinsic ratio lab' }, { n: 'DuPont', e: 'CG Power' }, { n: 'Altman Z', e: 'CG Power, Fintrinsic' },
    { n: 'Beneish M', e: 'CG Power' }, { n: 'Piotroski F', e: 'CG Power, Fintrinsic' }, { n: 'Industry Analysis', e: 'CG Power' }, { n: 'Research Report Writing', e: '22-page CG Power report' },
    { n: 'S&P Capital IQ', e: 'IB internship' }, { n: 'Bloomberg Terminal', e: 'IB internship' }, { n: 'LSEG Workspace', e: 'CG Power' }, { n: 'Koyfin', e: 'IB internship' },
    { n: 'Screener.in', e: 'CG Power, IB internship' }, { n: 'TradingView', e: 'IB internship' }, { n: 'TIKR' } ] },
  { id: 'da', label: 'Data Analytics', blurb: 'From messy data to decisions.', skills: [
    { n: 'Exploratory Data Analysis', e: '1.2 lakh+ records' }, { n: 'Data Cleaning and Quality Checks', e: 'Automated, Catalytics' }, { n: 'Statistical and Correlation Analysis', e: 'Catalytics' },
    { n: 'Time-Series Analysis', e: 'EMH paper' }, { n: 'Data Visualisation', e: 'Power BI, Fintrinsic heatmaps' }, { n: 'Dashboard Development', e: '10+ dashboards' },
    { n: 'Financial Data Analysis', e: 'Fintrinsic, 9,000+ companies' }, { n: 'Market Sizing', e: 'Reach, USA client' }, { n: 'Survey Research', e: 'Capital Investus' },
    { n: 'Trade Data Research', e: 'TradeMap, Tridge' }, { n: 'Data Automation', e: 'Python, n8n, Power Automate' }, { n: 'AI-assisted Research and Analysis' } ] },
  { id: 'pg', label: 'Programming', blurb: 'Python and SQL for analysis; TypeScript for products.', skills: [
    { n: 'Python', e: 'Catalytics, EMH paper, Fintrinsic' }, { n: 'Pandas', e: 'Fintrinsic' }, { n: 'NumPy' }, { n: 'Matplotlib' }, { n: 'Seaborn' }, { n: 'Jupyter Notebook', e: 'Catalytics' },
    { n: 'SQL' }, { n: 'MySQL' }, { n: 'R' }, { n: 'TypeScript', e: 'CFA Buddy, Fintrinsic' }, { n: 'Next.js and React', e: 'CFA Buddy, Fintrinsic' }, { n: 'FastAPI', e: 'Fintrinsic' },
    { n: 'yfinance', e: 'Fintrinsic' }, { n: 'Prisma and Zod', e: 'CFA Buddy' }, { n: 'OpenAI API', e: 'CFA Buddy' }, { n: 'Automated Testing', e: 'Vitest, Playwright, CFA Buddy' },
    { n: 'Git / GitHub', e: 'This portfolio' } ] },
  { id: 'ai', label: 'AI and Product Building', blurb: 'I specify the finance and direct AI agents to build it. Two live products show it.', skills: [
    { n: 'Directing AI coding agents', e: 'Fintrinsic, CFA Buddy' }, { n: 'Product specification', e: 'Fintrinsic, CFA Buddy' }, { n: 'Valuation logic specification', e: 'Fintrinsic DCF and comps' },
    { n: 'Traceable, rule-based analytics', e: 'Fintrinsic research summary' }, { n: 'Learning and revision design', e: 'CFA Buddy, spaced repetition' }, { n: 'AI answer explanations', e: 'CFA Buddy, OpenAI API' },
    { n: 'Reviewing and testing agent output', e: 'CFA Buddy, 39 test files' }, { n: 'Shipping live products', e: 'Fintrinsic, CFA Buddy' }, { n: 'AI-assisted Research and Analysis' }, { n: 'Kiro IDE', e: 'Fintrinsic' }, { n: 'Claude Code' }, { n: 'Cursor' } ] },
  { id: 'bi', label: 'Business Intelligence', blurb: 'Dashboards that answer a question.', skills: [
    { n: 'Microsoft Power BI', e: 'Client dashboards' }, { n: 'Power BI DAX', e: 'IB dashboards' }, { n: 'Sales Analytics', e: '8,702 sales records' },
    { n: 'Market-Intelligence Dashboards', e: 'Solar-pump segment' }, { n: 'Tableau' }, { n: 'Power Query' }, { n: 'Power Pivot' }, { n: 'Google Sheets' } ] },
  { id: 'st', label: 'Statistical Analysis', blurb: 'Tests and models for time-series and relationships.', skills: [
    { n: 'Regression and Forecasting', e: 'Regression beta, CG Power' }, { n: 'Variance ratio tests', e: 'EMH paper' }, { n: 'Correlation analysis', e: 'Catalytics' },
    { n: 'Descriptive Statistics', e: 'Skewness, kurtosis, EMH paper' }, { n: 'Normality Testing', e: 'Jarque-Bera, EMH paper' }, { n: 'Hypothesis Testing', e: '5% significance, EMH paper' },
    { n: 'Log-Return Analysis', e: 'EMH paper' }, { n: 'IBM SPSS' }, { n: 'RapidMiner' }, { n: 'Altair AI Studio' } ] },
  { id: 'pt', label: 'Tools and Delivery', blurb: 'Communication, delivery and automation.', skills: [
    { n: 'Microsoft PowerPoint', e: 'Pitchbooks, CG Power deck' }, { n: 'Microsoft Excel (Advanced)', e: 'Every finance project' }, { n: 'Project Management', e: '3-member team, 180DC' },
    { n: 'Event Management', e: 'FMA President' }, { n: 'Kiro IDE', e: 'Fintrinsic' }, { n: 'Canva' }, { n: 'Figma' }, { n: 'Notion' }, { n: 'Obsidian' }, { n: 'Make' }, { n: 'Zapier' }, { n: 'n8n' },
    { n: 'Claude Code' }, { n: 'Cursor' } ] },
]
