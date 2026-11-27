(function(){var cur=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.nav-link').forEach(function(a){if(a.getAttribute('href')===cur)a.classList.add('active')})})();
(function(){
  var rows=document.querySelectorAll('.service-row');
  if(!rows.length)return;
  if(!('IntersectionObserver' in window)){rows.forEach(function(r){r.classList.add('in-view')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}})},{threshold:.2});
  rows.forEach(function(r){io.observe(r)});
})();
