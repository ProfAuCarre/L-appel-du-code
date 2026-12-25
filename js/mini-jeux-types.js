/* mini-jeux-types.js : niveaux 10 à 13 du monde 1 sous forme de mini-jeux (tri, association, QCM, intrus). */
/* ===== Mini-jeux sur les types (sans programmation) ===== */
(function(){
const A=SERIES.find(s=>s.k==='A'),G=(t,tx,game)=>({t,tx,st:'',tests:[],game});
A.lv[9]=G('Range les valeurs','Pour chaque valeur, clique sur son type, puis vérifie.',{k:'sort',items:['-7','"bonjour"','2.5','True','"15"','3.0','False','15'],ans:['int','str','float','bool','str','float','bool','int']});
A.lv[10]=G('Relie les paires','Relie chaque valeur à son type : clique sur une valeur, puis sur le bon type.',{k:'match',pairs:[['42','int'],['0.5','float'],['"Python"','str'],['False','bool']],right:['str','bool','int','float']});
A.lv[11]=G('La bonne réponse','Clique sur la bonne réponse pour chaque question.',{k:'qcm',qs:[['Quel est le type de <code>7.0</code> ?',['int','float','str','bool'],'float'],['Quel est le type de <code>"3.14"</code> ?',['int','float','str','bool'],'str'],['Laquelle de ces valeurs est un booléen ?',['"True"','True','1','"vrai"'],'True'],['Laquelle de ces valeurs est de type <code>int</code> ?',['12.0','"12"','12','"douze"'],'12'],['Qu’affiche <code>print(type(False))</code> ?',['False',"<class 'str'>","<class 'bool'>","<class 'int'>"],"<class 'bool'>"]]});
A.lv[12]=G('Trouve l’intrus','Dans chaque groupe, une valeur n’a pas le même type que les autres : clique sur l’intrus !',{k:'qcm',qs:[['Quel est l’intrus ?',['4','18','3.5','-2'],'3.5'],['Quel est l’intrus ?',['"a"','"12"','12','"Vrai"'],'12'],['Quel est l’intrus ?',['True','"True"','False'],'"True"'],['Quel est l’intrus ?',['1.0','2.5','3','0.1'],'3'],['Quel est l’intrus ?',['"15"','"quinze"','15.0','"1.5"'],'15.0']]});
const COL=['#ff6b4a','#0fb5a6','#4f7df0','#9b5de5'];
const _RL=renderLevel;
renderLevel=function(si,i){
  const s=SERIES[si],l=s.lv[i];if(!l.game)return _RL(si,i);
  if(!seen.At)return renderSlide('At',[si,i]);
  const id=key(s,i),g=l.game,bonus=i>=NMs(s);let next='';
  if(i<NMs(s)-1||(bonus&&i<s.lv.length-1))next=key(s,i+1);else if(i===NMs(s)-1&&nextReq(si))next=nextReq(si).k+'1';
  app.innerHTML='<div class="row"><button onclick="go(\'\')">← Niveaux</button><button onclick="go(\'cours-At\')">📘 Cours sur les types</button><span class="hint">Niveau '+id+'</span></div><div class="box gbox"><h3>'+id+' · '+l.t+'</h3><div class="mod">🎲 Mini-jeu · sans programmation</div><div class="mission"><b>🎯 Mission :</b> '+l.tx+'</div><div id="gm"></div><div id="res"></div></div>';
  const gm=$('#gm'),res=$('#res'),A_=q=>[...gm.querySelectorAll(q)];
  const bad=m=>{fails[id]=(fails[id]||0)+1;save();res.innerHTML='<div class="msg ko">❌ '+m+'</div>'};
  const win=()=>{const was=mainDone(s),fl=fails[id]||0,base=bonus?15:10,pen=Math.min(fl,base-3),xp=Math.max(1,base-pen),old=lvXp(s,i),gained=Math.max(0,xp-old);
    prog[id]=1;xps[id]=Math.max(old,xp);delete fails[id];save();render2();celebrate(gained);res.innerHTML='<div class="msg ok">✅ Mini-jeu réussi !</div>';
    popup(si,i,id,{base,fl,pen,over:false,lp:0,xp,old,gained,nl:0,mx:0},next,!bonus&&was<NMs(s)&&mainDone(s)===NMs(s),false)};
  if(g.k==='sort'){const sel={};
    gm.innerHTML='<div class="tg">'+g.items.map((v,j)=>'<div class="tgr"><code class="gv">'+esc(v)+'</code><span>'+TY.map(t=>'<button data-j="'+j+'">'+t+'</button>').join('')+'</span></div>').join('')+'</div><div class="row"><button class="p" id="gchk">✔ Vérifier</button></div>';
    A_('[data-j]').forEach(b=>b.onclick=()=>{sel[b.dataset.j]=b.textContent;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))});
    $('#gchk').onclick=()=>{let e=0;A_('.tgr').forEach((r,j)=>{r.classList.remove('ok','ko');if(sel[j])r.classList.add(sel[j]===g.ans[j]?'ok':'ko');if(sel[j]!==g.ans[j])e++});e?bad(e+' réponse(s) fausse(s) ou manquante(s) : corrige les lignes en rouge.'):win()}}
  if(g.k==='match'){let pick=null,done=0;
    gm.innerHTML='<div class="mt"><div>'+g.pairs.map((p,j)=>'<button class="mL" data-j="'+j+'"><code>'+esc(p[0])+'</code></button>').join('')+'</div><div>'+g.right.map(t=>'<button class="mR">'+t+'</button>').join('')+'</div></div><p class="hint">Clique sur une valeur à gauche, puis sur son type à droite.</p>';
    A_('.mL').forEach(b=>b.onclick=()=>{A_('.mL').forEach(x=>x.classList.remove('on'));b.classList.add('on');pick=b});
    A_('.mR').forEach(b=>b.onclick=()=>{if(!pick)return res.innerHTML='<div class="msg ko">Choisis d’abord une valeur à gauche.</div>';const p=g.pairs[pick.dataset.j];
      if(p[1]===b.textContent){[pick,b].forEach(x=>{x.disabled=true;x.classList.remove('on');x.style.background=COL[done];x.style.color='#fff'});pick=null;res.innerHTML='';if(++done===g.pairs.length)win()}
      else{bad('<code>'+esc(p[0])+'</code> n’est pas de type <code>'+b.textContent+'</code>.');b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}})}
  if(g.k==='qcm'){let q=0;const show=()=>{const Q=g.qs[q];
    gm.innerHTML='<div class="qn">Question '+(q+1)+' / '+g.qs.length+'</div><p class="qq">'+Q[0]+'</p><div class="qo">'+Q[1].map(o=>'<button><code>'+esc(o)+'</code></button>').join('')+'</div>';
    A_('.qo button').forEach((b,j)=>b.onclick=()=>{if(Q[1][j]===Q[2]){b.classList.add('good');A_('.qo button').forEach(x=>x.disabled=true);res.innerHTML='<div class="msg ok">✅ Bonne réponse !</div>';setTimeout(()=>{q++;res.innerHTML='';q<g.qs.length?show():win()},700)}
      else{b.classList.add('bad');b.disabled=true;bad('Ce n’est pas la bonne réponse, réessaie !')}})};show()}
};
const TY=['int','float','str','bool'];
const _RC=renderCourses;renderCourses=function(){_RC();app.insertAdjacentHTML('beforeend',slideHTML('At',''))};
})();
