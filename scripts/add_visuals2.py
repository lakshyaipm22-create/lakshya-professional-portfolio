from PIL import Image
for src, name, w in [('public/visuals/cg presention website.png','cg-presentation',1200),('public/visuals/quest new image.png','quest-presenting-new',1200)]:
    im = Image.open(src).convert('RGB'); h = round(im.height*w/im.width)
    im.resize((w,h), Image.LANCZOS).save(f'public/visuals/web/{name}.webp', quality=86, method=6)
    print(name, w, h)
