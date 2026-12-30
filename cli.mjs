import { lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('./skills/', import.meta.url))
const catalog = readdirSync(source).filter(n => /^veltrix-[a-z0-9-]+$/.test(n)).sort()
const usage = 'node cli.mjs list | route "<task>" | install <existing-project> [skill ...] [--dry-run]'
const stat = path => lstatSync(path, { throwIfNoEntry: false })

function directory(path) {
  const info = stat(path)
  if (info && (!info.isDirectory() || info.isSymbolicLink())) {
    throw Error('Expected a regular directory at ' + path)
  }
  return Boolean(info)
}

// Only package ordinary files. Reject symbolic links and special files.
function files(dir, prefix = '') {
  directory(dir)
  const result = new Map()
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name)
    const key = join(prefix, name)
    const info = lstatSync(path)
    if (info.isDirectory()) {
      for (const [k,v] of files(path, key)) result.set(k,v)
    } else if (info.isFile()) {
      result.set(key, readFileSync(path))
    } else throw Error('Unsupported file at ' + path)
  }
  return result
}

function run([cmd, ...args]) {
  if (!cmd || cmd === '--help') return console.log(usage)
  if (cmd === 'list' && !args.length) {
    for (const name of catalog) {
      const doc = readFileSync(join(source, name, 'SKILL.md'), 'utf8')
      console.log(name + ' — ' + JSON.parse(doc.match(/^description: (.+)$/m)[1]))
    }
    return
  }
  if (cmd === 'route' && args.join(' ').trim()) {
    return import('./skills/veltrix-orchestrator/route.mjs').then(({route}) =>
      console.log(JSON.stringify(route(args.join(' ')), null, 2)))
  }
  const dry = args.includes('--dry-run')
  const [target, ...names] = args.filter(arg => arg !== '--dry-run')
  if (cmd !== 'install' || !target || target.startsWith('-')) throw Error(usage)
  const selected = names.length ? [...new Set(names)] : catalog
  for (const name of selected) {
    if (!catalog.includes(name)) throw Error('Unknown skill ' + name + '. Run node cli.mjs list.')
  }
  const project = realpathSync(target)
  directory(project)
  const agents = join(project,'.agents')
  const dest = join(agents,'skills')
  directory(agents)
  directory(dest)
  const plan = []
  // Check every selection before creating directories, including on a dry run.
  for (const name of selected) {
    const entries = files(join(source,name))
    if (!entries.has('SKILL.md')) throw Error('Missing SKILL.md for ' + name)
    const path = join(dest,name)
    if (directory(path)) {
      const existing = files(path)
      if (entries.size !== existing.size ||
          [...entries].some(([k,v]) => !existing.get(k)?.equals(v))) {
        throw Error('Conflict at ' + path + '. Compare or back up your copy first. No changes made.')
      }
      console.log('Unchanged ' + name)
    } else plan.push({path,entries})
  }
  if (!dry && plan.length) mkdirSync(dest, { recursive:true })
  for (const {path,entries} of plan) {
    if (!dry) {
      mkdirSync(path)
      for (const [key,bytes] of entries) {
        const file = join(path,key)
        mkdirSync(join(file,'..'), {recursive:true})
        writeFileSync(file,bytes,{flag:'wx'})
      }
    }
    console.log((dry ? 'Would install ' : 'Installed ') + path)
  }
}

try { await run(process.argv.slice(2)) }
catch (err) { console.error(err.message); process.exitCode = 1 }
