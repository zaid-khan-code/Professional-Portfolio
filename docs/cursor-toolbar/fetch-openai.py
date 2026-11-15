import urllib.request,pathlib
for url in ['https://chatgpt.com/favicon.ico','https://cdn.oaistatic.com/assets/favicon-o20kmmos.svg','https://raw.githubusercontent.com/openai/codex/main/docs/logo.svg']:
 try:
  r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=15);b=r.read();print(url,r.status,len(b),r.headers.get('Content-Type'))
  if 'image' in r.headers.get('Content-Type','') or b'<svg' in b[:300]:
   path=pathlib.Path('public/agent-icons/openai'+('.svg' if b'<svg' in b[:300] else '.ico'));path.write_bytes(b);break
 except Exception as e:print(e)
