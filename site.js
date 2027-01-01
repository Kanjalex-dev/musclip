(function(){
var d=document,$=function(s){return [].slice.call(d.querySelectorAll(s))},lit=function(k){try{return localStorage.getItem(k)}catch(e){return null}},ecrit=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
var calme=matchMedia('(prefers-reduced-motion: reduce)').matches,pause=calme||lit('pause')==='1',vus=new Set();
var V=$('video[data-ex]');
function jouer(v){if(pause||!vus.has(v))v.pause();else{var p=v.play();if(p)p.catch(function(){})}}
function source(v,s){var b=v.dataset.base+'m/'+v.dataset.ex+'-'+(v.dataset.sexe||s)+'-'+v.dataset.taille;v.poster=b+'.webp';v.src=b+'.mp4';jouer(v)}
// origine : ?ref=github suit le visiteur de lien en lien, sans rien enregistrer, jusqu'à la commande
var ref=(new URLSearchParams(location.search).get('ref')||'').replace(/[^\w-]/g,'').slice(0,40);
if(ref)$('a[href]').forEach(function(a){if(a.origin===location.origin&&/\.html$/.test(a.pathname)&&a.getAttribute('href')[0]!=='#')a.search='?ref='+ref});
// homme ou femme
var sexe=lit('sexe')==='f'?'f':'h';
function genre(s){sexe=s;$('[data-sexe-choix]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sexeChoix===s)});V.forEach(function(v){source(v,s)});$('[data-h]').forEach(function(e){e.textContent=e.dataset[s]})}
$('[data-sexe-choix]').forEach(function(b){b.onclick=function(){ecrit('sexe',b.dataset.sexeChoix);genre(b.dataset.sexeChoix)}});
genre(sexe);
if('IntersectionObserver'in window){var o=new IntersectionObserver(function(L){L.forEach(function(x){x.isIntersecting?vus.add(x.target):vus.delete(x.target);jouer(x.target)})},{rootMargin:'120px'});V.forEach(function(v){o.observe(v)})}else V.forEach(function(v){vus.add(v);jouer(v)});
// pause générale
$('[data-pause]').forEach(function(b){var maj=function(){b.setAttribute('aria-label',pause?b.dataset.lire:b.dataset.pause);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(pause?'M7 4l13 8-13 8z':'M6 4h4v16H6zM14 4h4v16h-4z')+'"/></svg>'};b.hidden=false;maj();b.onclick=function(){pause=!pause;ecrit('pause',pause?'1':'0');maj();V.forEach(jouer)}});
// couleur de la marque
$('[data-teinte]').forEach(function(b){b.onclick=function(){d.documentElement.style.setProperty('--marque',b.dataset.teinte);$('[data-teinte]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});
// le geste, position par position
var c=d.getElementById('curseur');
if(c){var f=d.querySelector('.planche'),n=d.getElementById('num'),pos=function(){var k=+c.value;n.textContent=k+1;f.style.left=(-8+k/24*50)+'%';f.style.backgroundPosition=(k%5)*25+'% '+Math.floor(k/5)*25+'%'};c.oninput=pos;pos()}
// netteté : 180 px contre 1080 px
$('[data-compare]').forEach(function(i){var b=i.parentNode.querySelector('.compare'),m=function(){b.style.setProperty('--c',i.value+'%')};i.oninput=m;m()});
// téléphone : le bouton d'achat reste visible quand le formulaire sort de l'écran
var B=d.getElementById('barre'),Q=d.getElementById('achat');
if(B&&Q&&'IntersectionObserver'in window){d.body.classList.add('avecbarre');new IntersectionObserver(function(L){B.hidden=L[0].isIntersecting}).observe(Q)}
// catalogue
var F=d.getElementById('filtres');
if(F){var net=function(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()},C=$('.carte'),P=new URLSearchParams(location.search),K=['q','muscle','kit','level'];
K.forEach(function(k){var v=P.get(k);if(v)F.elements[k].value=v;if(F.elements[k].value==null||F.elements[k].selectedIndex===-1)F.elements[k].value=''});
var tri=function(){var N=0,q=net(F.elements.q.value.trim()),A=K.some(function(k){return F.elements[k].value});C.forEach(function(a){var ok=net(a.dataset.texte).indexOf(q)>-1&&['muscle','kit','level'].every(function(k){return !F.elements[k].value||a.dataset[k]===F.elements[k].value});a.hidden=!ok;N+=ok});
var e=d.getElementById('compte');e.textContent=N+' '+(N===1?e.dataset.un:e.dataset.plus);d.getElementById('vide').hidden=N>0;d.getElementById('vider').hidden=!A;
var u=new URLSearchParams();K.forEach(function(k){if(F.elements[k].value)u.set(k,F.elements[k].value)});try{history.replaceState(null,'',location.pathname+(ref&&u.set('ref',ref),u+''?'?'+u:''))}catch(e){}};
F.oninput=F.onchange=tri;F.onsubmit=function(e){e.preventDefault()};d.getElementById('vider').onclick=function(){F.reset();tri();F.elements.q.focus()};tri()}
// copier la ligne de code
$('[data-copier]').forEach(function(b){if(!navigator.clipboard)return;b.hidden=false;b.onclick=function(){navigator.clipboard.writeText(d.getElementById('code').textContent).then(function(){var t=b.textContent;b.textContent=b.dataset.copier;setTimeout(function(){b.textContent=t},1800)}).catch(function(){})}});
// livraison : la clé arrive dans l'adresse après le paiement, le navigateur déchiffre l'archive
var A=d.getElementById('achat');if(A&&ref){var I=d.createElement('input');I.type='hidden';I.name='client_reference_id';I.value=ref;A.appendChild(I)}
if(A)A.addEventListener('submit',function(){ecrit('musclip-l',d.documentElement.lang)});
var Z=d.getElementById('livraison');
if(Z&&d.documentElement.lang==='en'&&lit('musclip-l')==='fr'&&new URLSearchParams(location.search).get('k')){location.replace('fr/'+location.pathname.split('/').pop()+location.search);return}
if(Z){var P=Z.dataset.prefixe||'',cle=new URLSearchParams(location.search).get('k')||lit('musclip-k'+P),etat=d.getElementById('etat'),oct=function(t){t=t.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(t),function(c){return c.charCodeAt(0)})};
var ouvre=function(k){d.getElementById('ferme').hidden=true;d.getElementById('ouvert').hidden=false;ecrit('musclip-k'+P,cle);try{history.replaceState(null,'',location.pathname)}catch(e){}
$('[data-lot]').forEach(function(b){b.onclick=function(){var t=b.textContent,n=b.dataset.lot,T=+b.dataset.taille;b.disabled=true;etat.textContent='';
fetch(Z.dataset.base+'d/'+n+'.bin').then(function(r){if(!r.ok)throw 0;var R=r.body.getReader(),M=[],q=0;return R.read().then(function s(x){if(x.done)return new Blob(M).arrayBuffer();M.push(x.value);q+=x.value.length;b.textContent=Z.dataset.attente+' '+Math.min(99,Math.round(q/T*100))+' %';return R.read().then(s)})})
.then(function(a){return crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12),additionalData:new TextEncoder().encode(n)},k,a.slice(12))})
.then(function(z){var u=URL.createObjectURL(new Blob([z],{type:'application/zip'})),l=d.createElement('a');l.href=u;l.download='musclip-'+(P?'':'50-')+n+'.zip';d.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},6e4);b.textContent=Z.dataset.pret;b.disabled=false;setTimeout(function(){b.textContent=t},4000)})
.catch(function(){etat.textContent=Z.dataset.erreur;b.textContent=t;b.disabled=false})}})};
if(cle&&window.crypto&&crypto.subtle){try{var K=oct(cle);if(K.length===32)crypto.subtle.importKey('raw',K,'AES-GCM',false,['decrypt']).then(function(k){return fetch(Z.dataset.base+'d/'+P+'temoin.bin').then(function(r){return r.arrayBuffer()}).then(function(a){return crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12),additionalData:new TextEncoder().encode(P+'temoin')},k,a.slice(12))}).then(function(){ouvre(k)})}).catch(function(){})}catch(e){}}}
})();
