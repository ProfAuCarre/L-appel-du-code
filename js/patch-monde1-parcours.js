/* patch-monde1-parcours.js : parcours du monde 1 (voiture → print → types → voiture) + suppression de la concaténation de textes. */
/* ===== Monde 1 : voiture → print → types → voiture ===== */
(function(){
const A=SERIES.find(s=>s.k==='A'),g=x=>A.lv.find(l=>l.t===x||l.t==='Voiture – '+x);
const T=(t,tx,st,out)=>P(t,tx,out,st);
A.lv=[g('Un seul pas'),g('Premiers pas'),g('Un virage'),g('Premier programme'),g('Un nombre'),g('Deux lignes'),g('Guillemets ou pas ?'),g('Le menu'),g('Mélange'),
T('Le type int','<code>15</code> est un <b>entier</b> : son type est <code>int</code>. Complète pour que Python affiche <code>True</code>.','print(type(15) == )','True'),
T('Le type float','<code>2.5</code> est un <b>nombre décimal</b> : son type est <code>float</code>. Complète pour que Python affiche <code>True</code>.','print(type(2.5) == )','True'),
T('Le type str','<code>"15"</code> est entre guillemets : c’est un <b>texte</b>, de type <code>str</code>. Complète pour que Python affiche <code>True</code>.','print(type("15") == )','True'),
P('Le type bool','<code>True</code> et <code>False</code> sont des <b>booléens</b> (type <code>bool</code>). Affiche le résultat de <code>type(7.0) == int</code>, puis celui de <code>type(False) == bool</code>. <span class="hint">Attention : 7.0 n’est pas un int !</span>','False\nTrue'),
g('Le grand virage'),
R('Le détour','Contourne les murs pour atteindre le drapeau 🏁 : avance, tourne… et ne te perds pas !','R.#...\n#...#.\n#####F'.replace(/\n/g,'/')),
g('★ Pyramide de lettres'),g('★ Triangle'),g('★ Le serpentin')];
A.nm=15;A.c0=3;

CFIRST.avancer='A1';CFIRST.tourner_droite=CFIRST.tourner_gauche='A3';

Object.assign(REQ,{'Le type int':[/type\(\s*15\s*\)\s*==\s*int/,'Complète avec le nom du type.'],'Le type float':[/type\(\s*2\.5\s*\)\s*==\s*float/,'Complète avec le nom du type.'],'Le type str':[/type\(\s*"15"\s*\)\s*==\s*str/,'Complète avec le nom du type.'],'Le type bool':[/type\(\s*7\.0\s*\)\s*==\s*int[\s\S]*type\(\s*False\s*\)\s*==\s*bool/,'Utilise <code>type(…)</code> dans tes deux <code>print</code>.']});
const C=SERIES.find(s=>s.k==='C'),sal=C.lv.find(l=>l.t==='★ Salutation');
if(sal)sal.tx='<code>nom = "Ada"</code>. Affiche <code>Bonjour Ada !</code> en séparant les éléments par des virgules dans <code>print</code>.';

REQ['★ Salutation']=[/nom/,'Utilise la variable <code>nom</code>.'];
C.c=C.c.replace(' <code>str(12)</code> transforme un nombre en texte.','');
})();
