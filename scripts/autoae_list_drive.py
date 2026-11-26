import re, sys, json, urllib.request, html
def ls(fid):
    u=f"https://drive.google.com/embeddedfolderview?id={fid}"
    t=urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})).read().decode("utf8","replace")
    out=[]
    for m in re.finditer(r'<div class="flip-entry" id="entry-([^"]+)".*?<a href="([^"]+)".*?flip-entry-title">([^<]*)<.*?flip-entry-last-modified"><div>([^<]*)<', t, re.S):
        eid,href,title,mod=m.groups()
        out.append(dict(id=eid,folder="/folders/" in href,name=html.unescape(title),modified=mod))
    return out
def walk(fid,path,acc):
    for e in ls(fid):
        p=path+"/"+e["name"]
        if e["folder"]: walk(e["id"],p,acc)
        else: acc.append(dict(path=p,id=e["id"],modified=e["modified"]))
acc=[]; walk(sys.argv[1],"",acc)
json.dump(acc,open(sys.argv[2],"w"),indent=1)
from collections import Counter
print("files",len(acc))
print(Counter(a["path"].split("/")[1] for a in acc))
print(Counter(a["path"].rsplit(".",1)[-1].lower() for a in acc))
for a in acc[:15]: print(a["path"])
