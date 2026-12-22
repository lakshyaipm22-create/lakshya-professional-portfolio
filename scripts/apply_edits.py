import io
def edit(path, pairs):
    s = io.open(path, encoding='utf8', newline='').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING in', path, ':', a[:70]); continue
        s = s.replace(a, b)
    io.open(path, 'w', encoding='utf8', newline='').write(s)

edit('src/data/profile.ts', [("  photo: './photo.jpeg',", "  photo: './photo.jpeg',\n  /** Transparent cut-out of the portrait for the hero. */\n  photoCutout: './photo-cutout.webp',")])

s = io.open('src/Home.tsx', encoding='utf8', newline='').read()
a = s.index('        <motion.div className="portrait"')
b = s.index('</motion.div>', a) + len('</motion.div>')
new = '''        <motion.div className="portrait" style={{ y: y2 }}>
          <i className="portrait-glow" aria-hidden="true" />
          {SITE.photoCutout ? <img className="cutout" src={SITE.photoCutout} alt="Lakshya Jain" width={789} height={1150} fetchPriority="high" /> : SITE.photo ? <img className="cutout" src={SITE.photo} alt="Lakshya Jain" width={420} height={520} /> : <div className="mono" aria-hidden="true">LJ</div>}
          <div className="portrait-tag"><strong>Lakshya Jain</strong><span>Pune, India</span></div>
        </motion.div>'''
s = s[:a] + new + s[b:]
io.open('src/Home.tsx', 'w', encoding='utf8', newline='').write(s)
print('ok')
