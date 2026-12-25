/* app.js : moteur du site + contenu de base (séries, niveaux, cours, coups de pouce, sauvegarde, interpréteur Python Skulpt). */
/* ===== CODES (à modifier par le professeur) ===== */
const PROF='PROF2026';
const CODES={A:'MONDE1',O:'MONDE2',B:'MONDE3',C:'MONDE4',D:'MONDE5',E:'MONDE6',F:'MONDE7'};
/* ===== CONTENU (modifiable) : 7 niveaux + 3 bonus par série ===== */
const P=(t,tx,out,st='')=>({t,tx,st,tests:[{out}]});
const F=(t,tx,st,ts)=>({t,tx,st,tests:ts.map(([c,o])=>({add:'print('+c+')',out:o}))});
const R=(t,tx,map,st='')=>({t:'Voiture – '+t,tx,st,map,tests:[{out:''}]});
const SERIES=[
{k:'A',t:'Série A – Instructions',c:'<code>print(…)</code> affiche un résultat. Un texte s’écrit entre guillemets : <code>print("Salut")</code>. Un calcul s’écrit sans guillemets : <code>print(2 + 3)</code>. Opérations : <code>+ - * /</code>, puissance <code>**</code>, quotient <code>//</code>, reste <code>%</code>. Une instruction par ligne.',lv:[
P('Premier programme','Affiche le mot <code>Bonjour</code> avec <code>print</code>.','Bonjour',''),
P('Deux lignes','Affiche <code>Salut</code>, puis sur la ligne suivante <code>le monde</code> (deux <code>print</code>).','Salut\nle monde'),
P('Calculatrice','Affiche le résultat de <code>7 * 6</code> (sans écrire 42 toi-même !).','42'),
R('Premiers pas','Amène la voiture jusqu’au drapeau 🏁 : il faut avancer de 3 cases. <span class="hint">Tu peux écrire <code>avancer(3)</code>.</span>','R..F'),
R('Un virage','Avance de 2 cases (<code>avancer(2)</code>), tourne à droite, puis avance de 2 cases.','R../##./##F'),
P('Mélange','Un <code>print</code> peut afficher plusieurs éléments séparés par des virgules (textes entre guillemets, nombres sans guillemets). <i>Exemple : <code>print("Tu as", 12, "ans")</code> affiche <code>Tu as 12 ans</code>.</i> À toi : affiche <code>J’ai 15 ans</code>.','J’ai 15 ans'),
P('Quotient et reste','Affiche le quotient puis le reste de la division euclidienne de 17 par 5 (<code>//</code> et <code>%</code>).','3\n2'),
P('★ Assembler du texte','Affiche <code>Python</code> en additionnant <code>"Py"</code> et <code>"thon"</code>, puis <code>HaHaHa</code> avec <code>"Ha" * 3</code>.','Python\nHaHaHa'),
P('★ Moyenne','Affiche la moyenne de 12, 15 et 9 (un seul calcul).','12.0'),
P('★ Triangle','Dessine un triangle de 1 à 4 étoiles avec 4 instructions <code>print</code>.','*\n**\n***\n****')]},
{k:'O',opt:1,after:'A3',t:'Série O – Les opérations (facultatif)',lv:[
P('Addition','Affiche la somme de 125 et 87.','212'),
P('Soustraction','Affiche la différence 1000 − 357.','643'),
P('Multiplication','Affiche le produit de 12 par 15.','180'),
P('Division','Affiche le résultat de la division de 15 par 4 (le résultat est décimal).','3.75'),
P('Priorités','Affiche le résultat de 2 + 3 × 4, puis celui de (2 + 3) × 4.','14\n20'),
P('Puissance','Affiche 2 puissance 10.','1024'),
P('Division euclidienne','Affiche le quotient puis le reste de la division euclidienne de 47 par 5.','9\n2'),
P('★ Dernier chiffre','Affiche le dernier chiffre du nombre 2024.','4'),
P('★ Moyenne de 4 notes','Affiche la moyenne de 12, 15, 9 et 16.','13.0'),
P('★ Heures et minutes','Une durée de 135 minutes : affiche le nombre d’heures entières, puis le nombre de minutes restantes (une valeur par ligne).','2\n15')]},
{k:'B',t:'Série B – Boucles for',c:'Une boucle répète des instructions : <code>for i in range(3):</code> répète 3 fois (i vaut 0, 1, 2). <code>range(1, 6)</code> donne 1 à 5, <code>range(2, 11, 2)</code> donne 2, 4, …, 10 (pas de 2), <code>range(5, 0, -1)</code> compte à l’envers. <b>Les instructions répétées sont décalées de 4 espaces.</b>',lv:[
R('Le long couloir','Utilise une boucle <code>for i in range(7):</code> pour avancer 7 fois.','R......F','for i in range(7):\n    \n'),
R('Escalier','Répète 2 fois « avancer, tourner à droite, avancer, tourner à gauche » avec une boucle, puis avance une dernière fois.','R.##/#..#/##.F'),
R('Étoiles','Ramasse les 3 étoiles ⭐ en route. <span class="hint">À chaque case : <code>avancer()</code> puis <code>ramasser()</code>.</span>','R*.*.*F'),
P('Répète 3 fois','Affiche 3 fois le mot <code>Ho</code> avec une boucle.','Ho\nHo\nHo','for i in range(3):\n    \n'),
P('Compter jusqu’à 5','Affiche les nombres de 1 à 5, un par ligne.','1\n2\n3\n4\n5','for i in range(1, 6):\n    \n'),
P('Table de 3','Affiche les multiples de 3, de 3 à 30 (un par ligne). <span class="hint">Utilise <code>3 * i</code>.</span>','3\n6\n9\n12\n15\n18\n21\n24\n27\n30'),
P('Nombres pairs','Affiche 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 avec <code>range</code>.','2\n4\n6\n8\n10\n12\n14\n16\n18\n20'),
P('★ Carrés','Affiche les carrés des entiers de 1 à 5, un par ligne.','1\n4\n9\n16\n25'),
P('★ Triangle','Avec une boucle, affiche un triangle de 1 à 4 étoiles. <span class="hint"><code>"*" * i</code></span>','*\n**\n***\n****'),
P('★ Factorielle','Affiche 6! = 1×2×3×4×5×6.','720')]},
{k:'C',t:'Série C – Variables',c:'Une variable est une boîte qui garde une valeur : <code>age = 15</code>. On peut l’utiliser : <code>print(age + 1)</code> ou la modifier : <code>age = age + 1</code>. Le nom ne contient ni espace ni accent. <code>str(12)</code> transforme un nombre en texte.',lv:[
P('Produit','Les variables <code>a</code> et <code>b</code> sont données. Affiche leur produit.','40','a = 5\nb = 8\n'),
P('Mise à jour','Un joueur a <b>10 points</b>. Il gagne <b>5 points</b>. Affiche son nouveau score, en utilisant une variable <code>score</code> que tu modifies.','15'),
F('Échange','Les variables <code>a</code> et <code>b</code> valent 3 et 7. <b>Échange leurs valeurs</b> : à la fin de ton programme, <code>a</code> doit valoir 7 et <code>b</code> doit valoir 3. <span class="hint">Pas besoin d’afficher : le site affichera <code>a</code> puis <code>b</code>.</span>','a = 3\nb = 7\n',[['a, b','7 3']]),
P('Degrés Fahrenheit','<code>c = 20</code> est une température en °C. Affiche-la en °F.<div class="calc"><b>Programme de calcul :</b> multiplier par 9, diviser par 5, puis ajouter 32.</div>','68.0','c = 20\n'),
P('Remise','<code>prix = 80</code>. Affiche le prix après une remise de 25 %.','60.0','prix = 80\n'),
P('Durée','Une durée est donnée en secondes : <code>s = 3725</code>. Convertis-la en heures, minutes et secondes, puis affiche les trois nombres sur une même ligne, dans cet ordre. <span class="hint">Exemple : pour 3661 secondes, on afficherait <code>1 1 1</code>.</span>','1 2 5','s = 3725\n'),
P('Somme de 1 à 10','Calcule avec une boucle la somme 1 + 2 + … + 10 et <b>affiche-la une seule fois</b>, après la boucle.','55','total = 0\nfor i in range(1, 11):\n    \n'),
P('★ Chiffres','<code>n = 482</code>. Affiche, un par ligne, le chiffre des centaines, des dizaines puis des unités.','4\n8\n2','n = 482\n'),
P('★ Moyenne pondérée','Note 12 (coefficient 2) et note 15 (coefficient 3). Affiche la moyenne pondérée.','13.8'),
P('★ Salutation','<code>nom = "Ada"</code>. Affiche <code>Bonjour Ada !</code> en assemblant des textes avec <code>+</code>.','Bonjour Ada !','nom = "Ada"\n')]},
{k:'D',t:'Série D – Fonctions',c:'Une fonction est un mini-programme réutilisable : <pre><code>def double(x):\n    return 2 * x</code></pre>Elle <b>renvoie</b> un résultat avec <code>return</code>. On l’appelle ensuite : <code>print(double(5))</code> affiche 10. Ici, le site appelle ta fonction avec plusieurs valeurs pour la vérifier.',lv:[
F('Le carré','Écris <code>carre(x)</code> qui renvoie le carré de <code>x</code>.','def carre(x):\n    return \n',[['carre(3)','9'],['carre(-4)','16']]),
F('Aire d’un rectangle','Écris <code>aire(l, L)</code> qui renvoie l’aire d’un rectangle (deux paramètres).','',[['aire(3,4)','12'],['aire(5,10)','50']]),
F('Fonction affine','Écris <code>f(x)</code> qui renvoie <code>3x + 2</code>.','',[['f(4)','14'],['f(0)','2']]),
F('Moyenne','Écris <code>moyenne(a, b)</code> qui renvoie la moyenne de deux nombres.','',[['moyenne(4,6)','5.0'],['moyenne(3,4)','3.5']]),
R('La fonction coin','Écris une fonction <code>coin()</code> qui permet à la voiture de <b>ramasser une étoile et de changer de direction</b> : elle avance de 2 cases, ramasse l’étoile, puis tourne à droite. Appelle-la autant de fois que nécessaire, puis finis sur le drapeau.','R.*/F#./*.*','def coin():\n    \n'),
F('Dernier chiffre','Écris <code>dernier_chiffre(n)</code> qui renvoie le dernier chiffre d’un nombre entier positif <code>n</code>.','',[['dernier_chiffre(482)','2'],['dernier_chiffre(7)','7'],['dernier_chiffre(1050)','0']]),
F('Coefficient directeur de la droite passant par deux points','Écris <code>coeff_directeur(x_A, y_A, x_B, y_B)</code> qui renvoie le coefficient directeur de la droite (AB), où A et B sont les points de coordonnées (x_A ; y_A) et (x_B ; y_B).','',[['coeff_directeur(0,0,2,4)','2.0'],['coeff_directeur(1,5,3,1)','-2.0'],['coeff_directeur(0,1,4,2)','0.25']]),
R('★ Escalier géant','Définis <code>marche()</code> (avancer, droite, avancer, gauche), utilise-la 3 fois, puis avance.','R.###/#..##/##..#/###.F','def marche():\n    \n'),
F('★ Prix TTC','Écris <code>ttc(prix, taux)</code> : <code>prix + prix * taux / 100</code>.','',[['ttc(100,20)','120.0'],['ttc(200,5)','210.0']]),
F('★ Volume','Écris <code>volume(a, b, c)</code> pour un pavé droit.','',[['volume(2,3,4)','24'],['volume(1,1,7)','7']])]},
{k:'E',t:'Série E – Conditions',c:'Une condition fait un choix : <pre><code>if x &gt;= 18:\n    return "majeur"\nelif x &gt; 10:\n    return "ado"\nelse:\n    return "enfant"</code></pre>Comparaisons : <code>== != &lt; &gt; &lt;= &gt;=</code>. On combine avec <code>and</code> et <code>or</code>. Attention : <code>==</code> compare, <code>=</code> affecte.',lv:[
F('Majeur ?','Écris <code>est_majeur(age)</code> qui renvoie <code>True</code> si <code>age</code> ≥ 18, sinon <code>False</code>.','def est_majeur(age):\n    if age >= 18:\n        \n',[['est_majeur(20)','True'],['est_majeur(12)','False'],['est_majeur(18)','True']]),
F('Signe','Écris <code>signe(x)</code> qui renvoie <code>"positif"</code>, <code>"negatif"</code> ou <code>"nul"</code>.','',[['signe(5)','positif'],['signe(-2)','negatif'],['signe(0)','nul']]),
F('Valeur absolue','Écris <code>val_abs(x)</code> : la fonction qui renvoie la valeur absolue de <code>x</code>. <span class="hint">N’utilise pas <code>abs</code>.</span>','',[['val_abs(-3)','3'],['val_abs(4)','4']]),
R('Le chemin qui tourne','Répète <b>8 fois</b> : la voiture <b>avance si la voie est libre</b>, sinon elle <b>tourne à droite</b>.','R..#/##.#/F..#'),
F('Tarif','Écris <code>tarif(age)</code> : 5 si moins de 12 ans, 10 si moins de 60 ans, sinon 7.','',[['tarif(8)','5'],['tarif(30)','10'],['tarif(70)','7']]),
F('Mention','Écris <code>mention(note)</code> : <code>"TB"</code> si ≥ 16, <code>"B"</code> si ≥ 12, <code>"P"</code> si ≥ 10, sinon <code>"R"</code>.','',[['mention(17)','TB'],['mention(13)','B'],['mention(10)','P'],['mention(5)','R']]),
F('Année bissextile','Écris <code>est_bissextile(a)</code>, la fonction qui renvoie <code>True</code> si l’année <code>a</code> est bissextile et <code>False</code> sinon. Une année est bissextile si elle est divisible par 4 mais pas par 100, ou si elle est divisible par 400.','',[['est_bissextile(2024)','True'],['est_bissextile(1900)','False'],['est_bissextile(2000)','True'],['est_bissextile(2023)','False']]),
F('★ FizzBuzz','Écris <code>fizz(n)</code> : <code>"FizzBuzz"</code> si multiple de 3 et de 5, <code>"Fizz"</code> si multiple de 3, <code>"Buzz"</code> si multiple de 5, sinon <code>n</code>.','',[['fizz(9)','Fizz'],['fizz(10)','Buzz'],['fizz(15)','FizzBuzz'],['fizz(7)','7']]),
F('★ Triangle possible ?','Écris <code>triangle(a, b, c)</code> : <code>True</code> si chaque côté est strictement plus petit que la somme des deux autres.','',[['triangle(3,4,5)','True'],['triangle(1,2,5)','False'],['triangle(5,5,9)','True']]),
F('★ Nombre de racines','Écris <code>nb_racines(a, b, c)</code> pour <code>ax² + bx + c</code> : calcule <code>d = b*b - 4*a*c</code>, renvoie 2, 1 ou 0.','',[['nb_racines(1,-3,2)','2'],['nb_racines(1,2,1)','1'],['nb_racines(1,0,1)','0']])]},
{k:'F',t:'Série F – Boucles while',c:'<code>while condition:</code> répète tant que la condition est vraie. Il faut modifier la variable dans la boucle, sinon elle ne s’arrête jamais ! <pre><code>n = 3\nwhile n &gt; 0:\n    print(n)\n    n = n - 1</code></pre>Utile quand on ne sait pas à l’avance combien de fois répéter.',lv:[
P('Compte à rebours','Affiche 3, 2, 1 (un par ligne) puis <code>Partez !</code>.','3\n2\n1\nPartez !','n = 3\nwhile n > 0:\n    \n'),
P('De 1 à 5','Avec <code>while</code>, affiche les entiers de 1 à 5.','1\n2\n3\n4\n5','n = 1\nwhile n <= 5:\n    \n'),
R('Boucle while','Fais rouler la voiture jusqu’au drapeau 🏁 en ramassant toutes les étoiles ⭐ du trajet : <b>tant que la voie est libre</b>, la voiture avance, et <b>quand elle est sur une étoile</b>, elle la ramasse. Utilise une boucle <code>while</code>.','R.*..*.F'),
P('Doubler','Pars de <code>n = 1</code>. Tant que <code>n</code> est inférieur à 100, affiche <code>n</code> puis double sa valeur.','1\n2\n4\n8\n16\n32\n64'),
R('Les étoiles-virages','Sur ce parcours, les étoiles ⭐ marquent les virages : à chaque étoile, la voiture la ramasse puis tourne à droite. Amène la voiture jusqu’au drapeau 🏁 avec une boucle <code>while</code>.','R..*/###./F..*'),
F('Somme jusqu’à n','Écris la fonction <code>somme_jusqua(n)</code> qui renvoie la somme de tous les entiers de 1 jusqu’à <code>n</code> (par exemple pour <code>n = 4</code> : 1 + 2 + 3 + 4). Utilise une boucle <code>while</code>, un compteur et une variable pour le total.','',[['somme_jusqua(4)','10'],['somme_jusqua(10)','55']]),
F('Premier dépassement','Écris <code>premier_depassement(k)</code> qui renvoie le plus petit entier <code>n</code> (à partir de 1) tel que <code>n * n</code> dépasse <code>k</code>. Utilise une boucle <code>while</code>.','',[['premier_depassement(200)','15'],['premier_depassement(50)','8'],['premier_depassement(1)','2']]),
R('★ Le serpent','Même idée que le labyrinthe, mais en ramassant les étoiles au passage.','R*.*./####./F*.*.'),
F('★ PGCD','Écris <code>pgcd(a, b)</code> avec l’algorithme d’Euclide : tant que <code>b != 0</code>, remplace <code>(a, b)</code> par <code>(b, a % b)</code>.','',[['pgcd(12,18)','6'],['pgcd(7,5)','1'],['pgcd(100,75)','25']]),
F('★ Syracuse','Écris <code>syracuse(n)</code> : tant que <code>n != 1</code>, si <code>n</code> est pair divise-le par 2, sinon calcule <code>3n+1</code>. Renvoie le nombre d’étapes.','',[['syracuse(6)','8'],['syracuse(1)','0'],['syracuse(7)','16']])]},
{k:'G',t:'Série G – Listes',c:'Une liste regroupe des valeurs : <code>L = [4, 8, 15]</code>. <code>L[0]</code> est le 1er élément, <code>L[-1]</code> le dernier, <code>len(L)</code> la taille, <code>L.append(x)</code> ajoute <code>x</code> à la fin. On la parcourt : <code>for x in L:</code>. Une liste vide : <code>[]</code>.',lv:[
P('Premier et dernier','Affiche le premier puis le dernier élément de <code>L</code>.','4\n42','L = [4, 8, 15, 16, 23, 42]\n'),
P('Ajouter','Ajoute <code>10</code> à la fin de <code>L</code> avec <code>append</code>, puis affiche <code>L</code>.','[1, 2, 3, 10]','L = [1, 2, 3]\n'),
P('Parcourir','Affiche chaque élément de <code>L</code> (un par ligne) avec une boucle.','a\nb\nc','L = ["a", "b", "c"]\n'),
F('Somme','Écris <code>somme(L)</code> qui renvoie la somme des éléments (avec une boucle).','def somme(L):\n    total = 0\n    for x in L:\n        \n    return total\n',[['somme([1,2,3])','6'],['somme([10,20])','30'],['somme([])','0']]),
F('Maximum','Écris <code>maxi(L)</code> sans <code>max</code> : pars de <code>L[0]</code> et compare avec chaque élément.','',[['maxi([3,9,2])','9'],['maxi([-5,-2,-8])','-2']]),
F('Les pairs','Écris <code>pairs(L)</code> qui renvoie une <b>nouvelle liste</b> contenant seulement les éléments pairs.','def pairs(L):\n    R = []\n    \n    return R\n',[['pairs([1,2,3,4,5,6])','[2, 4, 6]'],['pairs([1,3])','[]']]),
F('Occurrences','Écris <code>compte(L, x)</code> qui renvoie combien de fois <code>x</code> apparaît dans <code>L</code>.','',[['compte([1,2,1,3,1],1)','3'],['compte([1,2],5)','0']]),
F('★ Moyenne','Écris <code>moy(L)</code> : somme divisée par <code>len(L)</code>.','',[['moy([10,12,14])','12.0'],['moy([5,10])','7.5']]),
F('★ Inverser','Écris <code>inverse(L)</code> qui renvoie la liste à l’envers (sans <code>reverse</code>). <span class="hint">Idée : <code>R = [x] + R</code></span>','',[['inverse([1,2,3])','[3, 2, 1]'],['inverse([5])','[5]']]),
F('★ Triée ?','Écris <code>est_triee(L)</code> : <code>True</code> si la liste est dans l’ordre croissant.','',[['est_triee([1,2,3])','True'],['est_triee([1,3,2])','False'],['est_triee([5])','True']])]}
];
const SL={}; /* rempli au démarrage par js/cours-loader.js à partir de cours.html */;
const SLIDE_AT={};
const MAXL={B1:2,B2:6,B3:3,B4:2,B5:2,B6:2,B7:2,B8:2,B9:2,B10:4};
const CTL='<details class="ctl"><summary>Contrôles de la voiture (clique si tu as oublié)</summary><ul><li><code>avancer()</code> / <code>avancer(k)</code> : avance de 1 / k case(s)</li><li><code>tourner_droite()</code>, <code>tourner_gauche()</code></li><li><code>ramasser()</code> : prend l’étoile de la case</li><li><code>devant_libre()</code> : True si la case devant est libre</li><li><code>sur_etoile()</code> : True s’il y a une étoile ici</li><li><code>sur_drapeau()</code> : True si on est sur le drapeau</li></ul></details>';
const HINTS={}; /* rempli au démarrage par js/cours-loader.js à partir de aides.html */;
let seen={};try{seen=JSON.parse(localStorage.getItem('adc_seen')||'{}')}catch(e){}
const slideNeeded=(s,i)=>{if(i===(s.c0||0)&&!seen[s.k])return s.k;const l=s.lv[i];if(l.map){const id=key(s,i);if(CTRLS.some(c=>CFIRST[c[0]]===id&&!seen['c_'+c[0]])||(s.lv.findIndex(x=>x.map)===i&&!seen[s.k+'c']))return 'car'}return null};
const cbtn=s=>'<button onclick="go(\'cours-'+s.k+'\')">📘 Cours de la série</button>'+(s.lv.some(l=>l.map)?'<button onclick="go(\'cours-car-'+key(s,s.lv.reduce((a,l,i)=>l.map?i:a,0))+'\')">Contrôles de la voiture</button>':'');
const tabsUpd=h=>{$('#tabs').innerHTML='<button class="'+(h==='cours'?'':'on')+'" onclick="go(\'\')">🎮 Jeu</button><button class="'+(h==='cours'?'on':'')+'" onclick="go(\'cours\')">📘 Cours</button>'};
const slideHTML=(kk,extra,x,k)=>{x=x||SL[kk];k=k||kk[0];const bl=(c,o)=>'<pre class="hl">'+hl(c)+'</pre>'+(o?'<div class="sl">AFFICHAGE</div><pre class="hl so">'+hesc(o)+'</pre>':'');
 return '<div class="slide"><div class="stag">'+(x.car?'CONTRÔLES DE LA VOITURE':'COURS')+' · '+SERIES.find(s=>s.k===k).t+'</div><h2>'+x.t+'</h2><div class="sgrid"><div class="stxt">'+x.h+'</div><div class="sex"><div class="sl">EXEMPLE</div>'+bl(x.ex,x.out)+(x.ex2?'<div class="sl">EXEMPLE 2</div>'+bl(x.ex2,x.out2):'')+'</div></div>'+(extra||'')+'</div>'};
function renderSlide(sk,ret,ctx){const c=ctx||ret,car=sk==='car',x=car?carObj(c[0],c[1]):SL[sk],k=car?SERIES[c[0]].k:sk[0];
 app.innerHTML=slideHTML(sk,'<div class="row"><button class="p" id="sgo">'+(ret?'Commencer →':'← Retour')+'</button></div>',x,k);
 $('#sgo').onclick=()=>{if(car){if(ret){const o=lvOrd(key(SERIES[ret[0]],ret[1]));CTRLS.forEach(q=>{if(lvOrd(CFIRST[q[0]])<=o)seen['c_'+q[0]]=1});seen[SERIES[ret[0]].k+'c']=1}}else seen[sk]=1;save();if(ret)renderLevel(ret[0],ret[1]);else if(history.length>1)history.back();else go('')}}
function renderCourses(){const ks=SERIES.filter(s=>SL[s.k]);
 app.innerHTML='<h2>📘 Tous les cours</h2><p class="hint">Fais défiler la page pour relire tous les points de cours. Les contrôles de la voiture se trouvent dans les niveaux voiture.</p><div class="toc">'+ks.map(s=>'<button onclick="document.getElementById(\'c-'+s.k+'\').scrollIntoView({behavior:\'smooth\'})">'+(WORLD[s.k]?WORLD[s.k][0]+' ':'')+esc(s.t)+'</button>').join('')+'</div>'+
 ks.map(s=>'<div id="c-'+s.k+'" class="cs">'+slideHTML(s.k,'<div class="row"><button class="p"'+(unlocked(SERIES.indexOf(s),0)?'':' disabled')+' onclick="go(\''+s.k+'1\')">'+(unlocked(SERIES.indexOf(s),0)?'🎮 Aller aux exercices →':'🔒 Série verrouillée')+'</button></div>')+'</div>').join('')}
const strip=c=>c.replace(/#.*$/gm,'').replace(/"[^"]*"|'[^']*'/g,'""');
const BOTH=(x,y)=>new RegExp('^(?=[\\s\\S]*'+x+')(?=[\\s\\S]*'+y+')');
const REQ={'Calculatrice':[/(7\s*\*\s*6|6\s*\*\s*7)/,'Calcule 7 × 6 avec l’opérateur <code>*</code> : écrire le résultat à la main ne compte pas !'],
'Quotient et reste':[BOTH('\\/\\/','%'),'Utilise <code>//</code> et <code>%</code> pour calculer, sans écrire les résultats à la main.'],
'★ Assembler du texte':[BOTH('\\+','\\*'),'Utilise <code>+</code> et <code>*</code> sur les textes.'],
'★ Moyenne':[/\//,'Calcule la moyenne avec une division.'],
'Produit':[/a\s*\*\s*b/,'Calcule le produit avec <code>a * b</code>.'],
'Mise à jour':[/(\b[A-Za-z_]\w*)\s*(=\s*\1\s*\+|\+=)/,'Utilise une variable pour le score.'],
'Degrés Fahrenheit':[/c\s*\*|\*\s*c\b/,'Applique la formule avec la variable <code>c</code>.'],
'Remise':[/prix\s*[-*\/]/,'Calcule la remise à partir de la variable <code>prix</code>.'],
'Durée':[BOTH('\\/\\/','%'),'Utilise <code>//</code> et <code>%</code>.'],
'★ Chiffres':[BOTH('\\/\\/','%'),'Utilise <code>//</code> et <code>%</code>.'],
'★ Moyenne pondérée':[/\*/,'Calcule avec <code>*</code>, <code>+</code> et <code>/</code>.'],
'Premier et dernier':[BOTH('\\[0\\]','\\[-1\\]'),'Utilise <code>L[0]</code> et <code>L[-1]</code>.'],
'Ajouter':[/\.append\s*\(/,'Utilise <code>L.append(…)</code>.'],
'Parcourir':[/\bfor\b/,'Utilise une boucle <code>for</code>.']},
SREQ={B:[/\bfor\b/,'Utilise une boucle <code>for</code>.'],F:[/\bwhile\b/,'Utilise une boucle <code>while</code>.']};
REQ['Échange']=[/=\s*(a|b)\b/,'Il faut vraiment échanger les valeurs de <code>a</code> et <code>b</code>, sans écrire 7 et 3 directement.'];
REQ['Somme de 1 à 10']=[/\bfor\b/,'Utilise une boucle <code>for</code> et une variable <code>total</code>.'];
REQ['Addition']=[/\+/,'Calcule avec l’opérateur <code>+</code>.'];
REQ['Soustraction']=[/-/,'Calcule avec l’opérateur <code>-</code>.'];
REQ['Multiplication']=[/\*/,'Calcule avec l’opérateur <code>*</code>.'];
REQ['Division']=[/\//,'Calcule avec l’opérateur <code>/</code>.'];
REQ['Priorités']=[BOTH('\\(','\\*'),'Utilise <code>*</code> et des parenthèses.'];
REQ['Puissance']=[/\*\*/,'Utilise l’opérateur <code>**</code>.'];
REQ['Division euclidienne']=[BOTH('\\/\\/','%'),'Utilise <code>//</code> et <code>%</code>.'];
REQ['★ Dernier chiffre']=[/%/,'Utilise l’opérateur <code>%</code>.'];
REQ['★ Moyenne de 4 notes']=[/\//,'Calcule la moyenne avec une division.'];
REQ['★ Heures et minutes']=[BOTH('\\/\\/','%'),'Utilise <code>//</code> et <code>%</code>.'];
/* ===== FIN DU CONTENU ===== */

const $=s=>document.querySelector(s),app=$('#app'),NM=10,NMs=s=>s.nm||NM;
let prog={},drafts={},free=false,fails={},strict=false,xps={},holes={},opened={};
try{prog=JSON.parse(localStorage.getItem('adc_prog')||'{}');drafts=JSON.parse(localStorage.getItem('adc_dr')||'{}');free=localStorage.getItem('adc_free')==='1';fails=JSON.parse(localStorage.getItem('adc_fails')||'{}');strict=localStorage.getItem('adc_strict')==='1';xps=JSON.parse(localStorage.getItem('adc_xps')||'{}');holes=JSON.parse(localStorage.getItem('adc_holes')||'{}');opened=JSON.parse(localStorage.getItem('adc_codes')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('adc_prog',JSON.stringify(prog));localStorage.setItem('adc_dr',JSON.stringify(drafts));localStorage.setItem('adc_free',free?'1':'0');localStorage.setItem('adc_seen',JSON.stringify(seen));localStorage.setItem('adc_fails',JSON.stringify(fails));localStorage.setItem('adc_strict',strict?'1':'0');localStorage.setItem('adc_xps',JSON.stringify(xps));localStorage.setItem('adc_holes',JSON.stringify(holes));localStorage.setItem('adc_codes',JSON.stringify(opened))}catch(e){}};
const key=(s,i)=>s.k+(i+1);
const mainDone=s=>s.lv.slice(0,NMs(s)).filter((_,i)=>prog[key(s,i)]).length;
const bonusDone=s=>s.lv.slice(NMs(s)).filter((_,i)=>prog[key(s,i+NMs(s))]).length;
const sum=f=>SERIES.reduce((n,s)=>n+f(s),0);
function unlocked(si,i){
  if(free)return true;const s=SERIES[si];if(opened[s.k])return true;if(s.after&&!prog[s.after])return false;
  if(!s.opt){let q=si-1;while(q>=0&&SERIES[q].opt)q--;if(q>=0&&mainDone(SERIES[q])<NMs(SERIES[q]))return false}
  if(i<NMs(s))return i===0||!!prog[key(s,i-1)];
  return mainDone(s)>=NMs(s);
}
const go=h=>{location.hash=h;render()};
$('#fr').onclick=()=>lockPop();$('#sv').onclick=saveGame;$('#ld').onclick=()=>$('#ldf').click();$('#ldf').onchange=loadGame;

const loadSk=()=>Promise.resolve(!!window.Sk&&!!Sk.builtinFiles);
const ROBOT_PY=`_g=[]
_x=0
_y=0
_d=1
_dx=[0,1,0,-1]
_dy=[-1,0,1,0]
def setup(s):
    global _g,_x,_y,_d
    _g=[list(r) for r in s.split("/")]
    _d=1
    for j in range(len(_g)):
        for i in range(len(_g[j])):
            if _g[j][i]=="R":
                _x=i
                _y=j
                _g[j][i]="."
def _e(c):
    print("@@"+str(_x)+","+str(_y)+","+str(_d)+","+c)
def _at(x,y):
    if y<0 or y>=len(_g) or x<0 or x>=len(_g[y]):
        return "#"
    return _g[y][x]
def devant_libre():
    return _at(_x+_dx[_d],_y+_dy[_d])!="#"
def avancer(k=1):
    global _x,_y
    for _i in range(k):
        if not devant_libre():
            _e("X")
            raise Exception("Aïe ! La voiture a heurté un mur.")
        _x=_x+_dx[_d]
        _y=_y+_dy[_d]
        _e("M")
def tourner_droite():
    global _d
    _d=(_d+1)%4
    _e("T")
def tourner_gauche():
    global _d
    _d=(_d+3)%4
    _e("T")
def sur_etoile():
    return _at(_x,_y)=="*"
def sur_drapeau():
    return _at(_x,_y)=="F"
def ramasser():
    if _at(_x,_y)=="*":
        _g[_y][_x]="."
        _e("S")
def fin():
    n=0
    for r in _g:
        for c in r:
            if c=="*":
                n=n+1
    f=sur_drapeau()
    ok=0
    if n==0 and f:
        ok=1
    fl=0
    if f:
        fl=1
    print("@@END,"+str(ok)+","+str(n)+","+str(fl))
`;
async function run(code){
  if(!(await loadSk()))return {out:'',err:'Interpréteur Python indisponible.'};
  return new Promise(res=>{
    let out='',ev=0;Sk.builtinFiles.files['src/lib/robot.py']=ROBOT_PY;
    Sk.configure({output:t=>{out+=t;if(t.indexOf('@@')===0&&++ev>400)throw 'LoopError: la voiture fait trop d’actions';if(out.length>20000)throw 'LoopError: trop d’affichages'},execLimit:1500,__future__:Sk.python3,
      read:x=>{if(Sk.builtinFiles===undefined||Sk.builtinFiles.files[x]===undefined)throw 'Fichier introuvable: '+x;return Sk.builtinFiles.files[x]},
      inputfun:p=>{out+=p;return prompt(p)||''}});
    Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,code,true))
      .then(()=>res({out}),e=>res({out,err:e.toString()}));
  });
}
const norm=s=>s.split('\n').map(l=>l.trimEnd()).join('\n').trim().replace(/[’‘]/g,"'");
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const RANKS=[[0,'🐣','Débutant'],[100,'🧑‍💻','Apprenti'],[250,'💻','Codeur'],[450,'🚀','Pilote'],[700,'🧙','Magicien'],[900,'🏆','Légende']],ICON={A:'🖨️',B:'🔁',C:'📦',D:'⚙️',E:'🔀',F:'♾️',G:'📋'};
function hud(){const xp=xpTotal();let r=0;RANKS.forEach((x,i)=>{if(xp>=x[0])r=i});const nx=RANKS[r+1],pc=nx?Math.round(100*(xp-RANKS[r][0])/(nx[0]-RANKS[r][0])):100;$('#score').innerHTML='<span class="xp">'+RANKS[r][1]+' '+RANKS[r][2]+' · '+xp+' XP <u><i style="width:'+pc+'%"></i></u></span>'}
function celebrate(xp){const c=document.createElement('div');c.className='fx';let h='';for(let i=0;i<28;i++)h+='<i style="left:'+Math.random()*100+'%;animation-delay:'+Math.random()*.6+'s">'+['🎉','⭐','✨','🎊','🐍'][i%5]+'</i>';c.innerHTML=h+'<b>+'+xp+' XP</b>';document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}
const prel=m=>'import robot as __r;__r.setup("'+m+'");from robot import *\n';
function worldInit(map){const st={x:0,y:0,d:1,stars:new Set()};map.split('/').forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='R'){st.x=i;st.y=j}if(c==='*')st.stars.add(i+','+j)}));return st}
const KW=new Set('False None True and as break class continue def elif else except for from global if import in is lambda not or pass raise return try while with'.split(' ')),BI=new Set('print range len input int float str list abs max min sum round type bool'.split(' ')),RB=new Set('avancer tourner_droite tourner_gauche ramasser devant_libre sur_etoile sur_drapeau'.split(' '));
const hesc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hl(c){let prev='';return c.replace(/("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(#.*)|(\b\d+(?:\.\d+)?\b)|([A-Za-zÀ-ÿ_]\w*)|([+\-*\/%=<>!&|]+)/g,(m,s,cm,n,w,o,off,str)=>{
 if(s)return'<i class="s">'+hesc(s)+'</i>';if(cm)return'<i class="c">'+hesc(cm)+'</i>';if(n)return'<i class="n">'+n+'</i>';if(o)return'<i class="o">'+hesc(o)+'</i>';
 const call=str[off+m.length]==='(',p=prev;prev=w;
 if(p==='def')return'<i class="f">'+w+'</i>';if(KW.has(w))return'<i class="k">'+w+'</i>';if(RB.has(w))return'<i class="r">'+w+'</i>';if(BI.has(w)&&call)return'<i class="b">'+w+'</i>';return w})}
function hlOn(ta){const h=ta.previousElementSibling,g=h.previousElementSibling,sc=()=>{h.scrollTop=ta.scrollTop;h.scrollLeft=ta.scrollLeft;if(g)g.scrollTop=ta.scrollTop},up=()=>{h.innerHTML=(ta.value===''&&ta.dataset.ph?'<i class="c">'+ta.dataset.ph+'</i>':hl(ta.value))+'\n ';if(g)g.textContent=ta.value.split('\n').map((_,i)=>i+1).join('\n')+'\n ';sc()};ta.addEventListener('input',up);ta.addEventListener('scroll',sc);up()}
const lvXp=(s,i)=>{const id=key(s,i),b=i>=NMs(s)?15:10;return prog[id]?(xps[id]!==undefined?xps[id]:(prog[id]===2?Math.round(b/2):b)):0};
const xpTotal=()=>Math.round(SERIES.reduce((t,s)=>t+s.lv.reduce((u,_,i)=>u+lvXp(s,i),0),0));
function modal(h,cls){closeModal();const m=document.createElement('div');m.id='mdl';m.className='mdl '+(cls||'');m.innerHTML='<div class="mc">'+h+'</div>';m.onclick=e=>{if(e.target===m)closeModal()};document.body.appendChild(m)}
function closeModal(){const m=document.getElementById('mdl');if(m)m.remove()}
function popup(si,i,id,d,next,sdone,unl){const s=SERIES[si],ns=s.opt?null:nextReq(si),red=d.pen>0||d.over;
 const bk='<ul class="bk"><li>Niveau : <b>'+d.base+' XP</b></li>'+(d.fl?'<li>'+d.fl+' essai'+(d.fl>1?'s':'')+' raté'+(d.fl>1?'s':'')+' : <b>−'+d.pen+' XP</b></li>':'')+(d.over?'<li>Programme trop long ('+d.nl+' lignes au lieu de '+d.mx+') : <b>−2 XP</b></li>':'')+'</ul>';
 const tot='<p class="xpl">+'+d.gained+' XP</p>'+bk+(d.old&&d.gained<d.xp?'<p class="hint">Tu avais déjà '+d.old+' XP sur ce niveau.</p>':'');
 if(unl&&!sdone){const os=SERIES.find(x=>x.after===id),w=WORLD[os.k];return modal('<div class="uk"><span class="lk1">🔒</span><span class="lk2">🔓</span></div><div class="spk"><i>✨</i><i>✨</i><i>✨</i><i>✨</i><i>✨</i></div><h2>Nouveau monde débloqué !</h2><div class="wi">'+w[0]+'</div><p><b>'+esc(w[1])+'</b> <span class="hint">(facultatif)</span></p><p class="hint">Entraîne-toi sur les opérations Python quand tu veux.</p>'+tot+'<div class="row"><button class="p" onclick="closeModal();go(\''+os.k+'1\')">Découvrir l’atelier</button>'+(next?'<button onclick="closeModal();go(\''+next+'\')">Niveau suivant →</button>':'<button onclick="closeModal()">Continuer</button>')+'</div>','unlock')}
 if(sdone)return modal('<div class="trophy">🏆</div><h2>'+esc(s.t)+' terminée !</h2><p>'+(ns?'Prochaine étape : <b>'+esc(ns.t)+'</b>':(s.opt?'Tu maîtrises les opérations : retourne à l’aventure !':'Tu as terminé toutes les séries, bravo !'))+'</p>'+tot+'<div class="row"><button class="p" onclick="closeModal();go(\''+(ns?ns.k+'1':'')+'\')">'+(ns?'Série suivante →':'Liste des niveaux')+'</button><button onclick="closeModal()">Rester ici</button></div>','big');
 modal('<div class="trophy sm">🎉</div><h2>Niveau réussi !</h2>'+tot+'<div class="row">'+(red?'<button onclick="closeModal()">↻ Réessayer</button>':'')+(next?'<button class="p" onclick="closeModal();go(\''+next+'\')">Niveau suivant →</button>':'<button class="p" onclick="closeModal();go(\'\')">Liste des niveaux</button>')+(red?'':'<button onclick="closeModal()">Rester ici</button>')+'</div>')}
function cmp(t,got){return '<b>Ce n’est pas le résultat attendu.</b>'+(t.add?'<div class="hint">Test : <code>'+esc(t.add.slice(6,-1))+'</code></div>':'')+'<div class="cmp"><div><small>ATTENDU</small><pre>'+esc(norm(t.out))+'</pre></div><div><small>OBTENU</small><pre>'+(esc(norm(got))||'(rien)')+'</pre></div></div>'}
function edKeys(e,ta){if(e.key==='Tab'){e.preventDefault();document.execCommand('insertText',false,'    ')}else if(e.key==='Enter'&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){const v=ta.value,p=ta.selectionStart,line=v.slice(v.lastIndexOf('\n',p-1)+1,p);let ind=line.match(/^ */)[0];if(/:\s*$/.test(line))ind+='    ';e.preventDefault();document.execCommand('insertText',false,'\n'+ind)}}
const cntLines=c=>c.split('\n').filter(x=>x.trim()&&!x.trim().startsWith('#')).length;
function lockPop(msg){const wl=SERIES.map((s,si)=>(unlocked(si,0)?'✅ ':'🔒 ')+esc(s.t)).join('<br>');
 modal('<h2>🔒 Codes</h2>'+(msg?'<p class="'+(msg[0]==='✅'?'okm':'warn')+'">'+msg+'</p>':'')+'<p>Entre le code donné par ton professeur pour débloquer un monde à l’avance.</p><input id="codein" class="cin" placeholder="Code" autocomplete="off" autocapitalize="characters"><div class="row"><button class="p" id="codeok">Valider</button><button onclick="closeModal()">Fermer</button></div><div class="wl">'+wl+'</div>'+(free?'<hr><p><b>Accès professeur actif.</b> Codes des mondes :</p><table class="ct">'+SERIES.map(s=>'<tr><td>'+esc(s.t)+'</td><td><code>'+CODES[s.k]+'</code></td></tr>').join('')+'</table><div class="row"><button id="profoff">Quitter l’accès professeur</button></div>':''),'wide');
 const inp=$('#codein'),ok=()=>{const c=inp.value.trim().toUpperCase();if(!c)return;
  if(c===PROF.toUpperCase()){free=true;save();render();return lockPop('✅ Accès professeur activé : tous les niveaux sont débloqués.')}
  const k=Object.keys(CODES).find(x=>CODES[x].toUpperCase()===c);
  if(k){opened[k]=1;save();render();return lockPop('✅ '+SERIES.find(s=>s.k===k).t+' débloqué !')}
  lockPop('❌ Code incorrect.')};
 $('#codeok').onclick=ok;inp.onkeydown=e=>{if(e.key==='Enter')ok()};inp.focus();
 const po=$('#profoff');if(po)po.onclick=()=>{free=false;save();render();lockPop()}}
const BUGS={}; /* rempli au démarrage par js/cours-loader.js à partir de bugs.html */;
const sample3=a=>{const c=a.slice();for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c.slice(0,3)};
const holeCode=id=>(HINTS[id]||'').split('|')[1]||'';
function showHole(id){modal('<h2>🧩 Programme à trous</h2><p class="hint">Remplace chaque <code>___</code> pour compléter le programme.</p><pre class="hl">'+hl(holeCode(id))+'</pre><div class="row"><button class="p" onclick="closeModal()">J’ai compris</button></div>','wide');if(window._rf)window._rf()}
function holeFlow(si,id){const k=SERIES[si].k;if(k==='A'||k==='O'||holes[id])return showHole(id);
 modal('<h2>Tu bloques ?</h2><p>Tu peux <b>réessayer seul</b>, ou obtenir le <b>programme à trous</b>. Pour l’obtenir, tu dois d’abord <b>corriger les erreurs de 3 petits programmes</b>.</p><div class="row"><button onclick="closeModal()">↻ Je réessaie</button><button class="p" id="bgo">🧩 Programme à trous</button></div>');
 $('#bgo').onclick=()=>bugStep(si,id,0,sample3(BUGS[k]||BUGS.B))}
function bugStep(si,id,k,list){if(k>=3){holes[id]=1;save();return showHole(id)}const b=list[k];
 modal('<h2>Corrige le programme ('+(k+1)+'/3)</h2><p class="hint">Ce programme contient une erreur. Corrige-la pour obtenir le résultat attendu.</p><div class="ed"><div class="gut"></div><pre class="hl"></pre><textarea id="bugta" wrap="off" spellcheck="false">'+esc(b.code)+'</textarea></div><div class="cmp1"><small>RÉSULTAT ATTENDU</small><pre>'+esc(b.out)+'</pre></div><div id="bugres"></div><div class="row"><button class="p" id="bugok">Vérifier</button><button onclick="closeModal()">Annuler</button></div>','wide');
 const ta=$('#bugta');hlOn(ta);ta.onkeydown=e=>edKeys(e,ta);
 $('#bugok').onclick=async()=>{const r=await run(ta.value);
  if(!r.err&&norm(r.out)===norm(b.out)){$('#bugres').innerHTML='<div class="msg ok">✅ Bravo !</div>';setTimeout(()=>bugStep(si,id,k+1,list),700)}
  else $('#bugres').innerHTML='<div class="msg ko">❌ '+(r.err?friendly(r.err,ta.value):cmp({out:b.out},r.out))+'</div>'}}
const CTRLS=[['avancer','<code>avancer()</code> : avance d’une case · <code>avancer(k)</code> : avance de <b>k</b> cases'],['tourner_droite','<code>tourner_droite()</code> : tourne à droite (sur place)'],['tourner_gauche','<code>tourner_gauche()</code> : tourne à gauche (sur place)'],['ramasser','<code>ramasser()</code> : ramasse l’étoile ⭐ de la case'],['devant_libre','<code>devant_libre()</code> : <b>True</b> si la case devant la voiture est libre (pas de mur)'],['sur_etoile','<code>sur_etoile()</code> : <b>True</b> s’il y a une étoile sur la case de la voiture'],['sur_drapeau','<code>sur_drapeau()</code> : <b>True</b> si la voiture est sur le drapeau 🏁']];
const CFIRST={avancer:'A4',tourner_droite:'A5',tourner_gauche:'A5',ramasser:'B3',devant_libre:'E4',sur_etoile:'F3',sur_drapeau:'F5'};
const lvOrd=id=>SERIES.findIndex(s=>s.k===id[0])*100+(+id.slice(1)-1);
function carObj(si,i){const id=key(SERIES[si],i),cur=lvOrd(id),L=CTRLS.filter(c=>lvOrd(CFIRST[c[0]])<=cur);
 return {car:1,t:'Contrôles de la voiture',h:'<ul>'+L.map(c=>'<li>'+c[1]+(CFIRST[c[0]]===id?'<span class="new">NOUVEAU</span>':'')+'</li>').join('')+'<li><b>But :</b> finir sur le drapeau 🏁, toutes les étoiles ramassées.</li><li>Un mur ou le bord de la grille arrête la voiture : le programme échoue !</li></ul>',ex:'avancer(3)\ntourner_droite()\navancer(2)',ex2:L.some(c=>c[0]==='devant_libre')?'if devant_libre():\n    avancer()\nelse:\n    tourner_droite()':null}}
const po=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const xpFrom=(P,X)=>Math.round(SERIES.reduce((t,s)=>t+s.lv.reduce((u,_,i)=>{const id=key(s,i),b=i>=NMs(s)?15:10;return u+(P[id]?(X[id]!==undefined?X[id]:(P[id]===2?Math.round(b/2):b)):0)},0),0));
const loadMsg=h=>modal(h+'<div class="row"><button class="p" onclick="closeModal()">OK</button></div>');
function saveGame(){const d=new Date(),p=n=>String(n).padStart(2,'0'),name='appel-du-code-sauvegarde-'+d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'.json';
 const data={app:'AppelDuCode',version:1,savedAt:d.toISOString(),prog,xps,drafts,fails,seen,holes,opened};
 try{const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
 catch(e){return loadMsg('<h2>❌ Sauvegarde impossible</h2><p>Le navigateur a refusé le téléchargement.</p>')}
 loadMsg('<div class="trophy sm" style="font-size:3rem">💾</div><h2>Sauvegarde téléchargée</h2><p>Le fichier <code>'+name+'</code> est dans tes téléchargements. Garde-le : tu pourras le charger plus tard avec le bouton du dossier jaune.</p>')}
function loadGame(e){const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();
 r.onerror=()=>loadMsg('<h2>❌ Lecture impossible</h2><p>Le fichier n’a pas pu être lu.</p>');
 r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(x){return loadMsg('<h2>❌ Fichier invalide</h2><p>Ce fichier n’est pas une sauvegarde lisible.</p>')}
  if(!d||(d.app!=='AppelDuCode')||!d.prog||typeof d.prog!=='object')return loadMsg('<h2>❌ Fichier invalide</h2><p>Ce fichier n’est pas une sauvegarde de L’Appel du Code.</p>');
  const P=po(d.prog),X=po(d.xps),n=Object.keys(P).length,xp=xpFrom(P,X),cur=Object.keys(prog).length,when=d.savedAt?new Date(d.savedAt).toLocaleString('fr-FR'):'date inconnue';
  modal('<div class="trophy sm" style="font-size:3rem">📂</div><h2>Charger cette sauvegarde ?</h2><p>Sauvegarde du <b>'+esc(when)+'</b> : <b>'+n+' niveau'+(n>1?'x':'')+'</b> réussi'+(n>1?'s':'')+', <b>'+xp+' XP</b>.</p><p class="warn">Ta progression actuelle ('+cur+' niveau'+(cur>1?'x':'')+', '+xpTotal()+' XP) sera remplacée.</p><div class="row"><button class="p" id="ldok">Charger</button><button onclick="closeModal()">Annuler</button></div>');
  $('#ldok').onclick=()=>{prog=P;xps=X;drafts=po(d.drafts);fails=po(d.fails);seen=po(d.seen);holes=po(d.holes);opened=po(d.opened);save();render();loadMsg('<div class="trophy sm" style="font-size:3rem">✅</div><h2>Sauvegarde chargée</h2><p>Ta progression a été restaurée.</p>')}};
 r.readAsText(f)}
let G=null;
function drawWorld(map){const rows=map.split('/'),H=rows.length,W=rows[0].length,st=worldInit(map);let t='',e='',n=0;
 rows.forEach((r,j)=>[...r].forEach((c,i)=>{t+='<div class="'+(c==='#'?'wl':'fl '+((i+j)%2?'b':'a')+(c==='F'?' fg':''))+'"></div>';const pos='left:'+100*i/W+'%;top:'+100*j/H+'%;width:'+100/W+'%;height:'+100/H+'%';
  if(c==='F')e+='<div class="ent flag" style="'+pos+'">🏁</div>';
  if(c==='*'){n++;e+='<div class="ent star" id="s'+i+'_'+j+'" style="'+pos+'">⭐</div>'}}));
 $('#world').innerHTML='<div class="hudbar"><span>⭐ <b id="gs">0</b>/'+n+'</span><span>👣 <b id="gm">0</b></span><span>LEVEL '+location.hash.slice(1)+'</span></div><div class="board" style="grid-template-columns:repeat('+W+',1fr);aspect-ratio:'+W+'/'+H+'">'+t+e+'<div class="ent bot" id="bot" style="width:'+100/W+'%;height:'+100/H+'%"><div class="dir"><svg viewBox="0 0 40 40"><rect x="5" y="7" width="6" height="9" rx="2" fill="#111"/><rect x="29" y="7" width="6" height="9" rx="2" fill="#111"/><rect x="5" y="26" width="6" height="9" rx="2" fill="#111"/><rect x="29" y="26" width="6" height="9" rx="2" fill="#111"/><rect x="10" y="2" width="20" height="36" rx="9" fill="#e5484d" stroke="#7a1d20" stroke-width="1.2"/><rect x="18.5" y="2" width="3" height="36" fill="#fff" opacity=".8"/><rect x="13" y="11" width="14" height="7" rx="2" fill="#bfe6ff" stroke="#3b6f94" stroke-width=".6"/><rect x="13" y="26" width="14" height="5" rx="2" fill="#8fc4ea" stroke="#3b6f94" stroke-width=".6"/><circle cx="14" cy="5" r="2.2" fill="#ffe27a"/><circle cx="26" cy="5" r="2.2" fill="#ffe27a"/><rect x="12.5" y="34.5" width="4" height="2" rx="1" fill="#5a0e12"/><rect x="23.5" y="34.5" width="4" height="2" rx="1" fill="#5a0e12"/></svg></div></div></div>';
 G={W,H,ang:90*st.d,d:st.d,got:0,mv:0};place(st.x,st.y,st.d,true)}
function place(x,y,d,init){const b=$('#bot');b.style.left=100*x/G.W+'%';b.style.top=100*y/G.H+'%';if(!init){let dl=(d-G.d+4)%4;if(dl===3)dl=-1;G.ang+=90*dl;G.d=d}b.firstChild.style.transform='rotate('+G.ang+'deg)'}
async function animate(map,ev){drawWorld(map);const sl=ms=>new Promise(r=>setTimeout(r,ms)),b=$('#bot');await sl(250);
 for(const e of ev){const [x,y,d,c]=e.slice(2).split(',');
  if(c==='X'){b.classList.add('crash');$('#world .board').classList.add('shake');await sl(600);continue}
  place(+x,+y,+d);
  if(c==='M'){G.mv++;$('#gm').textContent=G.mv;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}
  if(c==='S'){const el=document.getElementById('s'+x+'_'+y);if(el)el.classList.add('got');G.got++;$('#gs').textContent=G.got}
  await sl(c==='T'?180:240)}
 await sl(200)}
function friendly(err,code){
  if(/LoopError/.test(err))err=err.replace(/^[\s\S]*?LoopError/,'LoopError');
  const m=err.match(/^(\w+): ([\s\S]*?)(?: on line (\d+))?$/),T=m?m[1]:'Erreur',d=m?m[2]:err,n=m&&m[3]?+m[3]:0,Ls=code.split('\n').length,syn=/Syntax|Indent/.test(T);
  const w=(n&&!/^(Exception|LoopError|TimeLimitError)$/.test(T))?((n>Ls&&!syn)?'lors du test de ta fonction':'à la ligne '+n):'';
  let h;
  if(T==='NameError'){const v=(d.match(/'(.+?)'/)||[])[1];h='le nom « '+esc(v||'?')+' » n’existe pas : faute de frappe, ou variable / fonction non créée (<code>def</code>) ?'}
  else if(syn)h=/EOF/.test(d)?'une parenthèse, un crochet ou un guillemet n’est pas fermé.':'erreur d’écriture. Vérifie le <code>:</code> en fin de ligne, l’indentation (4 espaces), les parenthèses et les guillemets.';
  else if(T==='ZeroDivisionError')h='division par zéro.';
  else if(T==='TypeError')h='opération impossible entre ces types (ex. texte + nombre : utilise <code>str(…)</code>). <span class="hint">'+esc(d)+'</span>';
  else if(T==='TimeLimitError'||T==='LoopError')h='ton programme ne s’arrête pas : <b>boucle infinie</b> ? Vérifie la <b>condition d’arrêt</b> de ta boucle (la variable du <code>while</code> change-t-elle ? la voiture peut-elle arriver au bout ?).';
  else h=esc(d);
  return '<b>Erreur '+(w?w+' ':'')+'('+esc(T)+')</b> : '+h;
}
const flat=s=>esc(norm(s)).replace(/\n/g,' ⏎ ')||'rien';

function render(){
  document.body.classList.remove('home');
  closeModal();
  closeModal();
  const h=location.hash.slice(1),M=SERIES.reduce((n,s)=>n+(s.opt?0:NMs(s)),0),B=sum(s=>s.lv.length-NMs(s));
  $('#fr').textContent=free?'🔓':'🔒';
  hud();tabsUpd(h);
  if(h==='console')return renderConsole();
  if(h==='cours')return renderCourses();
  const cc=h.match(/^cours-car-([A-Z])(\d+)$/);if(cc){const si=SERIES.findIndex(x=>x.k===cc[1]);if(si>=0&&SERIES[si].lv[+cc[2]-1])return renderSlide('car',null,[si,+cc[2]-1])}
  const cm=h.match(/^cours-([A-Za-z]+)$/);if(cm&&SL[cm[1]])return renderSlide(cm[1],null);
  const m=h.match(/^([A-Z])(\d+)$/);
  if(m){const si=SERIES.findIndex(x=>x.k===m[1]),i=+m[2]-1;
    if(si>=0&&SERIES[si].lv[i]&&unlocked(si,i))return renderLevel(si,i)}
  renderList(M);
}

const WORLD={O:['🧮','Atelier des opérations','#3f9fd0'],A:['🖨️','Plaine des Instructions','#ff7a59'],B:['🔁','Forêt des Boucles','#1fb99a'],C:['📦','Lac des Variables','#4f8cff'],D:['⚙️','Montagne des Fonctions','#a56bff'],E:['🔀','Désert des Conditions','#f0a020'],F:['♾️','Volcan du While','#f2557d'],G:['📋','Jungle des Listes','#35c47f']};
const CARSVG='<svg viewBox="0 0 40 40"><rect x="5" y="7" width="6" height="9" rx="2" fill="#111"/><rect x="29" y="7" width="6" height="9" rx="2" fill="#111"/><rect x="5" y="26" width="6" height="9" rx="2" fill="#111"/><rect x="29" y="26" width="6" height="9" rx="2" fill="#111"/><rect x="10" y="2" width="20" height="36" rx="9" fill="#e5484d" stroke="#7a1d20" stroke-width="1.2"/><rect x="18.5" y="2" width="3" height="36" fill="#fff" opacity=".8"/><rect x="13" y="11" width="14" height="7" rx="2" fill="#bfe6ff" stroke="#3b6f94" stroke-width=".6"/><rect x="13" y="26" width="14" height="5" rx="2" fill="#8fc4ea" stroke="#3b6f94" stroke-width=".6"/><circle cx="14" cy="5" r="2.2" fill="#ffe27a"/><circle cx="26" cy="5" r="2.2" fill="#ffe27a"/><rect x="12.5" y="34.5" width="4" height="2" rx="1" fill="#5a0e12"/><rect x="23.5" y="34.5" width="4" height="2" rx="1" fill="#5a0e12"/></svg>';
const nextReq=si=>{for(let j=si+1;j<SERIES.length;j++)if(!SERIES[j].opt)return SERIES[j];return null};
const rsum=f=>SERIES.reduce((n,s)=>n+(s.opt?0:f(s)),0);
function nextLevel(){for(let si=0;si<SERIES.length;si++)if(!SERIES[si].opt)for(let i=0;i<NMs(SERIES[si]);i++)if(!prog[key(SERIES[si],i)]&&unlocked(si,i))return [si,i];return null}
function renderList(M){
 document.body.classList.add('home');
 const xp=xpTotal(),B=rsum(s=>s.lv.length-NMs(s));let r=0;RANKS.forEach((x,i)=>{if(xp>=x[0])r=i});
 const nx=RANKS[r+1],pc=nx?Math.round(100*(xp-RANKS[r][0])/(nx[0]-RANKS[r][0])):100,cur=nextLevel();
 const cta=cur?'<button class="big" onclick="go(\''+key(SERIES[cur[0]],cur[1])+'\')">▶ '+(nextLevel&&rsum(mainDone)?'Continuer':'Commencer')+' : '+key(SERIES[cur[0]],cur[1])+' · '+esc(SERIES[cur[0]].lv[cur[1]].t)+'</button>':(rsum(mainDone)>=M?'<div class="rn">🏆 Aventure terminée : bravo, champion !</div>':'');
 const zones=SERIES.map((s,si)=>{const w=WORLD[s.k],ok=unlocked(si,0),md=mainDone(s);
  const nd=i=>{const id=key(s,i),u=unlocked(si,i),d=prog[id],bn=i>=NMs(s),boss=i===NMs(s)-1,isCur=cur&&cur[0]===si&&cur[1]===i,lk=i<NMs(s)-1||(bn&&i<s.lv.length-1);
   return '<div class="nd'+(lk?' lk':'')+'">'+(isCur?'<span class="me">'+CARSVG+'</span>':'')+'<button '+(u?'':'disabled ')+'class="'+(d?'done ':'')+(bn?'bn ':'')+(boss?'boss ':'')+(isCur?'cur':'')+'" title="'+esc(s.lv[i].t)+'" onclick="go(\''+id+'\')">'+(d?'✓':!u?'🔒':bn?'★':boss?'👑':i+1)+'</button></div>'};
  const path=s.lv.slice(0,NMs(s)).map((_,i)=>nd(i)).join('')+'<span class="bl">BONUS</span>'+s.lv.slice(NMs(s)).map((_,i)=>nd(i+NMs(s))).join('');
  return '<section class="zone'+(ok?'':' lock')+(s.opt?' optz':'')+'" style="--c:'+w[2]+'"><div class="zh"><span class="zi">'+w[0]+'</span><div><div class="zt">'+(s.opt?'Monde facultatif':'Monde '+(SERIES.slice(0,si).filter(x=>!x.opt).length+1))+' · '+w[1]+'</div><div class="zs">'+esc(s.t)+'</div></div><div class="zp"><b>'+md+'/'+NMs(s)+'</b><div class="zbar"><i style="width:'+Math.round(100*md/NMs(s))+'%"></i></div></div></div>'+
   (ok?'':'<div class="zlock">'+(s.after?'🔒 Réussis le niveau '+s.after+' pour débloquer cet atelier.':'🔒 Termine « '+esc(SERIES[(()=>{let q=si-1;while(q>0&&SERIES[q].opt)q--;return q})()].t)+' » pour débloquer ce monde')+'</div>')+'<div class="path">'+path+'</div><div class="zl">'+cbtn(s)+'</div></section>'}).join('');
 app.innerHTML='<div class="hero"><div><h1>🐍 L’Appel du Code</h1><p>Ton aventure Python de seconde : relève des missions, pilote la voiture et gagne de l’XP !</p>'+cta+'</div><div class="pcard"><div class="re">'+RANKS[r][1]+'</div><div class="rn">'+RANKS[r][2]+'</div><div class="pbar"><i style="width:'+pc+'%"></i></div><div>'+xp+' XP'+(nx?' · prochain rang à '+nx[0]+' XP':' · rang maximum !')+'</div><div class="hint" style="color:#fff9">Niveaux '+rsum(mainDone)+'/'+M+' · Bonus '+rsum(bonusDone)+'/'+B+'</div></div></div>'+zones;
}

function renderLevel(si,i){
  const s=SERIES[si],id=key(s,i),l=s.lv[i],bonus=i>=NMs(s),mx=MAXL[id];
  const nd=slideNeeded(s,i);if(nd)return renderSlide(nd,[si,i]);
  const START=l.st;
  let next='';
  if(i<NMs(s)-1||(bonus&&i<s.lv.length-1))next=key(s,i+1);
  else if(i===NMs(s)-1&&!s.opt&&nextReq(si))next=nextReq(si).k+'1';
  const kind=l.st.trim()?'🧩 Compléter le programme 🧩':'✍️ Écrire le programme ✍️';
  app.innerHTML='<div class="row"><button onclick="go(\'\')">← Niveaux</button><button onclick="go(\''+(l.map?'cours-car-'+id:'cours-'+s.k)+'\')">'+(l.map?'Contrôles de la voiture':'📘 Cours')+'</button><span class="hint">'+(bonus?'★ Bonus ':'Niveau ')+id+'</span></div>'+
  '<div class="grid"><div class="box"><h3>'+id+' · '+l.t+'</h3>'+
  '<div class="mod">'+kind+'</div><div class="mission"><b>🎯 Mission :</b> '+l.tx+(mx?'<br><span class="obj">⚡ Objectif : '+mx+' ligne'+(mx>1?'s':'')+' de code maximum (lignes vides non comptées)</span>':'')+'</div>'+
  '<div class="ed"><div class="gut"></div><pre class="hl"></pre><textarea id="code" wrap="off" spellcheck="false" autocapitalize="off" data-ph="# Écris ton programme ici"></textarea></div><div class="lc" id="lc"></div>'+
  '<div class="row"><button class="p" id="chk">'+(l.map?'▶ LANCER LA VOITURE':'▶ Exécuter et vérifier')+'</button><button id="rst">Recommencer</button><button id="hbtn" class="hb" hidden>💡 Coup de pouce</button><button id="hbtn2" class="hb" hidden>🧩 Programme à trous</button></div><div id="help"></div></div>'+
  '<div class="box">'+(l.map?'<div id="world"></div>':'')+'<h3>Console</h3><pre id="out">Clique sur « Exécuter et vérifier » : ton programme est testé automatiquement.</pre><div id="res"></div></div></div>';
  const ta=$('#code');ta.value=(drafts[id]!==undefined?drafts[id]:START).replace(/^# Écris ton programme ici\n(?=.)/,'');hlOn(ta);
  const lcu=()=>{const n=cntLines(ta.value),e=$('#lc');e.innerHTML='Lignes de code : <b>'+n+'</b>'+(mx?' · objectif : '+mx+' maximum':'');e.className='lc'+(mx&&n>mx?' over':'')};ta.addEventListener('input',lcu);lcu();
  if(l.map)drawWorld(l.map,null);ta.oninput=()=>{drafts[id]=ta.value;save()};
  ta.onfocus=()=>{if(/^# Écris ton (code|programme) ici$/.test(ta.value.trim())){ta.value='';ta.dispatchEvent(new Event('input'));drafts[id]='';save()}};
  ta.onkeydown=e=>edKeys(e,ta);
  let shown=false;
  const refresh=()=>{const f=fails[id]||0,H=HINTS[id];if(!H)return;const [h,code]=H.split('|');$('#hbtn').hidden=f<2;$('#hbtn2').hidden=!(code&&f>=4);
    $('#help').innerHTML=shown&&f>=2?'<div class="help"><b>💡 Coup de pouce</b><p>'+esc(h)+'</p>'+(code&&holes[id]?'<b>Programme à trous</b> <span class="hint">(remplace les ___)</span><pre class="hl">'+hl(code)+'</pre>':'')+'</div>':''};
  window._rf=refresh;
  $('#hbtn').onclick=()=>{shown=true;refresh()};$('#hbtn2').onclick=()=>holeFlow(si,id);refresh();
  $('#rst').onclick=()=>{ta.value=START;ta.dispatchEvent(new Event('input'));drafts[id]=START;save();if(l.map)drawWorld(l.map)};
  $('#chk').onclick=async()=>{
    let fail=null,res=$('#res'),shown2='';
    for(const t of l.tests){
      const r=await run((l.map?prel(l.map):'')+ta.value+(t.add?'\n'+t.add:'')+'\n'+(l.map?'__r.fin()\n':''));
      let end='';
      if(l.map){const ls=r.out.split('\n'),ev=ls.filter(x=>x.startsWith('@@'));r.out=ls.filter(x=>!x.startsWith('@@')).join('\n');end=ev.find(x=>x.startsWith('@@END'))||'';$('#chk').disabled=true;if(r.err&&/LoopError|TimeLimit/.test(r.err))drawWorld(l.map);else await animate(l.map,ev.filter(x=>!x.startsWith('@@END')));$('#chk').disabled=false;if(r.err)r.err=r.err.replace(/on line (\d+)/,(a,n)=>'on line '+Math.max(1,n-1))}
      shown2=r.out;
      if(r.err){fail=friendly(r.err,ta.value);shown2=r.out+'\n⚠ '+r.err;break}
      if(l.map){const p=end.split(',');if(p[1]!=='1'){fail=!end?'Le programme ne s’est pas terminé correctement.':p[3]!=='1'?'La voiture n’est pas arrivée sur le drapeau 🏁.':'Il reste '+p[2]+' étoile(s) ⭐ à ramasser.';break}else continue}
      if(norm(r.out)!==norm(t.out)){fail=cmp(t,r.out);break}
    }
    $('#out').textContent=shown2||'(aucun affichage)';
    if(!fail){const q=REQ[l.t]||SREQ[s.k];if(q&&!q[0].test(strip(ta.value)))fail=q[1]}
    const nl=cntLines(ta.value);
    if(fail){fails[id]=(fails[id]||0)+1;save();refresh();res.innerHTML='<div class="msg ko">❌ '+fail+'</div>';return}
    const unl=!!SERIES.find(x=>x.after===id)&&!prog[id],was=mainDone(s),fl=fails[id]||0,over=!!(mx&&nl>mx),base=bonus?15:10,pen=Math.min(fl,base-3),lp=over?2:0,xp=Math.max(1,base-pen-lp),old=lvXp(s,i),gained=Math.max(0,xp-old);
    prog[id]=1;xps[id]=Math.max(old,xp);delete fails[id];save();refresh();render2();
    celebrate(gained);
    if(l.map){const bd=$('#world .board');if(bd)bd.classList.add('win')}
    res.innerHTML='<div class="msg ok">✅ Programme validé</div>';
    popup(si,i,id,{base,fl,pen,over,lp,xp,old,gained,nl,mx},next,!bonus&&was<NMs(s)&&mainDone(s)===NMs(s),unl);
  };
}

function render2(){hud()}

function renderConsole(){
  app.innerHTML='<div class="row"><button onclick="go(\'\')">← Niveaux</button></div><div class="grid"><div class="box"><h3>Console libre</h3><div class="ed"><div class="gut"></div><pre class="hl"></pre><textarea id="code" wrap="off" spellcheck="false">print("Hello !")\n</textarea></div><div class="row"><button class="p" id="go">▶ Exécuter</button></div></div><div class="box"><h3>Sortie</h3><pre id="out"></pre><div id="res"></div></div></div>';
  const ta=$('#code');hlOn(ta);ta.onkeydown=e=>edKeys(e,ta);
  $('#go').onclick=async()=>{const r=await run(ta.value);$('#out').textContent=r.out;$('#res').innerHTML=r.err?'<div class="msg ko">❌ '+friendly(r.err,ta.value)+'</div>':''};
}
