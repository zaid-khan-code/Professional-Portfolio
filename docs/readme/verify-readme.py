import re,pathlib,zipfile
root=pathlib.Path(r'C:\Surely-Portfolio\projects\portfolio-noir');text=(root/'README.md').read_text(encoding='utf-8-sig');refs=re.findall(r'!?\[[^\]]*\]\(([^)]+)\)',text);local=[x for x in refs if not x.startswith(('http:','https:','#','mailto:'))];missing=[x for x in local if not(root/x).exists()];assert not missing,missing
assert text.count('```')%2==0,'Unbalanced code fences'
assert len(re.findall(r'^### [1-7]\. ',text,re.M))==7
out=pathlib.Path(r'C:\Users\zaidb\Documents\Codex\2026-10-02\x20-okay-here-is-the-thing\outputs\portfolio-README-kit.zip')
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
 z.write(root/'README.md','README.md')
 for file in sorted(set(local)):z.write(root/file,file)
print('README:',len(text.split()),'words;',len(local),'local references checked; seven section descriptions; code fences balanced')
print('README kit includes:',zipfile.ZipFile(out).namelist())
