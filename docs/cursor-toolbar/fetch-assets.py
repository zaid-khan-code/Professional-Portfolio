import urllib.request,pathlib
paths={'openai':'https://cdn.openai.com/API/logo-openai.svg','claude':'https://claude.ai/favicon.svg','gemini':'https://www.gstatic.com/lamda/images/gemini_sparkle_v002.svg'}
for name,url in paths.items():
 try:
  req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'});data=urllib.request.urlopen(req,timeout=25).read();print(name,len(data),data[:120]);
  if b'<svg' in data[:1000]:pathlib.Path('public/agent-icons/'+name+'.svg').write_bytes(data)
 except Exception as e:print(name,e)
url='https://raw.githubusercontent.com/zaid-khan-code/swarm-cursors/main/swarm-rebuild/swarm.js'
try:pathlib.Path('docs/cursor-toolbar/reference-engine.js').write_bytes(urllib.request.urlopen(url,timeout=25).read())
except Exception as e:print('reference',e)
