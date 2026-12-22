/** Single source of truth for contact facts and site-wide switches. Edit here, not in components. */
export const SITE = {
  name: 'Lakshya Jain',
  tagline: 'Finance | Investment Banking | Strategy | Analytics',
  intro:
    'MBA Finance candidate at SCMHRD Pune with a Business Analytics background. I build valuation models, benchmark peers, screen investors and turn research into investor-ready material.',
  city: 'Pune, India',
  phone: { display: '+91 95304 87455', tel: '+919530487455' },
  linkedin: 'https://www.linkedin.com/in/lakshya-jain-scmhrd/',
  emails: {
    primary: 'melakshyajain007@gmail.com',
    institute: 'lakshyajain_mba2025@scmhrd.edu',
  },
  /** Leave empty until a real URL is supplied. Hidden everywhere while empty. */
  github: '',
  /** Put a portrait at public/photo.jpg and set this to './photo.jpg'. Empty shows the monogram. */
  photo: './photo.jpeg',
  /** Transparent cut-out of the portrait for the hero. */
  photoCutout: './photo-cutout.webp',
  /** Employer name is shown (Quest Profin). Client and investor names are never shown. */
  showEmployerName: true,
  availability: 'MBA completes March 2027, open to opportunities before and after',
  cv: './Lakshya_Jain_CV.pdf',
} as const

/** CFA Level I result, confirmed by the owner. Use this constant wherever the result is stated. */
export const CFA_SCORE = '1,700+ (out of 1,900 max)'

export const EMPLOYER = SITE.showEmployerName ? 'Quest Profin Advisor Pvt. Ltd.' : 'Investment Banking Advisory Firm'

export type Profile = 'ib' | 'finance' | 'consulting' | 'analytics' | 'leadership' | 'all'

export const PROFILES: { id: Profile; label: string; gate?: string; blurb: string }[] = [
  { id: 'ib', label: 'Finance & Investment Banking', gate: 'Investment Banking', blurb: 'Capital raising, DCF, trading comparables, investor screening' },
  { id: 'finance', label: 'Equity Research & Valuation', gate: 'Finance', blurb: 'Equity research, valuation, CFA, corporate finance' },
  { id: 'consulting', label: 'Consulting & Strategy', gate: 'Strategy & Consulting', blurb: 'Market sizing, go-to-market, consulting project leadership' },
  { id: 'analytics', label: 'Analytics & Technology', blurb: 'Python, SQL, Power BI, product building' },
  { id: 'leadership', label: 'Leadership & Sports', blurb: 'Teams, events, competitions, sport' },
  { id: 'all', label: 'Complete Profile', gate: 'All Access', blurb: 'Everything, in chronological weight' },
]

export const mailto = (subject = 'Introduction') =>
  `mailto:${SITE.emails.primary}?cc=${SITE.emails.institute}&subject=${encodeURIComponent(subject)}`

