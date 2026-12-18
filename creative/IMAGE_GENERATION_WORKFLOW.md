# Image generation workflow

## 1. Prepare

1. Collect 4 to 8 real photographs (see `AVATAR_IDENTITY_GUIDE.md`).
2. Create `public/visuals/` in the project. Do not put the photographs in the repository; they stay on your computer.

## 2. Lock the identity

1. Open ChatGPT with image generation. Attach your photographs.
2. Paste **Step 0A** from `CHATGPT_IMAGE_PROMPTS.md`. ChatGPT replies with a face card. Read it: does it describe you correctly?
3. In the same chat, paste **Step 0B** to produce the reference sheet. If it does not look like you, add clearer photographs and repeat. Do not continue until it does.

## 3. Generate scenes

1. Start with P1 assets from `IMAGE_ASSET_REGISTER.md`: H1, Q1, Q2, Q3.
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

P1 first (about 10 images), publish, then P2, then optional P3.
