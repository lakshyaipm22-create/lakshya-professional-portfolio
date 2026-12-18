export interface Skill { n: string; e?: string }
export interface SkillCat { id: string; label: string; blurb: string; skills: Skill[] }

export const SKILL_CATS: SkillCat[] = [
  { id: 'ib', label: 'Investment Banking', blurb: 'Fundraising workstreams from research to investor targeting.', skills: [
    { n: 'Capital Raising', e: 'Three PE mandates' }, { n: 'Investor Screening', e: '120+ investors screened' }, { n: 'Pitchbook Preparation', e: '50+ pages of collateral' },
    { n: 'Trading Comparables', e: '10+ peers benchmarked' }, { n: 'Precedent Transactions' }, { n: 'Peer Benchmarking' }, { n: 'Crunchbase' }, { n: 'Tracxn' } ] },
  { id: 'cf', label: 'Corporate Finance', blurb: 'Capital structure, planning and cost of capital.', skills: [
    { n: 'Corporate Finance' }, { n: 'Financial Planning' }, { n: 'WACC and CAPM', e: 'CG Power DCF' }, { n: 'Financial Forecasting' }, { n: 'Budget Management', e: 'FMA, 180DC' }, { n: 'Sensitivity and Scenario Analysis' } ] },
  { id: 'fm', label: 'Financial Modelling', blurb: 'Models in Excel, built to be audited.', skills: [
    { n: 'Financial Modelling (Excel)' }, { n: 'Three-Statement Modelling' }, { n: 'DCF Valuation', e: 'Tata Motors, Sun Pharma, CG Power' }, { n: 'LBO Modelling' }, { n: 'Merger Modelling (Accretion / Dilution)' },
    { n: 'VBA / Excel Macros' }, { n: 'Solver and Goal Seek' }, { n: 'What-If Analysis' } ] },
  { id: 'val', label: 'Valuation', blurb: 'Intrinsic and relative methods, with their limits stated.', skills: [
    { n: 'DCF Valuation' }, { n: 'Comparable Company Analysis' }, { n: 'Precedent Transactions' }, { n: 'Sum-of-the-Parts Valuation', e: 'CG Power' }, { n: 'Enterprise Valuation' }, { n: 'WACC and CAPM' } ] },
  { id: 'er', label: 'Equity Research', blurb: 'Business, ratios and earnings quality in one view.', skills: [
    { n: 'Financial Statement Analysis' }, { n: 'Financial Ratio Analysis' }, { n: 'DuPont', e: 'CG Power' }, { n: 'Altman Z', e: 'CG Power' }, { n: 'Beneish M', e: 'CG Power' }, { n: 'Piotroski F', e: 'CG Power' },
    { n: 'S&P Capital IQ' }, { n: 'Bloomberg Terminal' }, { n: 'LSEG Workspace' }, { n: 'Koyfin' }, { n: 'Screener.in' }, { n: 'TIKR' } ] },
  { id: 'da', label: 'Data Analytics', blurb: 'From messy data to decisions.', skills: [
    { n: 'Exploratory Data Analysis', e: '1.2 lakh+ records' }, { n: 'Statistical and Correlation Analysis' }, { n: 'Time-Series Analysis', e: 'EMH paper' }, { n: 'Data Visualisation' },
    { n: 'Dashboard Development', e: '10+ dashboards' }, { n: 'Financial Data Analysis' }, { n: 'Data Automation', e: 'Python, n8n, Power Automate' }, { n: 'AI-assisted Research and Analysis' } ] },
  { id: 'pg', label: 'Programming', blurb: 'Python and SQL for analysis; TypeScript for products.', skills: [
    { n: 'Python' }, { n: 'Pandas' }, { n: 'NumPy' }, { n: 'Matplotlib' }, { n: 'Seaborn' }, { n: 'Jupyter Notebook' }, { n: 'SQL' }, { n: 'MySQL' }, { n: 'R' },
    { n: 'TypeScript', e: 'CFA Buddy, Fintrinsic' }, { n: 'FastAPI', e: 'Fintrinsic' }, { n: 'Git / GitHub' } ] },
  { id: 'bi', label: 'Business Intelligence', blurb: 'Dashboards that answer a question.', skills: [
    { n: 'Microsoft Power BI', e: 'Client dashboards' }, { n: 'Power BI DAX' }, { n: 'Tableau' }, { n: 'Power Query' }, { n: 'Power Pivot' }, { n: 'Google Sheets' } ] },
  { id: 'st', label: 'Statistical Analysis', blurb: 'Tests and models for time-series and relationships.', skills: [
    { n: 'Regression and Forecasting', e: 'ARIMA, GARCH' }, { n: 'Variance ratio tests', e: 'EMH paper' }, { n: 'Correlation analysis' }, { n: 'IBM SPSS' }, { n: 'RapidMiner' }, { n: 'Altair AI Studio' } ] },
  { id: 'pt', label: 'Productivity Tools', blurb: 'Communication, design and automation.', skills: [
    { n: 'Microsoft PowerPoint' }, { n: 'Microsoft Excel (Advanced)' }, { n: 'Canva' }, { n: 'Figma' }, { n: 'Notion' }, { n: 'Obsidian' }, { n: 'Make' }, { n: 'Zapier' }, { n: 'n8n' }, { n: 'Claude Code' }, { n: 'Cursor' }, { n: 'Kiro IDE' } ] },
]
