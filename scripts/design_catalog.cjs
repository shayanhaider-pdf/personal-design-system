#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),{execFileSync}=require("node:child_process");
const core=require("./design_catalog_core.cjs");
const ROOT=fs.realpathSync(path.resolve(__dirname,".."));
const KNOWN_VENDOR=["vendor/awesome-design-md","vendor/ui-ux-pro-max-skill","templates/presentations/beautiful-html-templates"];
const fail=m=>{throw Error(m);};
function confined(p,exists=true){
  if(!core.pathOK(p))fail("Unsafe repository-relative path: "+p);
  const abs=path.resolve(ROOT,p);
  if(!abs.startsWith(ROOT+path.sep))fail("Path outside repository");
  if(fs.existsSync(abs)){
    const real=fs.realpathSync(abs);
    if(!real.startsWith(ROOT+path.sep))fail("Symlink leaves repository: "+p);
  }else if(exists)fail("Missing path: "+p);
  else{
    let parent=path.dirname(abs);while(!fs.existsSync(parent))parent=path.dirname(parent);
    const real=fs.realpathSync(parent);
    if(real!==ROOT&&!real.startsWith(ROOT+path.sep))fail("Parent leaves repository: "+p);
  }
  return abs;
}
const read=p=>fs.readFileSync(confined(p),"utf8");
const json=p=>JSON.parse(read(p));
const exists=p=>fs.existsSync(confined(p,false));
function write(p,value){
  const abs=confined(p,false);fs.mkdirSync(path.dirname(abs),{recursive:true});
  if(fs.existsSync(abs)&&fs.lstatSync(abs).isSymbolicLink())fail("Refusing to overwrite symlink: "+p);
  const tmp=abs+".tmp-"+process.pid;
  let created=false,fd;
  try{fd=fs.openSync(tmp,"wx");created=true;try{fs.writeFileSync(fd,value,"utf8");}finally{fs.closeSync(fd);}fs.renameSync(tmp,abs);created=false;}
  finally{if(created&&fs.existsSync(tmp))fs.unlinkSync(tmp);}
}
function tracked(){
  try{return execFileSync("git",["ls-files","-z"],{cwd:ROOT,encoding:"utf8",maxBuffer:10*1024*1024}).split("\0").filter(Boolean);}
  catch{fail("Run from a Git checkout with git installed; stage new catalogue assets before reindexing.");}
}
function loadInputs(withHints=true){
  return Object.fromEntries(Object.entries(core.C).filter(([k])=>withHints||k!=="hints").map(([k,p])=>[k,json(p)]));
}
function manifest(){const m=json("index/manifest.json");if(m.schemaVersion!==1||!Array.isArray(m.shards))fail("Invalid manifest; run reindex");return m;}
function loadIndex(){
  const m=manifest(),seen=new Set(),records=[];
  for(const s of m.shards){
    if(!/^index\/[a-z0-9-]+\.json$/.test(s.path)||s.path==="index/manifest.json")fail("Invalid shard path");
    const rows=json(s.path);if(!Array.isArray(rows)||rows.length!==s.count)fail("Invalid shard count: "+s.path);
    for(const r of rows){if(seen.has(r.id))fail("Duplicate index ID: "+r.id);seen.add(r.id);records.push(r);}
  }
  if(records.length!==m.recordCount||records.filter(r=>r.approved).length!==m.approvedCount)fail("Index totals differ; run validate");
  return records;
}
function vendorGit(root,pin,args){
  if(!KNOWN_VENDOR.includes(root))fail("Unknown vendor checkout");
  if(!exists(root+"/.git"))fail("Submodule not initialized: "+root+"; initialize explicitly in trusted checkout");
  const opts={cwd:confined(root),encoding:"utf8",maxBuffer:16*1024*1024};
  const current=execFileSync("git",["rev-parse","HEAD"],opts).trim();
  if(current!==pin)fail("Submodule revision mismatch: "+root+" (expected "+pin+")");
  return execFileSync("git",args,opts);
}
function refresh(c){
  const a=c.identities,u=c.knowledge,l=c.library.items,deck=l.find(x=>x.id==="beautiful-html-templates");
  const show=(root,pin,p)=>{if(!core.pathOK(p))fail("Unsafe upstream path");return vendorGit(root,pin,["show",pin+":"+p]);};
  const src={identityReadme:show(a.upstream.checkout,a.upstream.revision,"README.md"),identityFallback:{},deckMeta:{},deckPreviews:{},knowledgeCsv:{}};
  const known=new Set([...src.identityReadme.matchAll(/^- \[\*\*(.*?)\*\*\]\(https:\/\/getdesign\.md\/([^/]+)\/design-md\) - (.+)$/gm)].map(x=>x[2]));
  const old=exists(core.C.hints)?json(core.C.hints):null;
  for(const i of a.items.filter(x=>!known.has(x.id))){
    const spec=show(a.upstream.checkout,a.upstream.revision,i.sourceDirectory+"/DESIGN.md");
    // Previously verified source-derived fallback may be retained for the same immutable revision.
    if(old?.pins?.identities===a.upstream.revision&&old.identities[i.id])src.identityFallback[i.id]=old.identities[i.id];
    else{
      const desc=spec.match(/^description:\s*(.+)$/m)?.[1]||"";
      if(!desc)fail("Add verified metadata for identity "+i.id);
      src.identityFallback[i.id]={title:i.id,tags:desc.split(/[;,—.]/).map(s=>s.trim().slice(0,70)).filter(Boolean).slice(0,8)};
    }
  }
  const index=JSON.parse(show(deck.path,deck.upstreamCommit,"index.json"));
  src.deckMeta=Object.fromEntries(index.templates.map(x=>[x.slug,x]));
  const screenshots=vendorGit(deck.path,deck.upstreamCommit,["ls-tree","-r","--name-only",deck.upstreamCommit]).split("\n");
  for(const d of c.decks.decks){
    if(d.selectedUpload)src.deckMeta[d.id]=json("templates/presentations/"+d.metadata);
    src.deckPreviews[d.id]=screenshots.filter(p=>p.startsWith("screenshots/"+d.id+"-")&&p.endsWith(".png")).map(p=>"https://raw.githubusercontent.com/zarazhangrui/beautiful-html-templates/"+deck.upstreamCommit+"/"+p).sort();
  }
  for(const d of u.datasets)if(!Object.values(d.categories).includes("all"))src.knowledgeCsv[d.file]=show(u.upstream.checkout,u.upstream.revision,u.upstream.dataRoot+"/"+d.file);
  return core.extractHints(c,src);
}
function syncLocalDeckHints(c){
  let changed=false;
  // Curated deck metadata is local and can be reindexed without vendor checkout.
  for(const d of c.decks.decks.filter(x=>x.selectedUpload)){
    const old=c.hints.decks[d.id];
    const next=core.deckHint(json("templates/presentations/"+d.metadata),old?.previews||[]);
    if(JSON.stringify(old)!==JSON.stringify(next)){c.hints.decks[d.id]=next;changed=true;}
  }
  return changed;
}
function checkPaths(records,c,strict){
  const missing=new Set(),deferred=new Set(),pins={};
  const deck=c.library.items.find(x=>x.id==="beautiful-html-templates");
  const vp={[deck.path]:deck.upstreamCommit,[c.identities.upstream.checkout]:c.identities.upstream.revision,[c.knowledge.upstream.checkout]:c.knowledge.upstream.revision};
  for(const [root,pin] of Object.entries(vp)){
    if(exists(root+"/.git")){const actual=execFileSync("git",["rev-parse","HEAD"],{cwd:confined(root),encoding:"utf8"}).trim();if(actual!==pin)fail("Submodule revision mismatch: "+root);pins[root]="verified local revision";}
    else pins[root]="not initialized";
  }
  for(const r of records){
    for(const f of [r.record,...(r.files||[])]){
      const prefix=Object.keys(vp).find(p=>f.path.startsWith(p+"/"));
      if(prefix&&pins[prefix]==="not initialized"){deferred.add(f.path);continue;}
      if(!exists(f.path))missing.add(f.path);
    }
  }
  if(missing.size)fail("Missing indexed paths: "+[...missing].slice(0,15).join(", "));
  if(strict&&deferred.size)fail("Strict validation requires initialized submodules: "+Object.entries(pins).filter(x=>x[1]==="not initialized").map(x=>x[0]).join(", "));
  return {missing:0,deferredVendorPaths:deferred.size,pins};
}
function content(r,o){
  const f=o.file?r.files?.find(x=>x.path===o.file):r.files?.[0];
  if(!f)fail("No local source file for this resource. Use locate and its upstream link.");
  if(!exists(f.path))fail("Source not checked out: "+f.path+". Use locate for the pinned upstream link; initialize the submodule explicitly if needed.");
  if(!fs.statSync(confined(f.path)).isFile())fail("Source is a directory; use locate and choose a specific tracked file.");
  if(!/\.(md|json|html|css|tsx?|jsx?|cjs|mjs|py|csv|txt|svg|yml|yaml)$/i.test(f.path))fail("Not a supported text source");
  const prefix=KNOWN_VENDOR.find(p=>f.path.startsWith(p+"/"));
  let value=prefix&&r.pin?vendorGit(prefix,r.pin,["show",r.pin+":"+f.path.slice(prefix.length+1)]):read(f.path);
  if(r.selector?.column==="No"&&f.path.endsWith(".csv")){
    const id=r.selector.value==="all"?o.row:r.selector.value;
    if(!id)fail("Whole-stack reference: specify --row with an exact No value; do not dump the full CSV.");
    if(o.row&&r.selector.value!=="all"&&o.row!==r.selector.value)fail("Cannot retrieve unapproved row through another record");
    const rows=core.csv(value).filter(x=>x.No===String(id));
    if(rows.length!==1)fail("Expected one CSV row for "+id);
    value=JSON.stringify(rows[0],null,2);
  }
  const max=o.maxChars||16000;
  return {path:f.path,content:value.slice(0,max),truncated:value.length>max,totalCharacters:value.length};
}
const HELP="design_catalog.cjs <search QUERY|show ID|related ID|locate ID|validate|reindex|stats>\nOptions: --type identity|deck|template|component|animation|visualization|knowledge|application|runtime; --medium presentation|web|html|notion|document|visualization; --formality formal|informal|any (deck default formal); --category NAME; --limit 1..10 (default 3); --exclude ID (repeat); --include-candidates; show --content [--file PATH] [--row N] [--max-chars N]; validate --strict; reindex --refresh-upstream. JSON output; no network or writes except reindex.";
function args(argv){
  const [cmd,...rest]=argv,o={exclude:[]},pos=[];
  const flags=new Set(["include-candidates","content","strict","refresh-upstream"]),vals=new Set(["type","medium","formality","category","limit","exclude","file","row","max-chars"]);
  for(let i=0;i<rest.length;i++){
    let a=rest[i];if(!a.startsWith("--")){pos.push(a);continue;}
    a=a.slice(2);
    if(flags.has(a)){o[a.replace(/-([a-z])/g,(_,x)=>x.toUpperCase())]=true;continue;}
    if(!vals.has(a)||!rest[i+1]||rest[i+1].startsWith("--"))fail("Unknown or missing option: --"+a);
    const v=rest[++i],k=a.replace(/-([a-z])/g,(_,x)=>x.toUpperCase());if(a==="exclude")o.exclude.push(v);else o[k]=v;
  }
  for(const k of ["limit","maxChars"])if(o[k]!==undefined){const n=Number(o[k]);if(!Number.isInteger(n)||n<1||n>(k==="limit"?10:200000))fail("Invalid "+k);o[k]=n;}
  if(o.type&&!core.TYPES.includes(o.type))fail("Unknown type: "+o.type);
  if(o.formality&&!["formal","informal","any"].includes(o.formality))fail("Unknown formality");
  if(o.medium&&!["presentation","web","html","notion","document","visualization","applications"].includes(o.medium))fail("Unknown medium");
  return {cmd,o,pos};
}
function run(argv){
  if(!argv.length||argv[0]==="--help"||argv[0]==="help")return HELP;
  const {cmd,o,pos}=args(argv);
  if(["search","show","related","locate"].includes(cmd)&&!pos.length)fail("Query or resource ID required");
  if(["show","related","locate"].includes(cmd)&&pos.length!==1)fail("Use one exact resource ID");
  if(["validate","reindex","stats"].includes(cmd)&&pos.length)fail("Unexpected positional arguments");
  if(cmd==="validate"||cmd==="reindex"){
    const c=loadInputs(!(cmd==="reindex"&&o.refreshUpstream));
    if(cmd==="reindex"&&o.refreshUpstream)c.hints=refresh(c);
    const changedHints=syncLocalDeckHints(c);
    if(cmd==="validate"&&changedHints)fail("Local curated deck search hints are stale; run reindex");
    const trackedPaths=tracked();
    const records=core.build(c,trackedPaths),files=core.indexes(records),check=checkPaths(records,c,o.strict);
    if(cmd==="validate"){
      for(const [p,v] of Object.entries(files))if(!exists(p)||read(p)!==v)fail("Stale generated index: "+p+"; run reindex");
      const current=loadIndex();if(current.length!==records.length)fail("Index totals mismatch");
      const orphan=trackedPaths.filter(p=>/^index\/[a-z0-9-]+\.json$/.test(p)&&!(p in files));if(orphan.length)fail("Orphan generated index files: "+orphan.join(", "));
      return {valid:true,...core.stats(records),shards:JSON.parse(files['index/manifest.json']).shards.length,...check};
    }
    const previous=exists("index/manifest.json")?manifest():null;
    const old=previous?[...previous.shards,...(previous.lookups||[])].map(x=>x.path):[];
    if(o.refreshUpstream||changedHints)write(core.C.hints,JSON.stringify(c.hints,null,2)+"\n");
    for(const [p,v] of Object.entries(files))if(p!=="index/manifest.json"&&(!exists(p)||read(p)!==v))write(p,v);
    write("index/manifest.json",files["index/manifest.json"]);
    for(const p of old)if(!(p in files)&&/^index\/[a-z0-9-]+\.json$/.test(p)&&p!=="index/manifest.json"&&exists(p))fs.unlinkSync(confined(p));
    return {reindexed:true,...core.stats(records),shards:JSON.parse(files['index/manifest.json']).shards.length,...check};
  }
  if(!["search","show","related","locate","stats"].includes(cmd))fail("Unknown command: "+cmd);
  const records=loadIndex();
  if(cmd==="stats")return core.stats(records);
  if(cmd==="search")return core.search(records,pos.join(" "),o).map(core.compact);
  const r=core.get(records,pos[0]);
  if(cmd==="locate")return core.locate(r);
  if(cmd==="related")return core.related(records,r.id,o).map(core.compact);
  return o.content?{record:r,...content(r,o)}:r;
}
module.exports={run};
if(require.main===module){
  try{const r=run(process.argv.slice(2));console.log(typeof r==="string"?r:JSON.stringify(r,null,2));}
  catch(e){console.error("Design catalogue: "+e.message);process.exitCode=2;}
}
