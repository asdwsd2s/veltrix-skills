import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,mkdirSync,readdirSync,readFileSync,existsSync,writeFileSync,symlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
import {route} from '../skills/veltrix-orchestrator/route.mjs'
import {design,scan,suggest} from '../studio.mjs'

test('context only adds relevant dependencies and respects exclusions',t=>{
  const {dir}=project(t)
  writeFileSync(join(dir,'package.json'),JSON.stringify({dependencies:{gsap:'3',three:'1'}}))
  assert.deepEqual(suggest('mobile motion',dir).steps,['veltrix-mobile','veltrix-animation','veltrix-visual-qa'])
  assert.deepEqual(suggest('Fix a database query',dir).steps,[])
  assert.deepEqual(suggest('motion without GSAP',dir).steps,['veltrix-motion','veltrix-visual-qa'])
})
test('design briefs have verifiable outcomes',()=>{
  assert.equal(design().length,8)
  for(const key of design()) assert.ok(design(key).verify.length>20)
  assert.throws(()=>design('__proto__'))
})
test('scan ignores dependencies and detects explicit placeholder patterns',t=>{
  const {dir}=project(t)
  mkdirSync(join(dir,'node_modules'))
  writeFileSync(join(dir,'node_modules','ignore.html'),'Lorem ipsum')
  writeFileSync(join(dir,'page.html'),'<a href="#">Lorem ipsum</a>\\n<style>main{width:520px}</style>')
  const report=scan(dir)
  assert.equal(report.files,1)
  assert.deepEqual(report.issues.map(i=>i.rule),['empty-link','generic-copy','fixed-width'])
})
for(const [agent,folder] of Object.entries({codex:'.agents',opencode:'.agents',claude:'.claude',cursor:'.cursor',gemini:'.gemini',windsurf:'.windsurf',copilot:'.github'})){
  test('install and doctor for '+agent,t=>{
    const {dir}=project(t)
    const args=[dir,'--agent',agent]
    assert.equal(cli('install',...args).status,0)
    assert.equal(readdirSync(join(dir,folder,'skills')).length,20)
    const doctor=cli('doctor',...args)
    assert.equal(doctor.status,0,doctor.stderr)
    assert.equal(JSON.parse(doctor.stdout).skills.length,20)
    assert.equal(cli('update',...args).status,0)
  })
}
test('update leaves user edits intact and respects a selective install',t=>{
  const {dir,dest}=project(t)
  const skill='veltrix-mobile'
  assert.equal(cli('install',dir,skill).status,0)
  const file=join(dest,skill,'SKILL.md')
  writeFileSync(file,'local changes')
  assert.equal(cli('update',dir).status,1)
  assert.equal(read(file),'local changes')
  assert.deepEqual(readdirSync(dest),[skill])
  assert.equal(JSON.parse(cli('doctor',dir,skill).stdout).skills[0].status,'modified')
})

for(const [query,ids] of [
  ['Исправь мобильное меню и анимацию GSAP',['mobile','animation','visual-qa']],
  ['Build a 3D hero with Three.js',['hero','3d','visual-qa']],
  ['Fix a backend date parser',[]],
  ['Аудит сайта без правок',['full-audit']],
  ['Review keyboard accessibility',['visual-qa','accessibility']],
  ['Improve my website',['full-audit','visual-qa']],
  ['Fix motion on mobile',['mobile','motion','visual-qa']]
]) test(query,()=>{
  const result=route(query)
  assert.deepEqual(result.steps,ids.map(id=>'veltrix-'+id))
  assert.deepEqual(result.missing,[])
  if (/Review|без правок/.test(query)) assert.equal(result.mode,'review-only')
})

test('installed orchestrator reports missing siblings',t=>{
  const {dir,dest}=project(t)
  assert.equal(cli('install',dir,'veltrix-orchestrator','veltrix-mobile').status,0)
  const output=spawnSync(process.execPath,[join(dest,'veltrix-orchestrator','route.mjs'),'mobile'],{encoding:'utf8'})
  assert.deepEqual(JSON.parse(output.stdout).missing,['veltrix-visual-qa'])
  assert.deepEqual(JSON.parse(cli('route','mobile').stdout),route('mobile'))
})

const root = fileURLToPath(new URL('../',import.meta.url))
const catalog = readdirSync(join(root,'skills')).sort()
const read = path => readFileSync(path,'utf8')
function cli(...args) {
  return spawnSync(process.execPath,[join(root,'cli.mjs'),...args],{encoding:'utf8'})
}
function project(t) {
  const dir = mkdtempSync(join(tmpdir(),'veltrix project '))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  return {dir,dest:join(dir,'.agents','skills')}
}

test('every skill has a matching name, description, prompt and working local references',()=>{
  assert.equal(catalog.length,20)
  for(const name of catalog) {
    const folder=join(root,'skills',name)
    const doc=read(join(folder,'SKILL.md')).replaceAll('\r','')
    assert.match(name,/^veltrix-[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(doc.startsWith('---\nname: '+name+'\ndescription: '))
    const desc=JSON.parse(doc.split('\n')[2].slice('description: '.length))
    assert.ok(desc.length>40 && desc.length<=1024)
    assert.equal(doc.split('\n')[3],'---')
    assert.doesNotMatch(doc,/\bTODO\b/)
    assert.ok(read(join(folder,'agents','openai.yaml')).includes('$'+name+' '))
    for (const [,link] of doc.matchAll(/\]\(([^)]+)\)/g)) assert.ok(existsSync(join(folder,link)),link)
  }
})
test('catalog and help are available offline',()=>{
  const r=cli('list')
  assert.equal(r.status,0,r.stderr)
  assert.deepEqual(r.stdout.trim().split(/\r?\n/).map(x=>x.split(' ')[0]),catalog)
  assert.equal(cli('--help').status,0)
})
test('preview makes no changes',t=>{
  const {dir}=project(t)
  const r=cli('install',dir,'--dry-run')
  assert.equal(r.status,0,r.stderr)
  assert.equal(r.stdout.match(/Would install/g).length,catalog.length)
  assert.deepEqual(readdirSync(dir),[])
})
test('full install copies resources and repeating it is a no-op',t=>{
  const {dir,dest}=project(t)
  const r=cli('install',dir)
  assert.equal(r.status,0,r.stderr)
  assert.deepEqual(readdirSync(dest).sort(),catalog)
  const resource='veltrix-visual-qa/scripts/layout-probe.js'
  assert.equal(read(join(dest,resource)),read(join(root,'skills',resource)))
  assert.equal(cli('install',dir).stdout.match(/Unchanged/g).length,catalog.length)
})
test('selected skills are installed only once',t=>{
  const {dir,dest}=project(t)
  assert.equal(cli('install',dir,catalog[2],catalog[2]).status,0)
  assert.deepEqual(readdirSync(dest),[catalog[2]])
})
test('reject missing target, typo and traversal without partial install',t=>{
  const {dir}=project(t)
  assert.equal(cli('install').status,1)
  for(const bad of ['veltrix-typo','../outside','--force']) {
    assert.equal(cli('install',dir,catalog[0],bad).status,1)
  }
  assert.deepEqual(readdirSync(dir),[])
})
test('protect a modified skill even if requested last',t=>{
  const {dir,dest}=project(t)
  const path=join(dest,catalog[1])
  mkdirSync(path,{recursive:true})
  writeFileSync(join(path,'SKILL.md'),'local edits')
  const r=cli('install',dir,catalog[0],catalog[1])
  assert.equal(r.status,1)
  assert.match(r.stderr,/Conflict/)
  assert.deepEqual(readdirSync(dest),[catalog[1]])
  assert.equal(read(join(path,'SKILL.md')),'local edits')
})
test('reject a regular file in place of the skills directory',t=>{
  const {dir,dest}=project(t)
  mkdirSync(join(dir,'.agents'))
  writeFileSync(dest,'keep this')
  assert.equal(cli('install',dir).status,1)
  assert.equal(read(dest),'keep this')
})
test('reject a linked destination',t=>{
  const {dir}=project(t)
  const other=project(t)
  try {
    symlinkSync(other.dir,join(dir,'.agents'),process.platform==='win32'?'junction':'dir')
  } catch (err) {
    if (err.code === 'EPERM') return t.skip('Host does not permit creating a test link')
    throw err
  }
  assert.equal(cli('install',dir).status,1)
  assert.deepEqual(readdirSync(other.dir),[])
})
