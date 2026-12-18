// Publishes dist/ to the gh-pages branch of `origin` (GitHub Pages, "Deploy from a branch").
// Usage: npm run build && npm run deploy
import { execSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

if (!existsSync('dist/index.html')) throw new Error('Run `npm run build` first.')
const remote = execSync('git remote get-url origin').toString().trim()
const tmp = mkdtempSync(join(tmpdir(), 'pages-'))
cpSync('dist', tmp, { recursive: true })
writeFileSync(join(tmp, '.nojekyll'), '')
const run = (c) => execSync(c, { cwd: tmp, stdio: 'inherit' })
run('git init -q -b gh-pages')
run('git config user.name "Lakshya Jain"')
run('git config user.email "lakshyajain_mba2025@scmhrd.edu"')
run('git add -A')
run('git commit -q -m "deploy: publish site build"')
run(`git push -f ${remote} gh-pages`)
rmSync(tmp, { recursive: true, force: true })
console.log('Deployed to gh-pages.')
