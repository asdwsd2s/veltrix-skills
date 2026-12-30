#!/usr/bin/env node
import {render} from './report.mjs'
import {mkdtempSync,renameSync,rmdirSync} from 'node:fs'
import {dirname} from 'node:path'
import {createHash} from 'node:crypto'
import {report as formatReport} from './skills/veltrix-anti-slop/editorial.mjs'
import {design,inspect,scan,suggest} from './studio.mjs'
const pkg=JSON.parse(readFileSync(new URL('./package.json',import.meta.url),'utf8'))
import { lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = fileURLToPath(new URL('./skills/', import.meta.url))
const catalog = readdirSync(source).filter(n => /^veltrix-[a-z0-9-]+$/.test(n)).sort()
const usage = 'veltrix-skills list | check | design [niche] | scan <path> [--report | --html output.html] | inspect <page> [--html output.html] (HTML accepts --lang ru|en) | route <task> [--project dir] | install|doctor|update <project> [skill ...] [--agent name] [--dry-run]'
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

const targets = {codex:'.agents',opencode:'.agents',claude:'.claude',cursor:'.cursor',gemini:'.gemini',windsurf:'.windsurf',copilot:'.github'}
function digest(entries) {
  const hash=createHash('sha256')
  for (const [key,value] of entries) {
    hash.update(JSON.stringify([key.replaceAll('\\','/'),Buffer.from(value.toString('latin1').replaceAll('\r\n','\n'),'latin1').toString('base64')]))
  }
  return hash.digest('hex')
}
function json(value) { console.log(JSON.stringify(value,null,2)) }
function option(args, name) {
  const i=args.indexOf(name)
  if(i<0) return
  const value=args[i+1]
  if(!value||value.startsWith('-')) throw Error('Missing value for '+name)
  args.splice(i,2)
  return value
}
const recognized=(name,hash)=>[pkg.veltrixPrevious[name],pkg.veltrixOlder[name],pkg.veltrixV4?.[name],pkg.veltrixV5?.[name]].includes(hash)
async function run([cmd,...args]) {
  if(!cmd||cmd==='--help') return console.log(usage)
  if(cmd==='--version') return console.log(pkg.version)
  if(cmd==='check') {
    const res=await fetch('https://api.github.com/repos/asdwsd2s/veltrix-skills/releases/latest',{
      headers:{Accept:'application/vnd.github+json','User-Agent':'veltrix-skills'},
      signal:AbortSignal.timeout(10000)
    })
    if (!res.ok) throw Error('Release lookup failed (HTTP '+res.status+')')
    const {tag_name:tag}=await res.json()
    if (typeof tag!=='string'||!/^v\d+\.\d+\.\d+$/.test(tag)) throw Error('Unexpected release tag')
    const versions=tag.slice(1).split('.').map(Number)
    const current=pkg.version.split('.').map(Number)
    const first=current.findIndex((x,i)=>x!==versions[i])
    const newer=first>=0&&versions[first]>current[first]
    return json({current:pkg.version,latest:tag,updateAvailable:newer,
      preview:newer?'npx --package=https://github.com/asdwsd2s/veltrix-skills/archive/refs/tags/'+tag+'.tar.gz veltrix-skills update . --dry-run':null})
  }
  if(cmd==='list') {
    for(const name of catalog) {
      const doc=readFileSync(join(source,name,'SKILL.md'),'utf8')
      console.log(name+' — '+JSON.parse(doc.match(/^description: (.+)$/m)[1]))
    }
    return
  }
  if(cmd==='route') {
    const dir=option(args,'--project')
    if(!args.join(' ').trim()) throw Error(usage)
    return json(suggest(args.join(' '),dir))
  }
  if(cmd==='scan'||cmd==='inspect') {
    const output=option(args,'--html')
    const lang=option(args,'--lang')
    const markdown=args.includes('--report')
    const params=args.filter(s=>s!=='--report')
    if(params.length>1||params[0]?.startsWith('-')||markdown&&(output||cmd==='inspect')||
        lang&&(!output||!['ru','en'].includes(lang)))throw Error(usage)
    if(output&&(!/\.html?$/i.test(output)||stat(output)))throw Error('Choose a new .html filename. Existing files are protected.')
    const data=cmd==='scan'?scan(params[0]||'.'):await inspect(params[0])
    if(output){
      writeFileSync(output,render(data,lang||'ru',pkg.version),{flag:'wx'})
      return console.log('Saved '+output)
    }
    return markdown?console.log(formatReport(data)):json(data)
  }
  if(cmd==='design') return json(design(args[0]))
  const agent=option(args,'--agent')||'codex'
  if(!Object.hasOwn(targets,agent)) throw Error('Unknown agent. Choose '+Object.keys(targets).join(', '))
  const dry=args.includes('--dry-run')
  const [target,...names]=args.filter(x=>x!=='--dry-run')
  if(!['install','update','doctor'].includes(cmd)||!target||target.startsWith('-')) throw Error(usage)
  const project=realpathSync(target)
  directory(project)
  const agents=join(project,targets[agent])
  const dest=join(agents,'skills')
  directory(agents)
  directory(dest)
  const plan=[], report=[]
  const selected=names.length?[...new Set(names)]:catalog
  for(const name of selected) {
    if(!catalog.includes(name))throw Error('Unknown skill '+name+'. Run node cli.mjs list.')
    const entries=files(join(source,name))
    if(!entries.has('SKILL.md'))throw Error('Missing SKILL.md for '+name)
    const path=join(dest,name)
    let status='missing'
    if(directory(path)) {
      const current=digest(files(path))
      status=current===digest(entries)?'current':recognized(name,current)?'outdated':'modified'
    }
    report.push({name,status})
    if(cmd==='doctor')continue
    if(status==='modified'||(status==='outdated'&&cmd==='install'))throw Error('Conflict at '+path+'. Compare or back up your copy first. No changes made.')
    if(status==='current'){console.log('Unchanged '+name);continue}
    if(cmd==='update'&&status==='missing')continue
    plan.push({name,path,entries,status})
  }
  if(cmd==='doctor') {
    json({version:pkg.version,agent,skills:report})
    if(report.some(s=>s.status!=='current'))process.exitCode=1
    return
  }
  if(!dry&&plan.length)mkdirSync(dest,{recursive:true})
  for(const {name,path,entries,status} of plan) {
    const updating=status==='outdated'
    if(!dry) {
      const temp=mkdtempSync(join(project,'.veltrix-stage-'))
      const staged=join(temp,name)
      for(const [key,bytes] of entries) {
        const file=join(staged,key)
        mkdirSync(dirname(file),{recursive:true})
        writeFileSync(file,bytes,{flag:'wx'})
      }
      const backup=join(temp,'original')
      if(updating) {
        if(!recognized(name,digest(files(path))))throw Error('Changed during update '+path)
        renameSync(path,backup)
      } else if(stat(path)) throw Error('Destination appeared during install '+path)
      try { renameSync(staged,path) }
      catch(e) {
        if(updating&&!stat(path))renameSync(backup,path)
        throw e
      }
      if(updating) console.log('Previous copy retained at '+backup)
      else rmdirSync(temp)
    }
    console.log((dry?(updating?'Would update ':'Would install '):(updating?'Updated ':'Installed '))+path)
  }
  if(cmd==='update'&&!plan.length)console.log('No known updates for installed skills.')
}

try { await run(process.argv.slice(2)) }
catch (err) { console.error(err.message); process.exitCode = 1 }
