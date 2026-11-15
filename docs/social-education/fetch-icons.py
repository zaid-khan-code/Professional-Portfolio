import urllib.request,pathlib
for name in ['facebook','x','instagram','youtube','tiktok','threads','whatsapp','github']:
 url='https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/'+name+'.svg'
 try:
  data=urllib.request.urlopen(url,timeout=20).read();assert b'<svg' in data[:200];pathlib.Path('public/social-icons/'+name+'.svg').write_bytes(data);print(name,'saved')
 except Exception as e:print(name,e)
