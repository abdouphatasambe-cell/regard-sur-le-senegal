(function(){
var b=document.getElementById('burger'),m=document.getElementById('menu');
if(b)b.addEventListener('click',function(){b.setAttribute('aria-expanded',m.classList.toggle('open'))});
var P=[['Accueil','index.html'],['Destinations','destinations.html'],['Lac Rose','destinations.html#lacrose'],['Casamance','destinations.html#casamance'],['Écotourisme','ecotourisme.html'],['Delta du Saloum','ecotourisme.html#saloum'],['Culture et patrimoine','culture.html'],['Île de Gorée','culture.html#goree'],['Dakar','destinations.html#dakar'],['Saint-Louis','culture.html#saint-louis'],['Touba','culture.html#touba'],['Gastronomie','gastronomie.html'],['Conseils pratiques','conseils.html'],['À propos','a-propos.html'],['Contact','contact.html']];
var q=document.getElementById('q'),r=document.getElementById('res');
function n(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
if(q)q.addEventListener('input',function(){var v=n(q.value.trim());if(!v){r.hidden=true;return}
var h=P.filter(function(p){return n(p[0]).indexOf(v)>-1});
r.innerHTML=h.length?h.map(function(p){return '<li><a href="'+p[1]+'">'+p[0]+'</a></li>'}).join(''):'<li><a href="#">Aucun résultat</a></li>';r.hidden=false});
document.addEventListener('click',function(e){if(r&&!e.target.closest('.search'))r.hidden=true});
var els=document.querySelectorAll('.card,.rub,.list article,.cols>div,.fiche,.blk .t');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
els.forEach(function(e){e.classList.add('rv');io.observe(e)})}
})();
