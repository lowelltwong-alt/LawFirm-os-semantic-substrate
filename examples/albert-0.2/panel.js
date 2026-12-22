function panel(){
const families=`auto defense|exclude vehicle speed estimates|a crash involving|a snowplow;a rideshare sedan;a delivery van;a farm tractor;a tow truck;a city bus;a rental coupe;a motorcycle;a school shuttle;a tanker
premises liability|compel preservation of camera footage|a fall near|the valet desk;an escalator;a checkout lane;the pool gate;a loading ramp;an ice machine;the cart return;a produce aisle;a restroom door;a hotel lobby
medical malpractice|strike the standard of care affidavit|a delay in diagnosing|sepsis;stroke;appendicitis;a hip fracture;meningitis;an embolism;pneumonia;a bowel obstruction;an aneurysm;a retinal tear
construction defect|stay proceedings pending arbitration|defects in|roof flashing;the curtain wall;drainage lines;garage slabs;the foundation;fire doors;balcony rails;stucco joints;window seals;the vapor barrier
products liability|permit destructive testing|a failure of|a ladder hinge;a pressure valve;a winch cable;a stroller latch;a forklift mast;a dryer motor;a battery cell;a space heater;a brake rotor;a drill chuck
employment defense|compel production of personnel records|retaliation after|a wage complaint;medical leave;a safety report;jury duty;a union drive;a transfer request;military leave;a harassment report;a pay inquiry;a demotion appeal
coverage litigation|bifurcate the bad faith claim|a dispute over|hail damage;mold remediation;lost rents;a sewer backup;fire cleanup;wind uplift;theft losses;frozen pipes;a sinkhole;smoke damage
trucking defense|compel electronic log production|a collision during|an overnight haul;a bridge crossing;a lane change;a depot exit;a fuel stop;a rural detour;a merging maneuver;a backing maneuver;a highway closure;a roadside inspection
professional liability|dismiss the negligent misrepresentation count|advice about|a trust amendment;a tax election;a title exception;a lease renewal;a merger vote;a bond issue;a permit deadline;an asset sale;a lien release;a loan guarantee
cyber liability|seal forensic exhibits|a breach involving|payroll files;medical scans;student records;passport images;tax returns;customer chats;access logs;claim notes;email archives;voice recordings
nursing home defense|exclude staffing ratio testimony|an injury during|a bed transfer;a meal service;physical therapy;overnight rounds;a shower transfer;a fire drill;a van outing;wound care;a wheelchair transfer;medication delivery
municipal liability|limit the scope of municipal discovery|an incident at|a public park;a transit station;a civic center;a county jail;a water plant;a city pier;a courthouse;a public library;a fire station;a recreation center
environmental defense|compel site access for sampling|contamination near|a dry cleaner;a rail yard;a refinery;a landfill;a chemical depot;a steel mill;an airport;a marina;a paper mill;a quarry
retail defense|exclude prior incident reports|a dispute involving|a bag check;a locked exit;a checkout alarm;a cart collision;a refund counter;a self checkout;a receipt check;a security escort;a curbside pickup;a fitting room
maritime defense|transfer venue|an accident aboard|a tug;a ferry;a shrimp boat;a dredger;a barge;a research vessel;a yacht;a cruise ship;a tanker;a pilot boat
directors and officers|dismiss the derivative claim|a board decision about|a dividend;a stock buyback;executive pay;a proxy contest;a related party loan;an acquisition;a recapitalization;a spin off;a tender offer;a succession plan
workers compensation|compel an independent medical examination|a reported injury to|the left wrist;the right knee;the lower back;the left shoulder;the right elbow;the neck;the left ankle;the right hand;the left hip;the right foot
property subrogation|exclude fire origin testimony|a fire in|a warehouse;a bakery;a machine shop;a laundry room;a print shop;a vacant duplex;a hotel kitchen;a grain silo;a paint booth;a storage unit
hospitality defense|strike the punitive damages demand|an altercation during|a wedding;a concert;a convention;a private dinner;a festival;a charity auction;a team banquet;a holiday party;a wine tasting;a graduation
insurance fraud|compel production of billing ledgers|a dispute over charges for|chiropractic visits;diagnostic imaging;home care;outpatient surgery;ambulance trips;equipment rental;lab work;rehab sessions;prescription refills;dental treatment`.split("\n");
const courts=['Florida','Georgia','Texas','Illinois','Ohio'];
const names='Alder Beacon Cedar Delta Elm Firth Grove Harbor Indigo Jasper'.split(' ');
const suffix='Motors Realty Health Builders Tools Industries Mutual Transit Advisors Networks Care Services Holdings Stores Marine Capital Works Assurance Resorts Partners'.split(' ');
const docs=[],queries=[],keys=[];
let state=204912;
function random(n){state=(Math.imul(1664525,state)+1013904223)>>>0;return Math.floor(state*n/4294967296)}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const ids=shuffle(Array.from({length:1000},(_,i)=>'D'+(1001+i)));
const qids=shuffle(Array.from({length:400},(_,i)=>'Q'+(1001+i)));
families.forEach((row,f)=>{
const [practice,issue,setup,items]=row.split('|');
items.split(';').forEach((item,i)=>{
const subject=names[i]+' '+suffix[f], other='Northwind '+suffix[f], side='extend the discovery deadline';
const tags=[practice,courts[(f+i)%5]], context=tags[1]+' | '+practice+' | '+setup+' '+item+'. ';
const n=(i+3*f)%10, ruling=(i+f*7)%4<2?'granted':'denied', opposite=ruling==='granted'?'denied':'granted';
const fact=(party,point,result,role='movant',kind='order')=>({subject:party,issue:point,outcome:result,kind,role});
function add(body,...facts){
const id=ids.pop();
for(const a of facts){
const field=['role','outcome','issue','subject','kind'][random(5)];
if(random(4)===0)delete a[field];
}
docs.push({id,text:context+body,tags:[...tags],facts});return id
}
const a=add('Order. The court '+ruling+' the motion by '+subject+' to '+issue+'.',fact(subject,issue,ruling));
const b=n<3?add('Supplemental order. As to the second count, the motion to '+issue+' filed by '+subject+' was '+ruling+'.',fact(subject,issue,ruling)):
n<7?add('Reconsideration order. On renewal, the motion of '+subject+' to '+issue+' was '+opposite+'.',fact(subject,issue,opposite)):
add('Order. Counsel for '+subject+' opposed the motion to '+issue+'. The court '+opposite+' that motion.',fact(subject,issue,opposite,'respondent'));
const c=add('Motion. '+subject+' asks the court to '+issue+'. Counsel requests that the motion be granted. No disposition yet.',fact(subject,issue,'pending','movant','motion'));
add('Joint hearing order. The motion by '+subject+' to '+side+' was '+opposite+'. The motion by '+other+' to '+issue+' was '+ruling+'.',fact(subject,side,opposite),fact(other,issue,ruling));
add('Order. '+subject+' opposed the motion to '+issue+', which the court '+ruling+'. Separately, the court '+ruling+' the request by '+subject+' to '+side+'.',fact(subject,issue,ruling,'respondent'),fact(subject,side,ruling));
function ask(text,outcome,expected,role='movant',kind='order'){
const id=qids.pop(),where=fact(subject,issue,outcome,role,kind);
if(kind==='motion')delete where.outcome;
queries.push({id,text:'In '+tags[1]+', for '+setup+' '+item+', '+text,tags:[...tags],where});keys.push({id,expected:expected.sort()})
}
const phrase=(outcome)=>[
'which orders '+outcome+' the motion by '+subject+' to '+issue+'?',
'where did '+subject+' move to '+issue+' and have its motion '+outcome+' by court order?',
'find orders in which the request to '+issue+' made by '+subject+' was '+outcome+'.',
'can you pull the orders that '+outcome+' a motion to '+issue+' filed by '+subject+'?'
][(f+i)%4];
ask(phrase(ruling),ruling,n<3?[a,b]:[a]);
if(n===1||n===5)ask('find the motion itself filed by '+subject+' seeking to '+issue+'.','pending',[c],'movant','motion');
else if(n===3||n===7||n===8)ask('which orders '+opposite+' a motion to '+issue+' that '+subject+' opposed?',opposite,n===3?[]:[b],'respondent');
else ask(phrase(opposite),opposite,[4,6].includes(n)?[b]:[]);
})
});
return {docs:shuffle(docs),queries:shuffle(queries),keys:shuffle(keys)}
}