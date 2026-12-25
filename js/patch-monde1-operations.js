/* patch-monde1-operations.js : le monde 2 (opérations) devient obligatoire ; le monde 1 ne contient plus de calcul. */
/* ===== Monde 1 sans opérations, Monde 2 = opérations (obligatoire) ===== */
(function(){
const A=SERIES.find(s=>s.k==='A'),O=SERIES.find(s=>s.k==='O');
A.c='<code>print(…)</code> affiche un résultat. Un texte s’écrit entre guillemets : <code>print("Salut")</code>. Un nombre s’écrit sans guillemets : <code>print(2026)</code>. Une instruction par ligne.';
A.lv[3]=P('Guillemets ou pas ?','Entre guillemets, Python affiche le texte <b>tel quel</b>. Affiche exactement <code>7 + 3</code>.','7 + 3');
A.lv[4]=P('Le menu','Affiche <code>Entrée</code>, <code>Plat</code> puis <code>Dessert</code>, un par ligne.','Entrée\nPlat\nDessert');
A.lv[9]=R('Le grand virage','Avance de 3 cases, tourne à droite, avance de 2 cases, tourne à gauche, puis avance de 2 cases.','R...##/###.##/###..F');
A.lv[10]=P('★ Pyramide de lettres','Affiche <code>A</code>, <code>AB</code>, <code>ABC</code> puis <code>ABCD</code>, un par ligne.','A\nAB\nABC\nABCD');
A.lv[11]=R('★ Le serpentin','Trouve le chemin jusqu’au drapeau 🏁 : il faut tourner quatre fois !','R..###/##.###/##...#/####.F');
delete O.opt;delete O.after;O.t='Série O – Les opérations';
O.c='Un calcul s’écrit sans guillemets : <code>print(2 + 3)</code>. Opérations : <code>+ - * /</code>, puissance <code>**</code>, quotient <code>//</code>, reste <code>%</code>.';
O.lv[0]=P('Première addition','Affiche le résultat de <code>8 + 5</code> (sans écrire 13 toi-même !).','13');
})();
