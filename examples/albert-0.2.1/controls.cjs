"use strict";
// Closed synthetic comparison only. The harness, never a search result, supplies the trusted answer.
const sample=require("../albert-0.2/assignment.json").example;
const str=x=>typeof x==="string" && x.length>0 && x.trim()===x && !/[\x00-\x1F\x7F]/.test(x);
const iso=x=>str(x)&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const identifiers=a=>Array.isArray(a)&&[...a].every(str)&&new Set(a).size===a.length;
const plain=x=>!!x&&Object.getPrototypeOf(x)===Object.prototype;
const canonical=x=>JSON.stringify(x,(_,v)=>plain(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const matches=(x,keys)=>plain(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
function category(list,value,scope,revision) {
  try {
  if (!matches(list,["scope","revision","status","verified","capped","values"]) ||
      ![scope,revision,value].every(str)||list.scope!==scope||list.revision!==revision||
      !["examples","complete"].includes(list.status)||!identifiers(list.values)||
      typeof list.capped!=="boolean"||list.verified!==true) return "unknown";
  if (list.values.includes(value)) return "present";
  return list.status==="complete"&&list.verified&&!list.capped?"absent":"unknown";
  } catch {return "unknown";}
}
function population(question,evidence,output,verify) {
  try {
    const group=[question,evidence,output], keys=["metric","denominator","ids","from","until","scope","revision"];
    if (!group.every(x=>matches(x,keys)&&[x.metric,x.scope,x.revision].every(str)&&
      identifiers(x.ids)&&x.ids.length>0&&x.ids.length===x.denominator&&iso(x.from)&&iso(x.until)&&x.from<x.until)) return false;
    const key=x=>canonical({...x,ids:[...x.ids].sort()});
    const first=key(question);
    const ids=[...question.ids];
    const unchanged=()=>group.every(x=>matches(x,keys)&&key(x)===first);
    return unchanged()&&group.every(x=>verify(x)===true)&&
      group.every(x=>ids.every(id=>verify(x,id)===true))&&unchanged();
  } catch {return false;}
}
const fields=["tenant","firm","matter","engagement","proceeding","jurisdiction","policy","claim","client",
  "program","carrier","task","grade","verifiedDate","purpose"];
function requestFor(a) {
  return {...Object.fromEntries(fields.map(k=>[k,a.scope[k]])),revision:a.selected.revision,
    clause:a.selected.clause,sha256:a.selected.sha256,asOf:a.asOf,knownBy:a.knownBy,user:"Examiner"};
}
function binder(trusted) {
  const pin=canonical(trusted);
  return function bind(answer,request,nowAllowed) {
    try {
      if (typeof nowAllowed!=="function"||!plain(answer)||answer.state!=="comparison"||
          answer.authorization!=="none"||!answer.selected||canonical(answer)!==pin) return false;
      const expected=requestFor(trusted),keys=Object.keys(expected);
      const aligned=()=>matches(request,keys)&&keys.every(k=>str(request[k])&&request[k]===expected[k]);
      if (!aligned()) return false;
      const deps=[answer.assignment,answer.selected,...answer.findings,...answer.options,...answer.leads];
      const allowed=()=>deps.every(d=>str(d.source)&&nowAllowed(d.source,request)===true);
      return allowed()&&allowed()&&aligned()&&canonical(answer)===pin;
    } catch {return false;}
  };
}
module.exports={category,population,requestFor,binder,bind:binder(sample)};
