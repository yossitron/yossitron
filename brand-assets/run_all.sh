#!/bin/bash
# הגדלה חכמה לכל הגיליונות ולצילומי החזית. מדלג על מה שכבר הסתיים
set -u
S=/home/claude/yossitron/site/img/yossi
mkdir -p out/sheet out/hq
job(){ # src dst scale
  [ -f "$2" ] && return
  read W H < <(python3 prep.py "$1" /tmp/in_$$.rgb)
  node up.js /tmp/in_$$.rgb $W $H /tmp/out_$$.rgb $3 2>/dev/null | grep tiles
  python3 -c "
import numpy as np,sys
from PIL import Image
W,H,s=$W,$H,$3
o=np.frombuffer(open('/tmp/out_$$.rgb','rb').read(),np.uint8).reshape(H*s,W*s,3)
a=Image.open('$1').convert('RGBA').split()[3].resize((W*s,H*s),Image.LANCZOS)
im=Image.fromarray(o).convert('RGBA');im.putalpha(a);im.save('$2','WEBP',quality=86,method=6)
print('$2',im.size)"
}
for n in mug bag tote cards; do job $S/hq/$n.webp out/hq/$n.webp 2; job $S/$n.webp out/sheet/$n.webp 4; done
for n in thermo tshirt cap power keys; do job $S/hq/$n.webp out/hq/$n.webp 2; job $S/$n.webp out/sheet/$n.webp 2; done
job $S/hq/pen.webp out/hq/pen.webp 2
echo ALLDONE
