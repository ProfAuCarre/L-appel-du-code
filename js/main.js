/* main.js : démarrage du site (à charger en dernier) : charge cours, aides et bugs, puis affiche. */
chargerCours().then(()=>{window.addEventListener('hashchange',render);render()}).catch(e=>{
  app.innerHTML='<div class="box"><h3>Impossible de charger les données</h3><p>'+esc(String(e.message||e))+'</p><p>Vérifie que <code>cours.html</code>, <code>aides.html</code> et <code>bugs.html</code> sont bien dans le même dossier que <code>index.html</code>.</p></div>'});
