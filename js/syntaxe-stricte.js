/* syntaxe-stricte.js : refuse « avancer (3) » (espace avant la parenthèse) avec un message d’aide. */
/* ===== Syntaxe stricte : pas d’espace entre un nom de fonction et sa parenthèse ===== */
(function(){const KW=new Set('if elif else while for in not and or is return lambda yield assert del except with'.split(' '));
const _run=run;run=function(code){
  const L=code.split('\n');
  for(let n=0;n<L.length;n++){const l=L[n].replace(/("([^"\\]|\\.)*"|'([^'\\]|\\.)*')/g,'""').replace(/#.*$/,'');
    const re=/([A-Za-z_]\w*)[ \t]+\(/g;let m;
    while((m=re.exec(l)))if(!KW.has(m[1]))return Promise.resolve({out:'',err:'EspaceError: '+m[1]+'|'+L[n].trim()})}
  return _run(code)};
const _fr=friendly;friendly=function(e,c){const m=/^EspaceError: ([^|]*)\|([\s\S]*)$/.exec(e);
  return m?'<b>Erreur de syntaxe</b> : pas d’espace entre le nom et la parenthèse ! Écris <code>'+esc(m[1])+'(…)</code> et non <code>'+esc(m[1])+' (…)</code>.<br>Ligne concernée : <code>'+esc(m[2])+'</code>':_fr(e,c)};
})();
