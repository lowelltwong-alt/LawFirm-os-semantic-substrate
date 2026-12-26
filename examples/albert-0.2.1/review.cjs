"use strict";
// Exploratory after unblinding. Noncontradictory incomplete leads remain outside exact results.
function incomplete(query,docs,ranks) {
  const requested=Object.entries(query.filters);
  return ranks.lexical.flatMap(id=>{
    const doc=docs.find(d=>d.id===id&&d.allowed===true);
    if(!doc||ranks.exact.includes(id))return [];
    const values=doc.fields||{};
    if(requested.some(([k,v])=>Object.hasOwn(values,k)&&values[k]!==v))return [];
    const missing=requested.filter(([k])=>!Object.hasOwn(values,k)).map(([k])=>k);
    if(!missing.length||missing.length===requested.length)return [];
    return [{id,missing,use:"investigation only",authorization:"none"}];
  });
}
module.exports={incomplete};
