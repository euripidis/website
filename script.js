
(function(){
  var toggle=document.querySelector('[data-menu-toggle]'),nav=document.getElementById('main-nav');
  if(toggle&&nav){toggle.addEventListener('click',function(){var o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',o);toggle.firstElementChild.textContent=o?'Κλείσιμο ✕':'Μενού ☰';});
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.firstElementChild.textContent='Μενού ☰';});});}
  document.querySelectorAll('.nav-group>button').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var g=b.parentElement,o=g.classList.toggle('open');b.setAttribute('aria-expanded',o);});});
  document.addEventListener('click',function(e){document.querySelectorAll('.nav-group.open').forEach(function(g){if(!g.contains(e.target)&&window.innerWidth>1180){g.classList.remove('open');g.firstElementChild.setAttribute('aria-expanded','false');}});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.nav-group.open').forEach(function(g){g.classList.remove('open');});}});
  var chips=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.lab-card');
  chips.forEach(function(c){c.addEventListener('click',function(){var f=c.dataset.filter;chips.forEach(function(x){x.setAttribute('aria-pressed',x===c);});cards.forEach(function(card){card.hidden=!(f==='all'||card.dataset.group===f);});});});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
})();
