import urllib.request,pathlib
urls={'gemini':'https://www.gstatic.com/lamda/images/gemini_sparkle_4g_512_lt_f94943af3be039176192d.png','openai':'https://openai.com/favicon.ico'}
for name,url in urls.items():
 try:
  response=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25);data=response.read();ext='.png' if name=='gemini' else '.ico';pathlib.Path('public/agent-icons/'+name+ext).write_bytes(data);print(name,response.status,len(data),response.headers.get('Content-Type'))
 except Exception as e:print(name,e)
