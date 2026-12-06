import sys,numpy as np,cv2
from PIL import Image
# מכין RGB גולמי: הרקע השקוף ממולא בצבע הקרוב, כדי שלא יהיו הילות בשוליים
im=np.asarray(Image.open(sys.argv[1]).convert('RGBA'));rgb=im[...,:3].copy();a=im[...,3]
m=(a<20).astype(np.uint8)
small=cv2.resize(rgb,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);ms=cv2.resize(m,(small.shape[1],small.shape[0]),interpolation=cv2.INTER_NEAREST)
fill=cv2.inpaint(small,ms,5,cv2.INPAINT_TELEA);fill=cv2.resize(fill,(rgb.shape[1],rgb.shape[0]),interpolation=cv2.INTER_LINEAR)
rgb[m>0]=fill[m>0]
open(sys.argv[2],'wb').write(rgb.tobytes());print(im.shape[1],im.shape[0])
