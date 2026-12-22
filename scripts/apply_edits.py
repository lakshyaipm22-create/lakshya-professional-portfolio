import re
p='src/Home.tsx'; s=open(p,encoding='utf-8').read()
new=open('scripts/skill_new.tsx',encoding='utf-8').read()
a=s.index('export function SkillUniverse'); b=s.index('/* ------------------------------------------------------------------ IB room */')
s=s[:a]+new+s[b:]
s=s.replace("Copy, Check, X, ArrowUpRight, ShieldCheck }","Copy, Check, X, ArrowUpRight, ShieldCheck, Search }")
open(p,'w',encoding='utf-8').write(s)
