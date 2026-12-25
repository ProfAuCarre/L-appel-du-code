/* carte-serpentin.js : accueil, chemin en serpentin dans chaque monde. */
/* ===== Carte en serpentin ===== */
(function(){const _RL=renderList;renderList=function(M){_RL(M);
document.querySelectorAll('.zone').forEach((z,zi)=>{if(SERIES[zi])z.dataset.w=SERIES[zi].k;const p=z.querySelector('.path');if(!p)return;const kids=[...p.children],b=kids.findIndex(e=>e.classList.contains('bl')),main=kids.slice(0,b),C=5;
 main.forEach((n,i)=>{const r=Math.floor(i/C),c=i%C,col=r%2?C-1-c:c;n.style.gridRow=r+1;n.style.gridColumn=col+1;n.classList.remove('lk');
  if(i<main.length-1)n.classList.add(c===C-1?'jd':r%2?'jl':'jr')});
 const br=document.createElement('div');br.className='bonusrow';kids.slice(b).forEach(e=>{e.classList&&e.classList.remove('lk');br.appendChild(e)});p.after(br)})}})();
