import os, collections
from assets import A, IDENTITY, NEGATIVE, ALPHA

OUT = os.path.dirname(__file__)
W = lambda name, text: open(os.path.join(OUT, name), 'w', encoding='utf-8').write(text.strip() + '\n')
PRI = {1: 'P1 core', 2: 'P2 strong', 3: 'P3 optional'}


def prompt(a):
    t = [
        "Create ONE single image (not a collage, not a grid, no panels).",
        IDENTITY,
        f"SCENE: {a['scene']}.",
        f"CLOTHING: {a['clothes']}.",
        f"ACTIVITY AND POSE: {a['activity']}.",
        f"CAMERA AND COMPOSITION: {a['shot']}. {a['comp']}.",
        a['style'],
    ]
    if a['alpha']:
        t.append("BACKGROUND: " + ALPHA)
    t.append(f"OUTPUT: PNG, {a['size']} px, aspect ratio {a['ratio']}. Keep important content inside the central safe area so the image can be cropped for the website.")
    t.append("This image is illustrative. Do not depict real companies, clients, documents or any text that could be read as real.")
    t.append(NEGATIVE)
    return '\n\n'.join(t)


# ---------------------------------------------------------------- prompts
MASTER = f"""
## Step 0A: master identity prompt (paste first, with 4 to 8 of your real photographs attached)

```
I am attaching several real photographs of me. Study them carefully as identity references.

{IDENTITY}

Task 1: Write a short "Face and appearance card" describing what you see that must stay constant in every future image: face shape, eyes, eyebrows, nose, lips, jawline, skin tone, hairline and hair style, any distinguishing marks, usual expression. Keep it factual and neutral. I will copy this card into later prompts.

Task 2: Do not generate any other image yet. Reply only with the card and wait.
```

## Step 0B: identity reference sheet ({[a for a in A if a['id']=='K0'][0]['file']})

Paste in the same chat as 0A, with the photographs still attached.

```
{prompt([a for a in A if a['id']=='K0'][0])}
```

Use the result only to check likeness. If it does not look like you, re-run with more or clearer photographs before generating anything else.
"""

by = collections.OrderedDict()
for a in A:
    if a['id'] == 'K0': continue
    by.setdefault(a['section'], []).append(a)

body = ["# ChatGPT image prompts", "",
        "Every prompt below is complete and independent: it repeats the identity, style and negative instructions, so it works in a new chat. **Attach your real photographs to every prompt.** Do not rely on ChatGPT remembering earlier chats.", "",
        "Rules that apply to every image:", "",
        "- These are illustrative scenes, not evidence. The site captions them as illustrations and never uses them as proof of an event.",
        "- Screens, paper and boards must show blurred, abstract content only. Real numbers are added later in HTML.",
        "- No real company, client, logo or institution name appears inside any image.",
        "- Ask for one image at a time. If the face drifts, say: \"Keep the same face as the reference photographs; only change the scene.\"",
        "", MASTER]
for sec, items in by.items():
    body.append(f"\n## {sec}\n")
    for a in items:
        body.append(f"### {a['id']}: `{a['file']}` ({PRI[a['pri']]})\n")
        body.append(f"**Objective:** {a['objective']}  \n**Size:** {a['size']} ({a['ratio']})  \n**Background:** {'transparent' if a['alpha'] else 'full scene'}\n")
        body.append("```\n" + prompt(a) + "\n```\n")
W('CHATGPT_IMAGE_PROMPTS.md', '\n'.join(body))

# ---------------------------------------------------------------- register
reg = ["# Image asset register", "", "Save every finished file in `public/visuals/` using the exact filename. Status: update as you go.", "",
       "| ID | File | Section | Priority | Size | Aspect | Background | Placement | Status |", "|---|---|---|---|---|---|---|---|---|"]
for a in A:
    reg.append(f"| {a['id']} | `{a['file']}` | {a['section']} | {PRI[a['pri']]} | {a['size']} | {a['ratio']} | {'transparent' if a['alpha'] else 'solid'} | {a['place'][0]}: {a['place'][1]} | Not generated |")
n1 = sum(1 for a in A if a['pri'] == 1); n2 = sum(1 for a in A if a['pri'] == 2); n3 = sum(1 for a in A if a['pri'] == 3)
reg += ["", f"Total {len(A)} files: {n1} core (P1), {n2} strong (P2), {n3} optional (P3). Generate P1 first, then P2. Skip P3 unless you want more variety."]
W('IMAGE_ASSET_REGISTER.md', '\n'.join(reg))

# ---------------------------------------------------------------- mapping
mp = ["# Website visual mapping", "",
      "Exact mapping of content to visual. \"Current site\" means the deployed portfolio. Items marked *new* need a small code change after you supply the images.", "",
      "| Image | Page | Section | Adjacent content | Desktop | Mobile | Motion |", "|---|---|---|---|---|---|---|"]
for a in A:
    if a['id'] == 'K0': continue
    p = a['place']
    mp.append(f"| {a['id']} `{a['file']}` | {p[0]} | {p[1]} | {a['objective']} | {p[2]} | {p[3]} | {p[4]} |")
mp += ["", "## Where the site needs a code change (done by me once images arrive)", "",
       "1. **Home hero:** swap the LJ monogram for `hero-portrait.png` (already supported through `photo` in `src/data/profile.ts`).",
       "2. **Journey:** split into *new* Season 1 and Season 2 headers using the two poster images (the deployed site has one flat timeline).",
       "3. **About strip:** *new* short section between the hero and the rows (the deployed site has no About section).",
       "4. **Case studies:** add an optional `image` slot beside Business context, Methodology and Deliverables so images sit next to the text they illustrate.",
       "5. **Beyond the boardroom:** sport cards get a photo background.",
       "6. **Contact:** full-bleed skyline band.",
       "7. Every avatar image gets the caption \"Illustrative visual\" and `loading=\"lazy\"`, explicit width and height, and WebP/AVIF conversion."]
W('WEBSITE_VISUAL_MAPPING.md', '\n'.join(mp))

# ---------------------------------------------------------------- identity guide
W('AVATAR_IDENTITY_GUIDE.md', f"""
# Avatar identity guide

The same recognisable person must appear in every image. This guide is the contract.

## Fixed identity

- Young Indian man, about 5 ft 6 in (168 cm).
- Fit, natural build. Normal shoulders and proportions. No bodybuilder look, no widened shoulders, no elongated legs.
- Short, dark, neatly cut hair. Clean-shaven: no moustache, beard or stubble.
- Natural skin texture with visible pores. No airbrushing, no plastic finish.
- Calm, approachable, slightly competitive expression. Smiles are natural, not toothy and fixed.
- Likeness comes from **your photographs**. Never rely on the written description alone.

## Photographs to upload (4 to 8)

- 2 clear front-facing, well-lit, no sunglasses or heavy filters.
- 2 three-quarter angles.
- 1 side profile.
- 1 full-body standing photo (for proportions).
- 1 smiling, 1 neutral.
- Mixed lighting is fine; avoid group photos and heavy beauty filters.

## Wardrobe system (keeps the story coherent)

| Chapter | Look |
|---|---|
| Professional / Quest Profin / MBA | White formal shirt, navy trousers, optional navy blazer, no tie |
| IIFT / Season 1 | Lighter shirts, sleeves rolled, chinos, notebook and backpack |
| Analytics / research | Shirt or polo, no blazer, laptop and notebook |
| Cricket | Plain white kit, no sponsor logos |
| Volleyball / badminton | Plain navy or white sports kit, no numbers or text |
| About / candid | Overshirt, t-shirt, jeans |

## Visual style per use

| Use | Style | Why |
|---|---|---|
| Hero, About, Quest, research, sport, leadership | Photorealistic editorial | Credible and recruiter-friendly |
| Season 1 and Season 2 posters | Semi-realistic key-art illustration | Gives the "two seasons" documentary feel |
| Everything else (charts, flows, evidence) | No avatar: diagrams, charts and real documents | Evidence stays evidence |

No cartoon or video-game style anywhere. No 3D-render style: it ages quickly and weakens trust.

## Colour and light

Deep navy and charcoal shadows, clean neutral highlights, one restrained warm red accent (a lamp, a book spine, a rim light), matching the site's red `#e50914`. Never saturate the red.

## Consistency checks (before you accept an image)

1. Does it look like you at first glance, not a handsome stranger?
2. Same hairline and hair length as the references?
3. Clean-shaven everywhere?
4. Hands have five fingers and hold things naturally?
5. Shoulders and legs are in normal proportion?
6. No readable fake text, logos or numbers?
7. No trophy, medal or title that you did not win (volleyball was a final, not a win)?

## Ethics and credibility

These are illustrations of the work, not photographs of it. The site captions them "Illustrative visual", never places them as evidence, and keeps real documents in the Evidence section.
""")

# ---------------------------------------------------------------- storyboard
W('VISUAL_STORYBOARD.md', """
# Visual storyboard: one person, multiple dimensions, two seasons

**Idea.** The site plays like a documentary. Season 1 is the foundations (BBA, IIFT Kakinada, 2022 to 2025). Season 2 is the professional chapter (MBA Finance, SCMHRD Pune, 2025 onward). The same person ages by one level of seniority: lighter student clothes in Season 1, white shirt and navy blazer in Season 2.

**Rule for the avatar.** It appears only where a human action explains the text next to it. Where a document, number or chart is the evidence, the evidence is shown instead.

## Chapter by chapter

| # | Chapter | Visual decision | Asset |
|---|---|---|---|
| 1 | Gate: "Who's exploring?" | No avatar. The four colour cards stay (they are the visual). | none |
| 2 | Homepage hero | Half-body, transparent cutout, confident professional. This is the 10-second image. | H1 |
| 3 | About strip *(new)* | Real-feeling candid: portrait left, library and city-walk moments right. Three images at most. | A1, A2, A3 |
| 4 | Season 1 header *(new)* | Poster key art, illustrated. | K1 |
| 5 | Season 1: IIFT | Study desk (analytics foundation), campus walk (optional). | I1, I2 |
| 6 | Catalytics Datum | Over-the-shoulder at dual monitors. Next to it, the real numbers (1.2 lakh+ records, 10+ dashboards). | C1 |
| 7 | Reach Career Mentoring | Respectful mentorship conversation; no stereotypes. Market-size numbers beside it. | R1 |
| 8 | NAFC healthcare project | Research at a project table with a blurred care-journey diagram. No hospital or client imagery. | N1 |
| 9 | Season 2 header *(new)* | Poster key art, illustrated, same layout as Season 1. | K2 |
| 10 | Season 2: SCMHRD | Case-discussion room. | M1 |
| 11 | Quest Profin room | Strongest treatment: a cinematic band, then six scenes that alternate left and right beside the matching text. | Q6, Q1 to Q5 |
| 12 | CFA and research | Night-desk study. Real chart and valuation figures beside it. | F1 |
| 13 | Leadership | Addressing a hall; coordinating a team. | L1, L2 |
| 14 | Sports | One card per sport with a photo background: cricket, volleyball, badminton; training band; celebration optional. | S1 to S5 |
| 15 | Education and credentials | No avatar. Real logos-free cards and certificate scans. | none |
| 16 | Skills | No avatar. Diagrams and tags. | none |
| 17 | Evidence | No avatar. Real certificates (redacted). | none |
| 18 | Contact | Quiet closing: walking toward the skyline, space for the headline. | CT1 |

## Quest Profin sequence (reads like a film)

| Beat | Text on one side | Image on the other |
|---|---|---|
| Establishing | Role, sector list, headline numbers | Q6 atrium band |
| Research | Company research, financial statements | Q2 |
| Valuation | Peers, trading comps, DCF | Q1 |
| Targeting | Investor screening | Q3 |
| Collateral | Pitch preparation | Q4 |
| Support | Investor calls | Q5 |

## Balance

Of the 28 files, only about 12 should ship at first (all P1, then the strongest P2). More avatar images make the site feel like decoration. Start small and add later.

## Alternatives to avatars

- **Real photographs** where you have them: sports, events, certificates.
- **Architecture and environment** (Q6, CT1) to set mood.
- **Diagrams** from the site's data for workflows, valuation charts and the timeline.
- **Nothing** where white space and typography are stronger.
""")

# ---------------------------------------------------------------- workflow
W('IMAGE_GENERATION_WORKFLOW.md', """
# Image generation workflow

## 1. Prepare

1. Collect 4 to 8 real photographs (see `AVATAR_IDENTITY_GUIDE.md`).
2. Create `public/visuals/` in the project. Do not put the photographs in the repository; they stay on your computer.

## 2. Lock the identity

1. Open ChatGPT with image generation. Attach your photographs.
2. Paste **Step 0A** from `CHATGPT_IMAGE_PROMPTS.md`. ChatGPT replies with a face card. Read it: does it describe you correctly?
3. In the same chat, paste **Step 0B** to produce the reference sheet. If it does not look like you, add clearer photographs and repeat. Do not continue until it does.

## 3. Generate scenes

1. Start with the P1 assets in `IMAGE_ASSET_REGISTER.md`: the reference sheet, then H1, Q1, Q2, Q3.
2. For each: open a new message (or a new chat), **attach the same photographs again**, and paste the scene prompt.
3. Generate one image at a time. Reject any image that fails the checklist in the identity guide.
4. If the face drifts, reply: "Keep exactly the same face as the reference photographs; change only the scene."
5. Save the final file with the exact filename from the register, for example `public/visuals/quest-financial-model.png`.

## 4. Transparent backgrounds (H1)

ChatGPT sometimes gives a white or checkered background instead of true transparency. If so, generate on a plain light-grey background and remove it with a free tool such as Adobe Express, Photoroom or rembg. Check the edges around the hair at 200 percent zoom.

## 5. Quality check before sending to me

- Looks like you; clean-shaven; correct hands; normal proportions.
- No readable fake text, logos or numbers.
- No trophy or title you did not earn.
- File under about 2 MB (I will convert to WebP and AVIF).

## 6. Give them to me

Put the files in `public/visuals/` (or tell me their folder) and say "images are ready". I will:

1. Convert and resize them, add lazy loading and explicit dimensions.
2. Place each one as set out in `WEBSITE_VISUAL_MAPPING.md`, with the caption "Illustrative visual".
3. Build the Season 1 and Season 2 headers and the About strip.
4. Re-run the browser QA for desktop, tablet and phone.
5. Commit and give you the deploy commands.

## 7. Order of work

P1 first (5 files), publish, then P2, then optional P3.
""")
print('docs written')
