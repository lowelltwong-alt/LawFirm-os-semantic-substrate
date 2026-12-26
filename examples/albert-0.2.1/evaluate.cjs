"use strict";
const {incomplete}=require("./review.cjs");
const {rank}=require("./rank.cjs");
const {panel}=require("./panel.cjs");
function evaluate(){
  const seen=new Set(),decisions=[];
  for(const row of panel){
    const {id,family,docs,query}=row;
    if(seen.has(id)||new Set(docs.map(d=>d.id)).size!==docs.length)throw Error("ID collision");
    seen.add(id);
    const ranks=rank(query,docs);
    const absent=rank(query,docs.filter(d=>d.allowed===true));
    if(JSON.stringify(absent)!==JSON.stringify(ranks))throw Error("Hidden document influenced ranking");
    decisions.push({id,family,...ranks});
  }
  function report(runs,arm){
    const out={answerable:0,first:0,falseEmpty:0,noMatch:0,falsePositive:0,relevant:0,found:0,irrelevant:0,denied:0};
    for(const r of runs){
      const hits=r[arm].slice(0,5);
      if(r.key.length){
        out.answerable++;
        if(r.key.includes(hits[0]))out.first++;
        if(!hits.length)out.falseEmpty++;
      }else{
        out.noMatch++;
        if(hits.length)out.falsePositive++;
      }
      out.relevant+=r.key.length;
      for(const hit of hits){
        if(!r.visible.includes(hit))out.denied++;
        if(r.key.includes(hit))out.found++;else out.irrelevant++;
      }
    }
    if(out.denied)throw Error("denied result");
    return out;
  }
  const stress=[];
  for(const [i,c] of panel.entries()){
    const r=decisions[i];
    r.key=c.expected;
    r.visible=c.docs.filter(d=>d.allowed===true).map(d=>d.id);
    if(r.key.some(id=>!r.visible.includes(id)))throw Error("ineligible key");
    r.pending=incomplete(c.query,c.docs,r);
    r.incomplete=r.pending.map(x=>x.id);
    r.reviewOnly=r.lexical.filter(id=>!r.exact.includes(id));
    // Post-unblinding sensitivity only. Keep the original text and permissions.
    if(r.key.length!==1)continue;
    const target=c.docs.find(d=>d.id===r.key[0]);
    const missing=Object.keys(c.query.filters).sort().find(k=>Object.hasOwn(target.fields,k));
    if(!missing)continue;
    const fields={...target.fields};delete fields[missing];
    const docs=c.docs.map(d=>d===target?{...target,fields}:d);
    const change=rank(c.query,docs);
    const pending=incomplete(c.query,docs,change);
    stress.push({pending,incomplete:pending.map(x=>x.id),id:r.id,key:r.key,visible:r.visible,missing,...change,
      reviewOnly:change.lexical.filter(id=>!change.exact.includes(id))});
  }
  function compare(runs){
    return {lexical:report(runs,"lexical"),exact:report(runs,"exact"),
      incomplete:report(runs,"incomplete"),leadsOnly:report(runs,"reviewOnly")};
  }
  return {original:compare(decisions),masked:compare(stress),decisions,stress};
}
module.exports={evaluate};
