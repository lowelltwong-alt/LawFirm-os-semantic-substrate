"use strict";
// Locked before opening the evaluator's cases. Equal text preprocessing and lexical scores.
const tokens=s=>(s||"").toLowerCase().match(/[a-z0-9]+/g)||[];
function rank(query,docs) {
  const visible=docs.filter(d=>d.allowed===true);
  const words=visible.map(d=>tokens(d.text)), n=words.length;
  const avg=words.reduce((s,w)=>s+w.length,0)/(n||1)||1;
  const terms=[...new Set(tokens(query.text))];
  const weights=terms.map(t=>Math.log((n+1)/(.5+words.filter(w=>w.includes(t)).length)));
  const filters=Object.entries(query.filters||{});
  const scored=visible.map((d,i)=>{
    const score=terms.reduce((s,t,j)=>{
      const f=words[i].filter(w=>w===t).length;
      return s+weights[j]*f*2.2/(f+1.2*(.25+.75*words[i].length/avg));
    },0);
    const match=filters.length>0&&filters.every(([k,v])=>typeof v==="string"&&v.trim()&&d.fields?.[k]===v);
    return {id:d.id,score,match};
  }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
  const lexical=scored.filter(d=>d.score>0).map(d=>d.id);
  const exact=scored.filter(d=>d.match&&d.score>0).map(d=>d.id);
  return {lexical,exact};
}
module.exports={rank};
