import struct
from PIL import Image
b=open('public/cursors/pointer.cur','rb').read();e=struct.unpack_from('<BBBBHHII',b,54);w,h=e[0],e[1];offset=e[-1];start=offset+40
im=Image.frombytes('RGBA',(w,h),b[start:start+w*h*4],'raw','BGRA').transpose(Image.Transpose.FLIP_TOP_BOTTOM)
print('Embedded alpha:',im.getchannel('A').getextrema())
if im.getchannel('A').getextrema()==(0,0):
 stride=((w+31)//32)*4;mask=b[start+w*h*4:start+w*h*4+stride*h];alpha=Image.new('L',(w,h))
 for y in range(h):
  for x in range(w):alpha.putpixel((x,y),0 if mask[(h-1-y)*stride+x//8]&(128>>(x%8)) else 255)
 im.putalpha(alpha)
im.save('public/cursors/pointer.png');print('Saved alpha',im.getchannel('A').getextrema())
