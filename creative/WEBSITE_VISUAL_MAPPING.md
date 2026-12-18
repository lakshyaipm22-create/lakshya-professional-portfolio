# Website visual mapping

Exact mapping of content to visual. "Current site" means the deployed portfolio. Items marked *new* need a small code change after you supply the images.

| Image | Page | Section | Adjacent content | Desktop | Mobile | Motion |
|---|---|---|---|---|---|---|
| H1 `hero-portrait.png` | Home | Hero: name, tagline, CV button | Establish a confident, approachable professional in the first 10 seconds. Replaces the LJ monogram. | Right column, 380 px wide, subtle parallax and tilt | Above the name, 60 percent width, no parallax | Gentle parallax, tilt on hover |
| K1 `season1-keyart.png` | Home | Journey section, Season 1 header | Netflix-style season poster for Season 1: the foundations years. | Left 40 percent of the season header, static | Full width above the first timeline entry | Fade in on scroll |
| K2 `season2-keyart.png` | Home | Journey section, Season 2 header | Matching poster for Season 2, visibly a step up in seniority. | Left 40 percent of the season header, static | Full width above the first Season 2 entry | Fade in on scroll |
| I1 `iift-study.png` | Home | Journey, Season 1 entry 'Joined IIFT Kakinada' | Show the analytical foundation of the BBA in Business Analytics. | Right of the text, 5:4 crop | Below the text, full width | Slow zoom on scroll |
| I2 `iift-campus-walk.png` | Home | Journey, Season 1 (2022 to 2025) | Give the student years a natural, unposed moment. | Wide strip under the Season 1 header | Hidden on mobile | Static |
| C1 `catalytics-analytics.png` | Case study: Catalytics Datum | Work samples / Methodology | Communicate hands-on data analysis, not decoration. | Right column, 4:3 | Full width above Work samples | Static |
| R1 `reach-mentorship.png` | Case study: Reach Career Mentoring | Business context | Convey mentorship, inclusion and social impact with dignity. | Right column, 4:3 | Full width after the context paragraph | Static |
| N1 `healthcare-research.png` | Case study: 180 Degrees Consulting (NAFC) | Methodology | Show healthcare-sector research and strategy work without implying a client site visit. | Right column, 4:3 | Full width above the approach steps | Static |
| M1 `scmhrd-case-room.png` | Home | Journey, Season 2 entry 'MBA (Finance)' | Represent the management-school chapter: cases, teams, presentations. | Right of the text, 5:4 crop | Below the text, full width | Slow zoom on scroll |
| Q1 `quest-financial-model.png` | Case study: Private capital raising | Methodology: Benchmark and valuation | Valuation and financial modelling: the strongest visual on the site. | Right column sticky, 4:5 | Full width above the approach steps | Subtle parallax |
| Q2 `quest-financial-statements.png` | Case study: Private capital raising | Responsibilities | Company research and financial statement analysis. | Left column, 4:3 (alternates sides) | Full width | Static |
| Q3 `quest-investor-screening.png` | Case study: Private capital raising | Methodology: Target | Investor screening and market research. | Right column | Full width | Static |
| Q4 `quest-pitch-preparation.png` | Case study: Private capital raising | Deliverables | Building investor presentations and collateral. | Left column | Full width | Static |
| Q5 `quest-presenting.png` | Case study: Private capital raising | Investor calls support | Presenting analysis in a conference room. | Full-width band | Full width | Static |
| Q6 `quest-corporate-environment.png` | Home | IB room header band | Set the corporate environment at the top of the IB room. | Full-width 21:9 band behind the heading | 16:9 band, heading below | Slow horizontal parallax |
| F1 `cfa-study.png` | Case study: CFA Buddy / Home credentials | Context | Continuous learning: CFA Level I study and research. | Right column, 4:3 | Full width | Static |
| L1 `leadership-addressing.png` | Case study: FMA President | Context | Leadership and communication in front of an audience. | Full-width band | Full width | Slow zoom |
| L2 `leadership-team.png` | Case study: FMA President | Responsibilities | Coordinating a team and an event. | Left column, 4:3 | Full width | Static |
| S1 `sport-cricket.png` | Home | Beyond the boardroom: cricket card | Cricket: the longest-running sport in the story. | Card background, 4:3 | Card background, 4:3 | Subtle zoom on hover |
| S2 `sport-volleyball.png` | Home | Beyond the boardroom: volleyball card | Volleyball: national-level competitor (finalist). | Card background, 4:3 | Card background, 4:3 | Subtle zoom on hover |
| S3 `sport-badminton.png` | Home | Beyond the boardroom: Aikyam card | Badminton: Aikyam Winter 2023 champion (cricket and badminton). | Card background, 4:3 | Card background, 4:3 | Subtle zoom on hover |
| S4 `sport-training.png` | Home | Beyond the boardroom header band | Discipline: early-morning training. | Wide band behind the heading | 16:9 band | Slow parallax |
| S5 `sport-celebration.png` | Home | Beyond the boardroom: Aikyam card (alternative) | Celebrating a tournament win (Aikyam Winter 2023, cricket and badminton). | Card background | Card background | Static |
| A1 `about-portrait.png` | Home | About strip below the hero | The person behind the CV: warm, relaxed, approachable. | Left column, 4:5 | Above the text, 60 percent width | Static |
| A2 `about-library.png` | Home | About strip | Curiosity and reading. | Right column, 4:3 | Hidden on mobile | Static |
| A3 `about-city-walk.png` | Home | About strip | Ambition and movement. | Wide band | 16:9 band | Slow parallax |
| CT1 `contact-skyline.png` | Home | Contact section background | A quiet, forward-looking closing image. | Full-bleed 21:9 behind the heading | 16:9 band behind the heading | Slow zoom on scroll |

## Where the site needs a code change (done by me once images arrive)

1. **Home hero:** swap the LJ monogram for `hero-portrait.png` (already supported through `photo` in `src/data/profile.ts`).
2. **Journey:** split into *new* Season 1 and Season 2 headers using the two poster images (the deployed site has one flat timeline).
3. **About strip:** *new* short section between the hero and the rows (the deployed site has no About section).
4. **Case studies:** add an optional `image` slot beside Business context, Methodology and Deliverables so images sit next to the text they illustrate.
5. **Beyond the boardroom:** sport cards get a photo background.
6. **Contact:** full-bleed skyline band.
7. Every avatar image gets the caption "Illustrative visual" and `loading="lazy"`, explicit width and height, and WebP/AVIF conversion.
