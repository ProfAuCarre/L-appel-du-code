#!/usr/bin/env python3
"""Génère dist/index.html : le site en UN SEUL fichier (CSS, JS, cours, aides, bugs et polices intégrés).
Usage : python3 tools/build-single.py   (depuis la racine du dépôt)
Utile pour envoyer le site par mail / le déposer sur un ENT. Aucune dépendance."""
import re,base64,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(os.path.join(root,p),encoding='utf8').read()
h=rd('index.html')
def css(m):
    c=rd(m.group(1))
    c=re.sub(r"url\(\.\./(fonts/[^)]+)\)",lambda f:"url(data:font/woff2;base64,%s)"%base64.b64encode(open(os.path.join(root,f.group(1)),'rb').read()).decode(),c)
    return '<style>\n'+c+'\n</style>'
h=re.sub(r'<link rel="stylesheet" href="([^"]+)">',css,h)
h=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+rd(m.group(1))+'\n</script>',h)
for nom in ('cours','aides','bugs'):
    h=h.replace('<script>','<script type="text/html" id="%s-data">\n'%nom+re.sub(r'<script>.*?</script>','',rd(nom+'.html'),flags=re.S)+'\n</script>\n<script>',1)
os.makedirs(os.path.join(root,'dist'),exist_ok=True)
open(os.path.join(root,'dist','index.html'),'w',encoding='utf8').write(h)
print('dist/index.html généré (%d Ko)'%(len(h)//1024))
