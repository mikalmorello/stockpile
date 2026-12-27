import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

// Where the site lives. The GitHub Pages build sets "/stockpile".
const base = `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`

function githubPagesFiles() {
  let outDir
  return {
    name: 'github-pages-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      // Pages serves 404.html for unknown paths, which lets direct links open.
      copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'))
      writeFileSync(join(outDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  base,
  // REACT_APP_STOCKPILE_API_URL points the app at a real backend
  envPrefix: ['VITE_', 'REACT_APP_'],
  plugins: [react(), githubPagesFiles()],
})
