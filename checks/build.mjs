// Publish only public website assets. Keep metadata, tooling and credentials out of dist.
import {showroomPhotos,fieldPhotos,screenPhotos} from './validate.mjs'
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, lstatSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trimEnd()
const commit = git('rev-parse', 'HEAD')
assert.match(commit, /^[0-9a-f]{40}$/)
const files = git('ls-files', '-z').split('\0').filter(name =>
  /^(?:[\w.-]+\.(?:html|js|css|webmanifest|webp|png|svg|ico)|(?:data|ocr)\/[\w.-]+\.(?:js|json|traineddata|txt|wasm))$/.test(name) && !name.startsWith('.'))
for (const path of [...showroomPhotos,...fieldPhotos,...screenPhotos]) {
  assert(git('ls-files','--',path)===path,'공개 사진 누락 '+path)
  files.push(path)
}
for (const filepath of files) {
  assert(lstatSync(filepath).isFile(), filepath)
  if (filepath.endsWith('.js') && !filepath.startsWith('ocr/')) {
    execFileSync(process.execPath, ['--check', filepath], { stdio: 'inherit' })
  }
}
const html = readFileSync('index.html', 'utf8')
for (const [, path] of html.matchAll(/(?:src|href)="(?!https?:|#)([^"?#]+)/g)) {
  assert(files.includes(path.replace(/^\.\//, '')), '공개 파일 누락 ' + path)
}
assert(files.includes('index.html') && files.includes('ocr/worker.min.js'))
if (existsSync('dist')) rmSync('dist', { recursive: true })
for (const filepath of files) {
  const destination = join('dist', filepath)
  mkdirSync(dirname(destination), { recursive: true })
  copyFileSync(filepath, destination)
}
writeFileSync('dist/version.json', JSON.stringify({commit}) + '\n')
console.log('배포 준비 완료', files.length, 'files', commit)
import {publish} from './publish.mjs'
publish(html)
