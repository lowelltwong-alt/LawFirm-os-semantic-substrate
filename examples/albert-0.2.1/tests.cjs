"use strict";
const {bind,requestFor,category,population}=require("./controls.cjs");
const a=require("../albert-0.2/assignment.json").example;
function controlsTests(){
  const names=[];
  const check=(name,ok)=>{if(!ok||names.includes(name))throw Error(name); names.push(name);};
  const yes=()=>true, q=requestFor(a);
  check("baseline",bind(a,q,yes));
  for(const k of Object.keys(q)){
    for(const v of ["Elsewhere",null,[],q[k]+" ",undefined]){
      const wrong={...q,[k]:v};
      if(v===undefined)delete wrong[k];
      check("request "+k+" "+JSON.stringify(v),!bind(a,wrong,yes));
    }
  }
  for(const k of Object.keys(a.selected)){
    const selected={...a.selected,[k]:"Other"};
    check("forged reference "+k,!bind({...a,selected},q,yes));
  }
  for(const item of [...a.findings,...a.options,...a.leads]){
    check("deny "+item.id,!bind(a,q,id=>id!==item.source));
    let n=0;
    check("revoke "+item.id,!bind(a,q,id=>id!==item.source||++n===1));
  }
  for(const [i,f] of [null,()=>undefined,()=>"true",()=>{throw Error("offline")}].entries())
    check("missing source verifier "+i,!bind(a,q,f));
  for(const type of ["carrier","program","forum","policy","activity","clientRole"]){
    const scope="East-"+type;
    const list={scope,revision:"v2",values:["A","B"],status:"complete",verified:true,capped:false};
    for(const status of ["complete","examples","unknown"])for(const verified of [true,false])for(const capped of [true,false]){
      const current={...list,status,verified,capped};
      const name=[type,status,verified,capped].join("/");
      check(name+" rare",category(current,"Rare",scope,"v2")===(status==="complete"&&verified&&!capped?"absent":"unknown"));
      check(name+" stale",category(current,"A",scope,"v1")==="unknown");
      check(name+" wrong scope",category(current,"A","West","v2")==="unknown");
    }
    check(type+" unavailable",category({...list,verified:false},"A",scope,"v2")==="unknown");
    check(type+" observed",category({...list,status:"examples"},"A",scope,"v2")==="present");
    check(type+" duplicate",category({...list,values:["A","A"]},"Rare",scope,"v2")==="unknown");
  }
  for(const metric of ["answered","ordersGranted","invoiceAppeals","hitsAtOne","eligibleMatters"]){
    const x={metric,denominator:2,ids:["M1","M2"],scope:"readerA",revision:"r1",from:"2026-01-01",until:"2026-07-01"};
    const question={...x,ids:[...x.ids]},result={...x};
    check(metric+" callback changed earlier population",!population(question,x,result,(env,id)=>{
      if(env===result&&id==="M2")question.ids[1]="M3";
      return true;
    }));
    check(metric+" set",population(x,{...x,ids:["M2","M1"]},x,yes));
    for(const [i,change] of [{ids:["M1","M3"]},{ids:["M1","M1"]},{ids:["M2"]},{scope:"readerB"},
      {denominator:3},{denominator:0},{metric:"Other"},{from:"2026-01-02"},{until:"2026-07-02"},{revision:"r2"}].entries())
      for(let j=0;j<3;j++){
        const args=[x,x,x];args[j]={...x,...change};
        check(metric+" mismatch "+i+" "+j,!population(...args,yes));
      }
    for(const [i,verify] of [()=>false,()=>undefined,()=>"yes",()=>{throw Error("offline")},(_,id)=>id!=="M2"].entries())
      check(metric+" verifier "+i,!population(x,x,x,verify));
  }
  return {count:names.length,names};
}
module.exports={controlsTests};
