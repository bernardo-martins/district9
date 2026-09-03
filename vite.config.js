import { execFileSync } from 'node:child_process'
import { copyFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function getRepositoryName() {
  const githubRepository = process.env.GITHUB_REPOSITORY

  if (githubRepository) {
    return githubRepository.split('/').pop()
  }

  try {
    const repositoryRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], {
      encoding: 'utf8',
    }).trim()

    return basename(repositoryRoot)
  } catch {
    return ''
  }
}

function pagesFallback() {
  let outputDirectory

  return {
    name: 'pages-fallback',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(
        resolve(outputDirectory, 'index.html'),
        resolve(outputDirectory, '404.html'),
      )
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const repositoryName = getRepositoryName()
  const isUserSite = repositoryName.toLowerCase().endsWith('.github.io')
  const pagesBase = isUserSite || !repositoryName ? '/' : `/${repositoryName}/`

  return {
    base: command === 'serve' && mode === 'development' ? '/' : pagesBase,
    plugins: [react(), pagesFallback()],
  }
})
