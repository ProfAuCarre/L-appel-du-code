/* patch-seconde.js : adaptation à la classe de seconde (10 niveaux + 3 bonus par monde, suppression des listes). */
/* ===== ADAPTATION SECONDE : 10 niveaux + 3 bonus par série, sans listes ===== */
(function(){
SERIES.splice(SERIES.findIndex(s=>s.k==='G'),1);delete SL.G;
const E=SERIES.find(s=>s.k==='E');E.lv[9]=F('★ Point sur une droite','Écris <code>sur_droite(x, y)</code> qui renvoie <code>True</code> si le point de coordonnées (x ; y) appartient à la droite d’équation <code>y = 2x + 1</code>, et <code>False</code> sinon.','',[['sur_droite(1,3)','True'],['sur_droite(2,4)','False'],['sur_droite(-1,-1)','True']]);
const ADD={
A:[[1,P('Un nombre','Affiche le nombre <code>2026</code>. <span class="hint">Un nombre s’écrit sans guillemets.</span>','2026')],[3,P('Première addition','Affiche le résultat de <code>8 + 5</code>.','13')],[5,R('Un seul pas','La voiture est juste à côté du drapeau 🏁 : fais-la avancer d’une case avec <code>avancer()</code>.','RF')]],
O:[[1,P('Somme de trois nombres','Affiche la somme de 12, 7 et 30.','49')],[4,P('Nombres décimaux','Affiche le résultat de 1.5 + 2.25. <span class="hint">En Python, la virgule s’écrit avec un point.</span>','3.75')],[7,P('Carré','Affiche le carré de 13.','169')]],
B:[[0,R('Petit couloir','Utilise une boucle <code>for i in range(3):</code> pour avancer 3 fois.','R..F','for i in range(3):\n    \n')],[3,P('Afficher i','Avec <code>for i in range(4):</code>, affiche la valeur de <code>i</code> à chaque tour.','0\n1\n2\n3','for i in range(4):\n    \n')],[5,P('Bip Bop','Avec une boucle qui tourne 2 fois, affiche <code>Bip</code> puis <code>Bop</code> à chaque tour.','Bip\nBop\nBip\nBop')]],
C:[[0,P('Ma première variable','Crée une variable <code>age</code> qui vaut 15, puis affiche-la.','15')],[1,P('Doubler une variable','La variable <code>n</code> est donnée. Affiche le double de <code>n</code>.','14','n = 7\n')],[4,P('Périmètre','<code>cote = 6</code> est le côté d’un carré. Affiche son périmètre.','24','cote = 6\n')]],
D:[[0,F('La fonction double','Complète la fonction <code>double(x)</code> pour qu’elle renvoie le double de <code>x</code>.','def double(x):\n    return \n',[['double(4)','8'],['double(-3)','-6']])],[2,F('Périmètre d’un carré','Écris <code>perimetre(c)</code> qui renvoie le périmètre d’un carré de côté <code>c</code>.','def perimetre(c):\n    \n',[['perimetre(5)','20'],['perimetre(1)','4']])],[5,F('Image par une fonction','Écris <code>g(x)</code> qui renvoie <code>x² − 3</code>.','',[['g(2)','1'],['g(-4)','13'],['g(0)','-3']])]],
E:[[1,F('Positif ?','Écris <code>est_positif(x)</code> qui renvoie <code>True</code> si <code>x</code> > 0, sinon <code>False</code>.','def est_positif(x):\n    if x > 0:\n        return True\n    else:\n        \n',[['est_positif(5)','True'],['est_positif(-2)','False'],['est_positif(0)','False']])],[2,F('Pair ou impair','Écris <code>parite(n)</code> qui renvoie <code>"pair"</code> ou <code>"impair"</code>.','',[['parite(4)','pair'],['parite(7)','impair']])],[4,F('Le plus grand','Écris <code>plus_grand(a, b)</code> qui renvoie le plus grand des deux nombres (sans <code>max</code>).','',[['plus_grand(3,8)','8'],['plus_grand(9,2)','9'],['plus_grand(5,5)','5']])]],
F:[[0,P('Tant que','Avec une boucle <code>while</code>, affiche 0, 1 et 2 (un par ligne).','0\n1\n2','n = 0\nwhile n < 3:\n    \n')],[3,P('De 2 en 2','Avec <code>while</code>, affiche 0, 2, 4, 6, 8, 10.','0\n2\n4\n6\n8\n10')],[4,R('Jusqu’au mur','La voiture ne connaît pas la longueur du couloir : <b>tant que la voie est libre</b>, elle avance.','R....F')]]};
const old={};SERIES.forEach(s=>old[s.k]=s.lv.slice());
SERIES.forEach(s=>(ADD[s.k]||[]).forEach(([p,l])=>s.lv.splice(p,0,l)));
const map={};SERIES.forEach(s=>old[s.k].forEach((l,i)=>map[s.k+(i+1)]=s.k+(s.lv.indexOf(l)+1)));
const rk=o=>{const n={};Object.keys(o).forEach(k=>{if(k[0]!=='G')n[map[k]||k]=o[k];delete o[k]});Object.assign(o,n)};
rk(MAXL);for(const k in CFIRST)CFIRST[k]=map[CFIRST[k]]||CFIRST[k];
SERIES.forEach(s=>{if(s.after)s.after=map[s.after]});CFIRST.avancer='A6';

Object.assign(REQ,{'Première addition':[/\+/,'Calcule avec <code>+</code>.'],'Doubler une variable':[/n\s*\*|\*\s*n\b/,'Calcule à partir de la variable <code>n</code>.'],'Périmètre':[/cote/,'Calcule à partir de la variable <code>cote</code>.'],'Ma première variable':[/age\s*=/,'Crée la variable <code>age</code>.']});
RANKS.forEach((r,i)=>r[0]=[0,150,400,700,1000,1300][i]);
Object.assign(WORLD,{A:['🖨️','Port des Instructions','#ff6b4a'],O:['🧮','Atelier des opérations','#3aa0c8'],B:['🔁','Île des Boucles','#0fb5a6'],C:['📦','Phare des Variables','#4f7df0'],D:['⚙️','Volcan des Fonctions','#9b5de5'],E:['🔀','Archipel des Conditions','#f2a51a'],F:['♾️','Grotte du While','#e5446d']});
})();
