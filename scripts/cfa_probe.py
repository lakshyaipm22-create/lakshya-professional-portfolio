from PIL import Image, ImageDraw
im = Image.open('private/evidence-backup/cfa.unmasked.jpg').convert('RGB')
ImageDraw.Draw(im).rectangle((94, 248, 134, 266), fill=(0, 0, 0))
im.save('public/evidence/cfa.jpg', quality=88)
im.crop((0, 200, 700, 300)).save('qa-shots/cfa_top.png')

