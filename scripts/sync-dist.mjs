// Mirror a cleanly built bundle from native /tmp into dist on the cloud-synced
// portal mount without running Vite's emptyDir/rmdir on FUSE (which fails with
// ENOTEMPTY and can leave a half-emptied dist). Uses staging + atomic rename.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = process.env.VITE_TMP_OUT_DIR || '/tmp/kimi-vite-dist'
const destDir = path.join(root, 'dist')
const suffix = `${Date.now()}-${process.pid}`
const stagingDir = path.join(root, `.dist-staging-${suffix}`)

function listFiles(dir, base = dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...listFiles(full, base))
    else out.push(path.relative(base, full))
  }
  return out.sort()
}

function assertComplete(dir, expectedFiles) {
  const missing = []
  for (const rel of expectedFiles) {
    const p = path.join(dir, rel)
    try {
      const st = fs.statSync(p)
      const expectedSize = fs.statSync(path.join(srcDir, rel)).size
      if (st.size !== expectedSize) missing.push(rel)
    } catch {
      missing.push(rel)
    }
  }
  return missing
}

// Clean leftover staging/trash directories from earlier runs (best effort).
for (const name of fs.readdirSync(root)) {
  if (name.startsWith('.dist-staging-') || name.startsWith('.dist-trash-')) {
    try { fs.rmSync(path.join(root, name), { recursive: true, force: true, maxRetries: 3, retryDelay: 300 }) } catch {}
  }
}

const expected = listFiles(srcDir)
if (!expected.includes('index.html')) {
  throw new Error(`Build output missing index.html in ${srcDir}`)
}

fs.rmSync(stagingDir, { recursive: true, force: true })
fs.cpSync(srcDir, stagingDir, { recursive: true })

let missing = assertComplete(stagingDir, expected)
for (let attempt = 0; missing.length > 0 && attempt < 4; attempt++) {
  for (const rel of missing) {
    const target = path.join(stagingDir, rel)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(path.join(srcDir, rel), target)
  }
  missing = assertComplete(stagingDir, expected)
}
if (missing.length > 0) {
  throw new Error(`Staging incomplete, missing: ${missing.slice(0, 10).join(', ')}`)
}

const trashDirs = []
if (fs.existsSync(destDir)) {
  const trash = path.join(root, `.dist-trash-${suffix}`)
  fs.renameSync(destDir, trash)
  trashDirs.push(trash)
}
fs.renameSync(stagingDir, destDir)

missing = assertComplete(destDir, expected)
if (missing.length > 0) {
  throw new Error(`dist incomplete after swap, missing: ${missing.slice(0, 10).join(', ')}`)
}
console.log(`dist synced: ${expected.length} files verified`)

for (const trash of trashDirs) {
  setTimeout(() => {
    try { fs.rmSync(trash, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }) } catch {}
  }, 100).unref()
}
