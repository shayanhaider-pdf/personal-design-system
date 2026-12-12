"use strict";

/* Pure indexing and retrieval core. No I/O, network, model calls or vendor execution. */
const C = {
  library:"library.json", refs:"references/catalogue.json",
  decks:"templates/presentations/deck-catalogue.json",
  slides:"templates/presentations/html-ppt-curated/index.json",
  identities:"identities/index.json", knowledge:"knowledge/index.json",
  hints:"metadata/search-hints.json"
};
const PREFIX="templates/presentations/";
const SLIDES=PREFIX+"html-ppt-curated/";
const DASH="templates/web/dashboard-01/";
const REPO="https://github.com/shayanhaider-pdf/personal-design-system";
const TYPES=["identity","deck","template","component","animation","visualization","knowledge","application","runtime"];
const APPROVED=new Set(["existing-baseline","user-selected-reference","selected-working-template","selected-working-capability","user-approved","approved-reference","user-approved-reference-library"]);
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const words=s=>String(s||"").replace(/[-_/]/g," ").replace(/\s+/g," ").trim();
const title=s=>words(s).replace(/\b[a-z]/g,x=>x.toUpperCase());
const uniq=a=>[...new Set(a.filter(x=>typeof x==="string"&&x.trim()).map(x=>x.trim()))];
const short=(s,n=180)=>String(s||"").replace(/\s+/g," ").trim().slice(0,n);
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const arr=x=>Array.isArray(x)?x:[];
const isLocal=p=>typeof p==="string"&&!/^https?:\/\//.test(p);
function pathOK(p){return typeof p==="string"&&p.length>0&&!p.startsWith("/")&&!/[\\:\x00-\x1f]/.test(p)&&p.split("/").every(x=>x&&x!=="."&&x!=="..");}
function rowNumbers(d){return Object.values(d.categories).flatMap(x=>x==="all"?["all"]:x);}
function csv(text){
  let rows=[],r=[],v="",q=false;
  for(let i=0;i<text.length;i++){
    let c=text[i];
    if(c==='"'){if(q&&text[i+1]==='"'){v+='"';i++;}else if(q||v==="")q=!q;else v+=c;}
    else if(!q&&c===","){r.push(v);v="";}
    else if(!q&&c==="\n"){r.push(v.replace(/\r$/,""));if(r.some(Boolean))rows.push(r);r=[];v="";}
    else v+=c;
  }
  assert(!q,"Unclosed quoted CSV field");
  if(v||r.length){r.push(v.replace(/\r$/,""));if(r.some(Boolean))rows.push(r);}
  const h=rows.shift()||[];if(h.length)h[0]=h[0].replace(/^\uFEFF/,"");
  return rows.map(a=>Object.fromEntries(h.map((k,i)=>[k,a[i]||""])));
}
const kw=(s,n=12)=>uniq(String(s||"").split(/[,;|]/).map(x=>short(x,65))).slice(0,n);
function deckHint(m,previews=[]){return {tags:uniq([...arr(m.mood),...arr(m.tone),...arr(m.occasion),m.density]).map(x=>short(x,65)).slice(0,20),sourceDensity:short(m.density,35),previews:arr(previews).slice(0,3)};}
function extractHints(c,source){
  const a=c.identities,u=c.knowledge,lib=c.library.items;
  const deckPin=lib.find(x=>x.id==="beautiful-html-templates").upstreamCommit;
  const curatedPin=lib.find(x=>x.id==="frontend-slides-editable").upstreamCommit;
  const readme=source.identityReadme;
  const brand={};
  for(const l of readme.split("\n")){
    const m=l.match(/^- \[\*\*(.*?)\*\*\]\(https:\/\/getdesign\.md\/([^/]+)\/design-md\) - (.+)$/);
    if(m){let d=m[3].split(/\. |[—–]/).map(x=>x.trim());brand[m[2]]={title:m[1],tags:uniq(d.flatMap(x=>x.split(/[,;:]/)).map(x=>short(x,70))).slice(0,8)};}
  }
  const identities={};
  for(const x of a.items){const m=brand[x.id]||source.identityFallback?.[x.id];assert(m,"No upstream identity metadata: "+x.id);identities[x.id]=m;}
  const decks={};
  for(const d of c.decks.decks){
    const m=source.deckMeta[d.id];assert(m,"No source deck metadata: "+d.id);
    decks[d.id]=deckHint(m,source.deckPreviews[d.id]);
  }
  const knowledge={};
  for(const d of u.datasets){
    const domain=d.file.replace(/\.csv$/,"");
    if(rowNumbers(d).includes("all")){knowledge[d.file]={all:{title:title(domain.replace("stacks/",""))+" stack guidance",tags:["implementation","engineering","stack",words(domain)]}};continue;}
    const raw=source.knowledgeCsv[d.file];assert(typeof raw==="string","Missing CSV: "+d.file);
    const lookup=new Map();
    for(const x of csv(raw)){assert(!lookup.has(x.No),"Duplicate CSV ID "+d.file+":"+x.No);lookup.set(x.No,x);}
    const rows={};
    for(const id of rowNumbers(d)){
      const x=lookup.get(String(id));assert(x,"Approved CSV ID missing: "+d.file+":"+id);
      let label=x["Best Chart Type"]||x["Style Category"]||x["Pattern Name"]||x.Issue||x.UI_Category||x.Guideline||x["Font Pairing Name"]||x["Category"];
      if(d.file==="motion.csv")label=x.Category+" ("+x["Intensity Tier"]+")";
      assert(label,"No title "+d.file+":"+id);
      rows[id]={title:short(label,110),tags:uniq([x.Category,x["Data Type"],x.Type,x["Intensity Tier"],x.Platform,x["Recommended Pattern"],...kw(x.Keywords,10)]).map(t=>short(t,65)).slice(0,14)};
    }
    knowledge[d.file]=rows;
  }
  return {schemaVersion:1,pins:{identities:a.upstream.revision,knowledge:u.upstream.revision,decks:deckPin,curatedDecks:curatedPin},identities,decks,knowledge};
}
function build(c,tracked){
  const h=c.hints,lib=c.library.items, ids=c.identities, know=c.knowledge;
  assert(h.schemaVersion===1,"Unknown search-hints schema");
  assert(h.pins.identities===ids.upstream.revision&&h.pins.knowledge===know.upstream.revision&&h.pins.decks===lib.find(x=>x.id==="beautiful-html-templates").upstreamCommit&&h.pins.curatedDecks===lib.find(x=>x.id==="frontend-slides-editable").upstreamCommit,"Upstream pins changed: refresh search hints before reindexing");
  const out=[],seen=new Set(),paths=new Set(tracked);
  const local=(path,role="original")=>({path,role});
  const canonical=(path,key)=>({path,key});
  const add=(x)=>{
    assert(!seen.has(x.id),"Duplicate canonical ID "+x.id);
    assert(TYPES.includes(x.kind)&&x.id&&x.title&&x.status,"Invalid record "+x.id);
    assert(pathOK(x.record.path),"Unsafe canonical metadata path "+x.id);
    for(const f of x.files||[])assert(pathOK(f.path),"Unsafe source path "+x.id);
    seen.add(x.id);x.tags=uniq(x.tags||[]).map(t=>short(t,80));x.medium=uniq(x.medium||[]);x.summary=short(x.summary,190);
    x.approved=APPROVED.has(x.status);out.push(x);
  };
  add({id:"identity:personal",kind:"identity",title:"Personal default",category:"Default",medium:["any"],status:"user-approved",summary:"Default personal visual language; project alternatives do not modify it.",tags:["white first","monochrome","Geist","lime","adaptive accent","Swiss","minimal"],files:[local("DESIGN.md","policy"),local("tokens.json","policy"),local("typeset.css","policy")],record:canonical(C.identities,"default")});
  for(const i of ids.items){
    const m=h.identities[i.id];assert(m,"Missing identity search hints: "+i.id);
    add({id:"identity:"+i.id,kind:"identity",title:m.title,category:i.category,medium:["any"],status:i.status,summary:short(m.tags.slice(0,3).join("; "),150),tags:[i.category,...m.tags],files:[local(i.spec)],source:i.source,preview:i.preview,detail:i.detail,record:canonical(C.identities,i.id),pin:ids.upstream.revision,license:ids.upstream.license,previewKind:"hosted-reconstructed-preview"});
  }
  const refs=new Map(c.refs.items.map(x=>[x.id,x]));
  for(const d of c.decks.decks){
    let m=h.decks[d.id];assert(m,"Missing deck search hints: "+d.id);
    let r=refs.get("presentation-"+d.id),p=PREFIX+d.path;
    let files=[local(p),local(PREFIX+d.metadata)];
    // Only list a design.md if present in the selected source checkout or pinned upstream tree.
    let design=PREFIX+d.path.replace(/template\.html$/,"design.md");
    if(paths.has(design)||(!d.selectedUpload&&sourcePathAllowed(design)))files.push(local(design));
    add({id:"deck:"+d.id,kind:"deck",title:d.name,category:"Full deck",medium:["presentation","html"],status:"user-approved",formality:d.formality,businessEligible:d.businessEligible,curated:d.selectedUpload,summary:short((r?.usefulElements||m.tags.slice(0,3)).join("; "),150),tags:[d.formality,...m.tags,...arr(r?.usefulElements),r?.tone,r?.density,"presentation","slides","deck"],sourceDensity:m.sourceDensity,compositionDensity:r?.density,files,source:d.source,previews:m.previews,previewKind:d.selectedUpload?"upstream same-slug screenshot; not proof of selected version":"upstream screenshot",record:canonical(C.decks,d.id),aliases:r?[r.id]:[],pin:d.selectedUpload?h.pins.curatedDecks:h.pins.decks,license:"MIT"});
  }
  function sourcePathAllowed(p){return p.startsWith(PREFIX+"beautiful-html-templates/templates/");}
  const slideTags={"two-column":["two column","comparison","side by side","split layout","before after"],"three-column":["three column","comparison","grid"],"pros-cons":["tradeoffs","comparison","decision"],"chart-line":["line chart","trend","time series","evidence"],"kpi-grid":["metrics","dashboard","KPI","cards"],"flow-diagram":["process","flowchart","steps","diagram"],"process-steps":["workflow","sequence","process"],"stat-highlight":["metric","big number","evidence"],"image-text-split":["two column","image text","editorial"]};
  for(const s of c.slides.slides){
    add({id:"slide:"+s.id,kind:"component",title:title(s.id),category:s.category,medium:["presentation","html"],status:"user-approved",formality:"agnostic",businessEligible:true,summary:words(s.id)+" composition; native recreation for PPTX",tags:[words(s.id),s.category,...arr(slideTags[s.id]),"individual slide","layout"],files:[local(SLIDES+s.path),local(SLIDES+"assets/base.css"),local(SLIDES+"AGENTS.md","instructions")],preview:SLIDES+s.path,previewKind:"original HTML",source:c.slides.source,pin:c.slides.upstreamCommit,license:c.slides.license,record:canonical(C.slides,s.id)});
  }
  const dash=lib.find(x=>x.id==="dashboard-01"), dr=refs.get("web-dashboard-baseline");
  assert(dash,"Missing dashboard baseline");
  add({id:"template:dashboard-01",kind:"template",title:"Dashboard 01",category:"Dashboard",medium:["web","html","notion"],status:dash.status,summary:arr(dr?.usefulElements).join("; "),tags:["dashboard","analytics","operations","KPI","charts","table","sidebar",...arr(dr?.usefulElements)],files:[local(dash.web,"working-template"),local(dash.notion,"working-template"),local(dash.spec,"instructions")],source:dash.source,preview:dash.spec,previewKind:"layout specification",record:canonical(C.library,dash.id),aliases:["web-dashboard-baseline"],pin:dash.upstreamCommit});
  for(const p of [...paths].filter(p=>p.startsWith(DASH+"components/")&&p.endsWith(".tsx")).sort()){
    const n=p.split("/").pop().replace(/\.tsx$/,""),group=p.includes("/ui/")?"ui":"dashboard";
    add({id:"component:dashboard-"+group+"-"+n,kind:"component",title:title(n),category:group==="ui"?"UI primitives":"Dashboard elements",medium:["web","html"],status:dash.status,summary:words(n)+" from Dashboard 01; inspect imports before adapting",tags:[words(n),group,"react","shadcn",n.includes("chart")?"visualization":"",n.includes("nav")?"navigation":""],files:[local(p,"working-template"),local(DASH+"package.json","dependency-manifest")],record:canonical(C.library,dash.id),source:dash.source,pin:dash.upstreamCommit});
  }
  for(const x of lib.filter(x=>["compact-agenda","presentation-editor"].includes(x.id))){
    let agenda=x.id==="compact-agenda";
    add({id:(agenda?"component:":"runtime:")+x.id,kind:agenda?"component":"runtime",title:title(x.id),category:agenda?"Agenda":"Presentation editor",medium:agenda?["presentation","html"]:["html","presentation"],status:x.status,summary:agenda?"Compact agenda, divider and soft variants":"Single shared editable HTML presentation runtime",tags:[...arr(x.useCases),...arr(x.variants),words(x.id),agenda?"navigation":"editor"],files:[x.implementation,x.demo,x.instructions,x.runtime,x.builder,x.tests].filter(Boolean).map(p=>local(p,p===x.instructions?"instructions":"working-template")),preview:x.demo,record:canonical(C.library,x.id),source:x.source,pin:x.upstreamCommit});
  }
  if(paths.has(SLIDES+"assets/animations/animations.css"))add({id:"animation:slide-css",kind:"animation",title:"Slide CSS animation library",category:"Presentation motion",medium:["html","presentation","web"],status:"user-approved",summary:"Original curated slide animation styles; adapt timing and reduced motion",tags:["animation","motion","transition","CSS","slides"],files:[local(SLIDES+"assets/animations/animations.css")],record:canonical(C.slides,"assets/animations/animations.css"),source:c.slides.source,pin:c.slides.upstreamCommit,license:c.slides.license});
  // Future first-class entries must be explicitly catalogued; no blind filesystem scanning.
  const aggregateIds=new Set(["dashboard-01","beautiful-html-templates","html-ppt-curated","frontend-slides-editable","presentation-editor","compact-agenda","cross-format-reference-catalogue","cross-format-original-specimens","approved-external-identities","approved-ui-ux-knowledge"]);
  const genericKinds={layout:"template","reusable-element":"component","full-application-reference":"application","full-deck-reference":"deck"};
  for(const x of lib.filter(x=>!aggregateIds.has(x.id)&&x.type!=="collection")){
    const kind=genericKinds[x.type]||x.type;
    assert(TYPES.includes(kind),"Unrecognized library item type: "+x.id+" / "+x.type);
    assert(typeof x.id==="string"&&x.id&&x.status&&x.title&&Array.isArray(x.medium)&&x.medium.length,"New library item needs id, title, type, status, medium: "+x.id);
    assert(kind!=="deck","Register complete decks in the authoritative deck catalogue: "+x.id);
    assert(kind!=="identity"&&kind!=="knowledge","Use the authoritative identity or knowledge manifests: "+x.id);
    const files=[...arr(x.files).map(f=>typeof f==="string"?local(f,"working-template"):f),...(!arr(x.files).length&&x.path?[local(x.path,"working-template")]:[])];
    assert(files.length||x.source,"New library item needs exact files or an external source: "+x.id);
    add({id:kind+":"+x.id,kind,title:x.title,category:x.category||kind,medium:x.medium,status:x.status,summary:x.summary||arr(x.useCases).join("; "),tags:[...arr(x.tags),...arr(x.useCases),x.tone,x.density],files,source:x.source,pin:x.upstreamCommit,license:x.license,preview:x.preview,previewKind:x.previewKind,record:canonical(C.library,x.id),aliases:arr(x.aliases)});
  }
  for(const r of c.refs.items){
    if(r.id==="web-dashboard-baseline"||out.some(x=>arr(x.aliases).includes(r.id)))continue;
    const animate=r.id==="web-orbit-cards-hero"||r.id==="web-glyph-fan-motion"||r.type.includes("mechanism");
    const kind=animate?"animation":r.category==="visualizations"?"visualization":r.type==="full-application-reference"?"application":"template";
    const med={presentations:"presentation",web:"web",visualizations:"visualization",notion:"notion",documents:"document"}[r.category]||r.category;
    const files=[...arr(r.files).map(f=>typeof f==="string"?local(f):f),...[r.originalPrompt,r.instructions,r.implementation,r.localPath,r.spec].filter(isLocal).map(p=>local(p,"instructions"))];
    // Candidate previews may be external or in the existing specimen gallery; do not imply source is copied.
    add({id:"ref:"+r.id,kind,title:r.title,category:r.subcategory||r.category,medium:uniq([med,...arr(r.crossListedUnder).map(x=>x.toLowerCase()),...(med==="web"?["html"]:[])]),status:r.status,summary:arr(r.usefulElements).slice(0,3).join("; "),tags:[r.type,r.tone,r.density,...arr(r.tags),...arr(r.useCases),...arr(r.usefulElements)],source:r.pinnedSource||r.source,preview:r.previewImage||r.preview,previewKind:r.previewImage?"linked preview image":"linked reference",files,record:canonical(C.refs,r.id),aliases:arr(r.aliases),pin:r.upstreamCommit,license:r.licenseEvidence?.license,reusePolicy:short(r.reusePolicy,240)});
  }
  for(const d of know.datasets){
    const rows=h.knowledge[d.file];assert(rows,"Missing knowledge search hints: "+d.file);
    for(const [category,list] of Object.entries(d.categories))for(const n of list==="all"?["all"]:list){
      const m=rows[n];assert(m,"Missing knowledge row hints: "+d.file+":"+n);
      const path=know.upstream.checkout+"/"+know.upstream.dataRoot+"/"+d.file;
      add({id:"knowledge:"+d.file+":"+n,kind:"knowledge",title:m.title,category,medium:["any"],status:"approved-reference",summary:short(m.tags.slice(0,4).join("; "),130),tags:[category,words(d.file.replace(/\.csv$/,"")),...m.tags],files:[local(path)],selector:{column:"No",value:String(n),scope:n==="all"?"whole-stack-reference":"single-row"},record:canonical(C.knowledge,d.file+":"+n),pin:know.upstream.revision,license:know.upstream.license,source:know.upstream.repository+"/blob/"+know.upstream.revision+"/"+know.upstream.dataRoot+"/"+d.file});
    }
  }
  for(const b of know.illustrativeBundles){
    const d=know.datasets.find(x=>x.file===b.source);assert(d,"Unknown bundle dataset");
    add({id:"knowledge:bundle:"+slug(b.title),kind:"knowledge",title:b.title,category:b.category,medium:["any"],status:"approved-reference",summary:"Illustrative review bundle, not an upstream rule. Search relevant individual rows.",tags:[b.title,b.category,"review bundle"],files:[],record:canonical(C.knowledge,b.title),selector:{scope:"illustrative-bundle",dataset:d.file}});
  }
  const aliases=new Set();for(const r of out)for(const a of arr(r.aliases)){assert(!seen.has(a)&&!aliases.has(a),"Duplicate alias: "+a);aliases.add(a);}
  return out.sort((a,b)=>a.id.localeCompare(b.id,"en"));
}
const shard=r=>r.kind==="identity"?"identity-"+slug(r.category):r.kind==="knowledge"?(r.selector?.scope==="illustrative-bundle"?"knowledge-bundles":r.selector?.scope==="whole-stack-reference"?"knowledge-stacks":"knowledge-"+slug(r.record.key.split(":")[0].replace(/\.csv$/,""))):r.kind==="deck"?"templates-decks":r.kind==="component"?"components-"+(r.id.startsWith("slide:")?"slides":r.medium.includes("web")?"web":"other"):r.kind==="animation"?"animations":r.kind==="visualization"?"visualizations":r.kind==="runtime"?"runtime":"templates-"+slug(r.medium[0]||"other");
function indexes(records){
  const grouped={};for(const r of records)(grouped[shard(r)]??=[]).push(r);
  const files={},manifest={schemaVersion:1,recordCount:records.length,approvedCount:records.filter(r=>r.approved).length,shards:[]};
  for(const k of Object.keys(grouped).sort()){
    const rows=grouped[k],chunks=[];let current=[],size=0;
    for(const r of rows){
      const n=JSON.stringify(r).length+2;
      if(current.length&&(current.length>=12||size+n>10000)){chunks.push(current);current=[];size=0;}
      current.push(r);size+=n;
    }
    if(current.length)chunks.push(current);
    for(let i=0;i<chunks.length;i++){
      const rows=chunks[i],p="index/"+k+(chunks.length>1?"-"+String(i+1).padStart(2,"0"):"")+".json";
      files[p]="[\n"+rows.map(x=>JSON.stringify(x)).join(",\n")+"\n]\n";
      manifest.shards.push({path:p,count:rows.length,kinds:uniq(rows.map(r=>r.kind)),medium:uniq(rows.flatMap(r=>r.medium)),first:rows[0].id,last:rows.at(-1).id});
    }
  }
  // Connector-only agents can search compact, type-specific lookup lists, then fetch one exact line.
  manifest.lookups=[];
  for(const k of Object.keys(grouped).sort()){
    const shards=manifest.shards.filter(s=>s.path==="index/"+k+".json"||new RegExp("^index/"+k+"-\\d\\d\\.json$").test(s.path));
    const lines=[];
    for(const s of shards){
      const rows=JSON.parse(files[s.path]);
      rows.forEach((r,i)=>lines.push([r.id,r.title,r.status,uniq(r.tags).slice(0,7).map(x=>short(x,36)).join(" | "),s.path,i+2]));
    }
    const p="index/lookup-"+k+".json";
    files[p]="[\n"+lines.map(x=>JSON.stringify(x)).join(",\n")+"\n]\n";
    manifest.lookups.push({path:p,count:lines.length,kind:grouped[k][0].kind});
  }
  files["index/manifest.json"]='{"schemaVersion":1,"recordCount":'+manifest.recordCount+',"approvedCount":'+manifest.approvedCount+',"shards":[\n'+manifest.shards.map(x=>JSON.stringify(x)).join(",\n")+'\n],"lookups":[\n'+manifest.lookups.map(x=>JSON.stringify(x)).join(",\n")+'\n]}\n';return files;
}
const STOP=new Set("a an and the for of in with to from on i my make create build show find give me need using use".split(" "));
const ALIAS={slides:"presentation",slide:"presentation",pptx:"presentation",powerpoint:"presentation",decks:"deck",charts:"chart",animations:"animation",components:"component",templates:"template",layouts:"layout",dashboards:"dashboard",apps:"application",interfaces:"interface",analytical:"analytics",analysis:"analytics",comparing:"comparison",compare:"comparison",columns:"column",visualisations:"visualization",visualizations:"visualization",motion:"animation",graphs:"chart",corporate:"business",executive:"management"};
function tokens(s){return new Set((String(s||"").toLowerCase().match(/[a-z0-9]+/g)||[]).filter(t=>!STOP.has(t)).map(t=>ALIAS[t]||t));}
const overlap=(a,b)=>[...a].filter(x=>b.has(x)).length;
function eligible(r,o){
  if(!o.includeCandidates&&!r.approved)return false;
  if(o.type&&!(r.kind===o.type||o.type==="template"&&["deck","application"].includes(r.kind)||o.type==="template"&&r.kind==="animation"&&r.id.startsWith("ref:")||o.type==="animation"&&r.kind==="template"&&r.tags.some(t=>/animation|motion|parallax|scroll.storytelling/i.test(t))))return false;
  if(o.medium&&!(r.medium.includes("any")||r.medium.includes(o.medium)))return false;
  if(o.category&&slug(r.category)!==slug(o.category))return false;
  if(r.kind==="deck"){
    const f=o.formality||"formal";
    if(f==="formal"&&!r.businessEligible)return false;
    if(f==="informal"&&!["informal","both"].includes(r.formality))return false;
  }
  return !arr(o.exclude).includes(r.id);
}
function search(records,q,o={}){
  const w=tokens(q);if(!w.size)return [];
  const n=records.length,df={};for(const r of records){const t=tokens([r.title,r.summary,r.kind,r.category,r.medium.join(" "),r.tags.join(" ")].join(" "));for(const x of w)if(t.has(x))df[x]=(df[x]||0)+1;}
  const weight=x=>1+Math.log((n+1)/((df[x]||0)+1));
  const result=[];
  for(const r of records){
    if(!eligible(r,o))continue;
    const id=tokens(r.id+" "+r.title+" "+arr(r.aliases).join(" ")),tag=tokens(r.tags.join(" ")),desc=tokens(r.summary+" "+r.category+" "+r.kind+" "+r.medium.join(" "));
    let score=0,matched=0;for(const x of w){let v=id.has(x)?6:tag.has(x)?3:desc.has(x)?1:0;if(v){score+=v*weight(x);matched++;}}
    if(!matched)continue;
    if(q.trim().toLowerCase()===r.id.toLowerCase()||q.trim().toLowerCase()===r.title.toLowerCase())score+=1000;
    score*=0.5+0.5*matched/w.size;
    if(r.curated)score+=0.35;
    result.push({record:r,score});
  }
  return result.sort((a,b)=>b.score-a.score||a.record.id.localeCompare(b.record.id,"en")).slice(0,o.limit||3).map(x=>x.record);
}
function get(records,id){const r=records.find(x=>x.id===id||arr(x.aliases).includes(id));assert(r,"Unknown design resource: "+id);return r;}
function related(records,id,o={}){const r=get(records,id);return search(records,r.title+" "+r.tags.join(" "),{...o,exclude:[...arr(o.exclude),r.id]});}
function compact(r){const x={id:r.id,title:r.title,kind:r.kind,category:r.category,summary:r.summary,status:r.status};if(r.formality)x.formality=r.formality;if(r.preview)x.preview=r.preview;if(r.previews?.length)x.previews=r.previews.slice(0,2);if(r.previewKind)x.previewKind=r.previewKind;if(r.files?.length)x.path=r.files[0].path;if(r.selector)x.selector=r.selector;if(r.source&&!x.path)x.source=r.source;return x;}
function locate(r){return {id:r.id,metadata:r.record,files:r.files,source:r.source,pin:r.pin,selector:r.selector,license:r.license,policy:"Modify canonical metadata or explicitly requested working templates only. Preserve originals; create a separate project-local derivative for adaptation.",preview:r.preview,previews:r.previews,previewKind:r.previewKind};}
function stats(records){const kinds={};for(const r of records)kinds[r.kind]=(kinds[r.kind]||0)+1;return {total:records.length,approved:records.filter(x=>x.approved).length,candidates:records.filter(x=>!x.approved).length,kinds};}
module.exports={C,TYPES,csv,deckHint,extractHints,build,indexes,search,get,related,compact,locate,stats,pathOK,eligible,shard};
