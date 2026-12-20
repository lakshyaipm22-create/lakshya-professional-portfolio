import type { OrgLogo } from './data/logos'
/** Logo chips: same white rounded chip as the case-competition cards, sized to the logo's shape. */
export function OrgLogos({ logos, className = '' }: { logos: OrgLogo[]; className?: string }) {
  return (
    <span className={`org-logos ${className}`}>
      {logos.map((l) => <span key={l.src} className="logo-chip org-chip"><img src={l.src} alt={l.alt} loading="lazy" /></span>)}
    </span>
  )
}
