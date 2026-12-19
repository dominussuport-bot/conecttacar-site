(function(){
  var top=document.getElementById('top');
  function s(){top.classList.toggle('solid',window.scrollY>30)}
  s();window.addEventListener('scroll',s,{passive:true});
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});
})();
(function(){var e=document.querySelector('[data-count]');if(!e||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var to=+e.dataset.count,t0=null;function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1),v=Math.round(to*(1-Math.pow(1-p,3)));e.textContent=v.toLocaleString('pt-BR');if(p<1)requestAnimationFrame(f)}
setTimeout(function(){requestAnimationFrame(f)},700)})();
