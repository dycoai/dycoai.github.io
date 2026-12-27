"""Generate a static catalogue, partitioned substring postings, text packs and lazy note bodies."""
from pathlib import Path
from html.parser import HTMLParser
from html import unescape
import hashlib,json,unicodedata,shutil
import argparse,os,tempfile
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--destination',type=Path,default=Path('public'))
parser.add_argument('--publish-only',action='store_true',help='Write only to the destination, outside Hugo\'s watched source tree.')
args=parser.parse_args()
base=Path(__file__).resolve().parents[1]
publish=args.destination.resolve()
raw=(publish/'search-index.json').read_bytes();data=json.loads(raw);version=hashlib.sha256(raw).hexdigest()[:16]
out=publish/'static-search' if args.publish_only else base/'static/static-search';dest=out/version;dest.mkdir(parents=True,exist_ok=True)
class Node:
 def __init__(self,tag='',attrs=()):self.tag=tag;self.attrs=dict(attrs);self.children=[]
class Tree(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.root=Node();self.stack=[self.root]
 def handle_starttag(self,tag,attrs):
  n=Node(tag,attrs);self.stack[-1].children.append(n)
  if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}:self.stack.append(n)
 def handle_startendtag(self,tag,attrs):self.handle_starttag(tag,attrs);self.handle_endtag(tag)
 def handle_endtag(self,tag):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i].tag==tag:self.stack=self.stack[:i];break
 def handle_data(self,text):self.stack[-1].children.append(text)
def classes(n):return set(n.attrs.get('class','').split())
def content(n,exclude):
 if isinstance(n,str):return n
 c=classes(n)
 if n.tag in {'script','style','iframe','object','embed','form','input','button','base','link','meta'} or 'data-dycoai-preview-boundary' in n.attrs or 'dycoai-algorithm-error' in c:return ''
 if exclude and (n.attrs.get('data-writing-block')=='task-instruction' or 'writing-task-instruction' in c):return ''
 return ''.join(content(x,exclude) for x in n.children)
def texts(tree,exclude):
 blocks=[]
 def visit(n):
  for child in n.children:
   if isinstance(child,str):
    if child.strip():blocks.append(child.strip())
   elif child.tag in {'div','section','article'} and not (classes(child)&{'writing-block','highlight','table-scroll','dycoai-references'}) and 'data-algorithm' not in child.attrs:visit(child)
   else:
    text=content(child,exclude).strip()
    if text:blocks.append(text)
 visit(tree);return unicodedata.normalize('NFC',' '.join(blocks)).lower()
def bucket(term):
 h=0
 for char in term:h=(h*33+ord(char))&0xffffffff
 return str(h%128)
def write(path,obj):
 path.parent.mkdir(parents=True,exist_ok=True)
 value=json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode()
 if path.is_file() and path.read_bytes()==value:return
 with tempfile.NamedTemporaryFile(dir=path.parent,delete=False) as f:f.write(value);pending=f.name
 os.replace(pending,path)
postings={};catalog=[];packs={}
for i,n in enumerate(data['notes']):
 tree=Tree();tree.feed(n['html']);included=texts(tree.root,False);excluded=texts(tree.root,True);title=unescape(n['title']);search=unicodedata.normalize('NFC',title).lower()+' '+included
 terms={search[j:j+k] for k in (1,2,3) for j in range(len(search)-k+1)}
 for term in sorted(terms):postings.setdefault(bucket(term),{}).setdefault(term,[]).append(i)
 item={k:v for k,v in n.items() if k!='html'};item.update(id=i,title=title,bodyURL=f'/static-search/{version}/notes/{i}.json',textURL=f'/static-search/{version}/texts/{i//64}.json');catalog.append(item)
 packs.setdefault(i//64,{})[str(i)]={'included':included,'excluded':excluded}
 write(dest/'notes'/f'{i}.json',n)
for group,items in packs.items():write(dest/'texts'/f'{group}.json',items)
for group in map(str,range(128)):
 terms=postings.get(group,{})
 for term,ids in terms.items():terms[term]=[ids[0]]+[b-a for a,b in zip(ids,ids[1:])]
 write(dest/'postings'/f'{group}.json',terms)
write(dest/'catalog.json',catalog)
manifest={'version':2,'catalog':f'/static-search/{version}/catalog.json','postings':f'/static-search/{version}/postings/','notes':len(catalog)}
write(out/'manifest.json',manifest)
# Legacy direct callers can still mirror the source tree. The launcher uses
# --publish-only so its own generated files cannot trigger Hugo's watcher.
if dest != publish/'static-search'/version:
 shutil.copytree(dest,publish/'static-search'/version,dirs_exist_ok=True)
write(publish/'static-search/manifest.json',manifest)
# Do not retain removed, draft or future notes in older generated versions.
for folder in {out,publish/'static-search'}:
 for previous in folder.iterdir():
  if previous.is_dir() and previous.name!=version:shutil.rmtree(previous)
print(json.dumps({'notes':len(catalog),'full_index_bytes':len(raw),'manifest_bytes':(out/'manifest.json').stat().st_size,'catalog_bytes':(dest/'catalog.json').stat().st_size,'posting_shards':len(postings),'text_packs':len(packs),'body_files':len(catalog)}))
