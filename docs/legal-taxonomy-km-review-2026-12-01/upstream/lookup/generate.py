from rdflib import Graph, URIRef, Literal, RDF, RDFS, OWL, SKOS
from pathlib import Path
import hashlib,json,html,re
base=Path(__file__).resolve().parent; source=base.parent/'LMSS.owl'; g=Graph().parse(source)
classes=sorted({x for x in g.subjects(RDF.type,OWL.Class) if isinstance(x,URIRef) and str(x).startswith('http://lmss.sali.org/')},key=str)
def vals(x,p): return sorted([{'text':str(v),'language':v.language,'datatype':str(v.datatype) if v.datatype else None} for v in g.objects(x,p) if isinstance(v,Literal)],key=lambda a:(a['text'],a['language'] or '',a['datatype'] or ''))
def entry(x): return {'iri':str(x),'labels':vals(x,RDFS.label),'preferred_labels':vals(x,SKOS.prefLabel),'alternative_labels':vals(x,SKOS.altLabel),'definitions':vals(x,SKOS.definition),'direct_named_parents':sorted(str(v) for v in g.objects(x,RDFS.subClassOf) if isinstance(v,URIRef))}
data=[entry(x) for x in classes]; print('counts',len(data),sum(bool(e['definitions']) for e in data)); assert len(data)==10487 and sum(bool(e['definitions']) for e in data)==3702
assert any(e['iri']=='http://lmss.sali.org/R9lGDb8R7BEFaHDwz4Qe1vB' and any('Deposition Transcript' in v['text'] for v in e['labels']+e['preferred_labels']) for e in data)
empty_ids = sorted(e['iri'] for e in data if any(v['text'] == '' for v in e['definitions']))
nonempty_count = sum(any(v['text'].strip() for v in e['definitions']) for e in data)
assert nonempty_count == 3699 and len(empty_ids) == 3
def title(e): return (e['labels'] or e['preferred_labels'] or [{'text':'[unlabelled]'}])[0]['text']
data.sort(key=lambda e:(title(e).casefold(),e['iri']))
def esc(s): return html.escape(s,quote=False).replace('\n','<br>')
def literals(v): return '; '.join((esc(a['text']) if a['text'] else '[empty string]') + (' [lang: '+esc(a['language'])+']' if a['language'] else ' [no language]') + (' [datatype: '+esc(a['datatype'])+']' if a['datatype'] else '') for a in v) or '-'
index={'source':'../LMSS.owl','sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'class_count':len(data),'classes_with_skos_definition':sum(bool(e['definitions']) for e in data),'classes_with_nonempty_skos_definition':nonempty_count,'classes_with_empty_skos_definition':empty_ids,'sort':'first RDFS label, otherwise first SKOS preferred label, case-insensitive; IRI tie-break','shards':[],'iri_to_shard':{}}
for i in range(0,len(data),200):
 chunk=data[i:i+200]; name='classes-%03d.md'%(i//200+1); lines=['# SALI classes: '+esc(title(chunk[0]))+' to '+esc(title(chunk[-1])),'','[Lookup contents](README.md) | [Source and license](../LICENSE)','','Each entry is an explicitly declared class. Labels, definitions and named parents are copied from the pinned source.','']
 for e in chunk:
  anchor=e['iri'].rsplit('/',1)[-1]; lines += ['<a id="'+html.escape(anchor,quote=True)+'"></a>','## '+esc(title(e)),'','- IRI: `'+e['iri']+'`','- RDFS labels: '+literals(e['labels']),'- SKOS preferred labels: '+literals(e['preferred_labels']),'- SKOS alternative labels: '+literals(e['alternative_labels']),'- SKOS definitions: '+literals(e['definitions']),'- Direct named parents: '+('; '.join('`'+p+'`' for p in e['direct_named_parents']) or '-'),'']; index['iri_to_shard'][e['iri']]=name+'#'+anchor
 content='\n'.join(lines)+'\n'; assert len(content.encode('utf-8'))<500000; (base/name).write_text(content,encoding='utf-8',newline='\n'); index['shards'].append({'file':name,'first':title(chunk[0]),'last':title(chunk[-1]),'count':len(chunk)})
(base/'index.json').write_text(json.dumps(index,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
lines=['# SALI class lookup','','A browseable extract of the bundled [LMSS OWL file](../LMSS.owl), not a replacement for it. It contains 10,487 distinct `http://lmss.sali.org/` IRIs explicitly typed `owl:Class`; 3,702 have a SKOS definition literal and 3,699 have nonempty definition text. Three have empty definition literals: `R40Dc9bD2Bbb0188bfa4C035`, `R68A6f2AB34c8C619feCEe3e`, and `R6C9da89DF079FC8fdc88f0d` (each in the SALI namespace). Empty literals are retained in the shards. It copies source RDFS labels, SKOS preferred and alternative labels, SKOS definitions and direct named superclass IRIs, with literal language and datatype where present. No definitions or parents are inferred. Blank-node restrictions, other axioms and annotations require the full OWL file. Missing text does not mean a concept lacks meaning.','','Source: SALI Legal Matter Specification Standard, MIT License, copyright (c) 2022 sali-legal. See the complete [license](../LICENSE).','','Generated deterministically by [generate.py](generate.py) using Python and RDFLib: run `python upstream/lookup/generate.py` from the package root. [Machine-readable index](index.json) records the source SHA-256, shard ranges and IRI locations. Shards contain at most 200 classes; ranges can overlap when labels repeat.','','## Browse by label','']
for a in index['shards']: lines.append('- ['+esc(a['first'])+' - '+esc(a['last'])+']('+a['file']+') ('+str(a['count'])+' classes)')
(base/'README.md').write_text('\n'.join(lines)+'\n',encoding='utf-8',newline='\n')
print('classes',len(data),'defined',index['classes_with_skos_definition'],'shards',len(index['shards']),'source_sha256',index['sha256'],'transcript',index['iri_to_shard']['http://lmss.sali.org/R9lGDb8R7BEFaHDwz4Qe1vB'])



