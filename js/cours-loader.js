/* cours-loader.js : charge les données pédagogiques depuis des fichiers HTML (voir leur en-tête pour le format) :
     cours.html  -> diapositives de cours          (SL)
     aides.html  -> coups de pouce + codes à trous (HINTS)
     bugs.html   -> programmes à corriger          (BUGS)
   Chaque fichier est ouvert dans un cadre caché qui renvoie son contenu par postMessage
   (méthode qui marche aussi en local / file://, contrairement à fetch).
   Version « un seul fichier » (dist/index.html) : copies intégrées par tools/build-single.py. */
let cadre=null; /* un seul cadre caché, réutilisé pour les 3 fichiers */
function lireFichier(nom){return new Promise((ok,ko)=>{
  const inl=document.getElementById(nom.replace('.html','-data'));if(inl)return ok(inl.textContent);
  const cle=Math.random().toString(36).slice(2);
  if(!cadre){cadre=document.createElement('iframe');cadre.hidden=true;cadre.setAttribute('aria-hidden','true');cadre.title='données';document.body.appendChild(cadre)}
  const fin=()=>{clearTimeout(t);removeEventListener('message',on)};
  const t=setTimeout(()=>{fin();ko(new Error(nom+' est introuvable ou illisible.'))},8000);
  const on=e=>{if(e.data&&e.data.cle===cle&&typeof e.data.coursHTML==='string'){fin();ok(e.data.coursHTML)}};
  addEventListener('message',on);cadre.src=nom+'#'+cle})}
const lireDoc=async nom=>new DOMParser().parseFromString(await lireFichier(nom),'text/html');
async function chargerCours(){
  try{const cours=await lireDoc('cours.html'),aides=await lireDoc('aides.html'),bugs=await lireDoc('bugs.html'); /* l'un après l'autre */
  
  cours.querySelectorAll('section[id]').forEach(s=>{
    const g=q=>{const e=s.querySelector(q);return e?e.textContent:undefined};
    const x={t:s.dataset.titre,h:s.querySelector('.texte').innerHTML.trim(),ex:g('.ex')};
    if(s.hasAttribute('data-voiture'))x.car=1;
    for(const [k,q] of [['out','.sortie'],['ex2','.ex2'],['out2','.sortie2']]){const v=g('pre'+q);if(v!==undefined)x[k]=v}
    SL[s.id]=x});
  aides.querySelectorAll('section[id]').forEach(s=>{
    const a=s.querySelector('.aide'),c=s.querySelector('.trous');
    HINTS[s.id]=(a?a.textContent.trim():'')+(c?'|'+c.textContent:'')});
  bugs.querySelectorAll('section[id]').forEach(s=>{
    BUGS[s.id]=[...s.querySelectorAll('article')].map(a=>({code:a.querySelector('.code').textContent,out:a.querySelector('.sortie').textContent}))});
  }finally{if(cadre){cadre.remove();cadre=null}}
}
