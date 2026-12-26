"use strict";
// Read the pinned 0.2 demonstration without modifying its seals, fixtures or semantics.
const {binder,requestFor,category}=require("./controls.cjs");
function bridgeTests(loadLegacy) {
  const tests=[];
  function check(name,ok){if(!ok)throw Error(name);tests.push(name);}
  const yes=()=>true;
  const hold={state:"hold",authorization:"none",selected:null};
  function compare(variant,request,allow,lists){
    const answer=loadLegacy(variant,allow);
    if(answer.state!=="comparison"||!binder(answer)(answer,request,allow))return hold;
    for(const key of ["carrier","program"]){
      const list=lists[key];
      if(category(list,request[key],request.jurisdiction+"-"+key,request.revision)!=="present"||
        list.status!=="complete"||list.capped)return hold;
    }
    return {state:"comparison",authorization:"none",selected:answer.selected};
  }
  for(const variant of ["A","B","June"]){
    const a=loadLegacy(variant,yes),q=requestFor(a);
    const lists=Object.fromEntries(["carrier","program"].map(key=>[key,{values:[q[key]],status:"complete",
      verified:true,capped:false,scope:"East-"+key,revision:q.revision}]));
    const run=(request=q,allow=yes,context=lists)=>compare(variant,request,allow,context);
    const valid=run();
    check(variant+" selected",valid.selected.minutes===({A:60,B:48,June:30})[variant]);
    for(const [key,wrong] of Object.entries({program:q.program==="Road"?"Yard":"Road",client:"Driver",
      carrier:"Summit",grade:"partner",verifiedDate:"2026-06-29",task:"appeal",revision:"v99",
      claim:"other",policy:"other",clause:"other"}))
      check(variant+" conflicting "+key,run({...q,[key]:wrong}).selected===null);
    for(const key of ["carrier","program"])for(const [i,patch] of [{values:[]},{status:"examples"},
        {status:"unknown"},{verified:false},{capped:true},{revision:"stale"}].entries())
      check(variant+" "+key+" list "+i,run(q,yes,{...lists,[key]:{...lists[key],...patch}}).state==="hold");
    check(variant+" revoked",run(q,id=>id!==a.selected.source).state==="hold");
    check(variant+" no lead required",run(q,id=>id!=="Exhibit-lead").state==="comparison");
    check(variant+" absent date",compare("C",q,yes,lists).selected===null);
    check(variant+" no zero default",!Object.hasOwn(compare("C",q,yes,lists),"amount"));
  }
  return tests;
}
module.exports={bridgeTests};
