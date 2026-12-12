"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{execFileSync}=require("node:child_process");
const core=require("../scripts/design_catalog_core.cjs"),cli=require("../scripts/design_catalog.cjs");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8"),inputs=()=>Object.fromEntries(Object.entries(core.C).map(([k,p])=>[k,JSON.parse(read(p))]));
const tracked=()=>execFileSync("git",["ls-files","-z"],{cwd:root,encoding:"utf8"}).split("\0").filter(Boolean);
const records=core.build(inputs(),tracked());
test("canonical sources reproduce every generated shard and locator",()=>{
  const files=core.indexes(records),m=JSON.parse(files["index/manifest.json"]);
  for(const [p,v] of Object.entries(files))assert.equal(read(p),v,p);
  assert.equal(new Set(records.map(r=>r.id)).size,records.length);
  assert.equal(m.recordCount,records.length);
  const seen=new Set();
  for(const l of m.lookups)for(const r of JSON.parse(files[l.path])){
    assert.equal(JSON.parse(files[r[4]].split("\n")[r[5]-1].replace(/,$/,"")).id,r[0]);assert.ok(!seen.has(r[0]));seen.add(r[0]);
  }
  assert.equal(seen.size,records.length);
  for(const s of m.shards){assert.ok(s.count<=12);assert.ok(files[s.path].length<=10050);}
});
test("bounded positive and negative searches, aliases, policy filters",()=>{
  for(const [q,type,id] of [
    ["formal analytical presentation","deck","deck:cartesian"],["two column comparison","component","slide:two-column"],
    ["accessible chart","knowledge","knowledge:bundle:accessible-chart-labelling"],
    ["orbit animation","animation","ref:web-orbit-cards-hero"],["Jellyfin","application","ref:app-jellyfin"],["slack","identity","identity:slack"]
  ]){const hits=core.search(records,q,{type});assert.ok(hits.some(r=>r.id===id),q);assert.ok(hits.length<=3);assert.ok(JSON.stringify(hits.map(core.compact)).length<4000);}
  assert.deepEqual(core.search(records,"asdfxyzxyz"),[]);
  assert.ok(core.search(records,"deck",{type:"deck",limit:10}).every(r=>r.businessEligible));
  assert.ok(core.search(records,"deck",{type:"deck",formality:"informal",limit:10}).every(r=>["informal","both"].includes(r.formality)));
  assert.ok(core.search(records,"documentation",{type:"template",limit:10}).every(r=>r.approved));
  assert.ok(core.search(records,"Starlight documentation",{type:"template",includeCandidates:true}).some(r=>r.id==="ref:web-starlight-docs"));
  assert.ok(!core.search(records,"formal analytical presentation",{type:"deck",exclude:["deck:cartesian"]}).some(x=>x.id==="deck:cartesian"));
  assert.equal(core.get(records,"presentation-cartesian").id,"deck:cartesian");
  assert.ok(core.related(records,"slide:two-column",{type:"component"}).every(x=>x.id!=="slide:two-column"));
});
test("future catalogue intake, duplicate IDs and path boundaries",()=>{
  let c=inputs();c.library.items.push({id:"test-reusable",title:"Test reusable specimen",type:"component",status:"candidate-reference",medium:["html"],tags:["specialfixture"],files:["tokens.json"]});
  let rs=core.build(c,tracked());assert.ok(core.get(rs,"component:test-reusable"));
  assert.deepEqual(core.search(rs,"specialfixture"),[]);
  assert.equal(core.search(rs,"specialfixture",{includeCandidates:true})[0].id,"component:test-reusable");
  c.library.items.push(c.library.items.at(-1));assert.throws(()=>core.build(c,tracked()),/Duplicate canonical ID/);
  assert.ok(!core.pathOK("../outside"));assert.ok(!core.pathOK("C:/outside"));assert.ok(!core.pathOK("a/../outside"));
});
test("CSV selection handles escaped quotes and embedded lines",()=>{
  assert.deepEqual(core.csv('No,Issue,Notes\r\n1,"a,b","line one\nline ""two"""\r\n'),[{No:"1",Issue:"a,b",Notes:'line one\nline "two"'}]);
  assert.throws(()=>core.csv('No,Title\n1,"unclosed'),/Unclosed/);
});
test("CLI uses actual generated index; validates and retrieves bounded text",()=>{
  assert.equal(cli.run(["stats"]).total,records.length);
  assert.equal(cli.run(["search","two column comparison","--type","component","--limit","1"])[0].id,"slide:two-column");
  const x=cli.run(["locate","knowledge:charts.csv:1"]);assert.deepEqual(x.selector,{column:"No",value:"1",scope:"single-row"});assert.ok(x.pin);
  const s=cli.run(["show","slide:two-column","--content","--max-chars","120"]);assert.equal(s.content.length,120);assert.equal(s.truncated,true);
  assert.throws(()=>cli.run(["show","slide:two-column","--content","--file","../tokens.json"]),/No local source file/);
  assert.throws(()=>cli.run(["search","chart","--limit","11"]),/Invalid limit/);
  assert.equal(cli.run(["validate"]).valid,true);
});
