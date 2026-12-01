import { createHash } from 'node:crypto'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { defineConfig } from 'vite'

function offlineApp() {
  let outputDirectory

  return {
    name: 'offline-app',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async writeBundle() {
      const files = (await readdir(outputDirectory, { recursive: true, withFileTypes: true }))
        .filter(file => file.isFile() && file.name !== 'sw.js')
        .map(file => relative(outputDirectory, join(file.parentPath, file.name)))
        .sort()
      const worker = await readFile(new URL('./src/sw.js', import.meta.url), 'utf8')
      const version = createHash('sha256').update(worker)
      for (const file of files) {
        version.update(file).update(await readFile(join(outputDirectory, file)))
      }
      const header = [
        `const VERSION = ${JSON.stringify(version.digest('hex'))}`,
        `const FILES = ${JSON.stringify(files)}`,
      ].join('\n')
      await writeFile(join(outputDirectory, 'sw.js'), `${header}\n\n${worker}`)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [offlineApp()],
})
