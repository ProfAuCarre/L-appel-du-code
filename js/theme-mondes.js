/* theme-mondes.js : applique la DA du monde (attribut data-w sur <body>) selon la page affichée.
   Page d'un niveau (ex. #A4) -> thème du monde ; accueil, cours, console -> thème neutre. */
(function(){const _r=render;render=function(){const r=_r.apply(this,arguments);
  const m=/^#?\/?([A-Z])\d+$/.exec(location.hash||'');
  if(m)document.body.dataset.w=m[1];else delete document.body.dataset.w;return r}})();
