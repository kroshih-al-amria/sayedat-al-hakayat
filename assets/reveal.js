/* سيدة الحكايات — ظهور هادي عند التمرير (بدون مكتبات) */
(function(){
  try{
    if(!('IntersectionObserver' in window)) return;
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var sel='.card,.bcard,.sum-card,.sec-head,.lead,.pagelead,.pagebody > *,.article > h2,.article > p,.bhow,.bpub,.bhook,.site-foot .mark,.rule,.bback,.pub-list li';
    var els=[].slice.call(document.querySelectorAll(sel)).filter(function(el){
      return el && !el.closest('.themebar') && !el.closest('.nav');
    });
    if(!els.length) return;
    els.forEach(function(el){el.classList.add('rv')});
    var io=new IntersectionObserver(function(list){
      list.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('rv-in'); io.unobserve(e.target); }
      });
    },{rootMargin:'0px 0px -6% 0px',threshold:0.06});
    els.forEach(function(el){io.observe(el)});
  }catch(err){}
})();


/* زر الألوان (باليتة) + مربع الاختيار */
(function(){
  try{
    var old=document.querySelector('.themebar');
    var THEMES=[['khuta','الأساسي','linear-gradient(135deg,#0A100D,#7CE39A)'],['navy','كحلي','#202A35'],['pink','وردي','#F3D9E1'],['cream','كريمي','#F1E8D6'],['green','أخضر','#D6E8DC'],['glow','بينك متوهج','linear-gradient(135deg,#FF5FA2,#8A3FF0)']];
    var key='sdh-theme';
    function cur(){ try{ return localStorage.getItem(key)||'khuta'; }catch(e){ return 'khuta'; } }
    function apply(t){
      var h=document.documentElement;
      if(t&&t!=='khuta'){ h.setAttribute('data-theme',t); } else { h.removeAttribute('data-theme'); }
      try{ localStorage.setItem(key,t||'khuta'); }catch(e){}
      [].forEach.call(panel.querySelectorAll('button[data-t]'),function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-t')===(t||'khuta')?'true':'false'); });
    }
    if(old) old.parentNode.removeChild(old);
    var fab=document.createElement('button');
    fab.className='themefab'; fab.type='button'; fab.setAttribute('aria-label','ألوان الموقع'); fab.setAttribute('aria-expanded','false');
    fab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 100 18h1.2a1.8 1.8 0 001.4-3 1.8 1.8 0 011.4-3H18a3 3 0 003-3 9 9 0 00-9-9z"/><circle cx="7.6" cy="11.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="10.2" cy="7.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.6" cy="7.4" r="1.1" fill="currentColor" stroke="none"/></svg>';
    var panel=document.createElement('div');
    panel.className='themepanel'; panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','اختيار لون الموقع');
    var html='<div class="tp-head"><span>لون الموقع</span><button type="button" class="tp-x" aria-label="إغلاق">×</button></div>';
    THEMES.forEach(function(t){
      html+='<button type="button" data-t="'+t[0]+'" aria-pressed="false"><span class="sw" style="background:'+t[2]+'"></span><span class="nm">'+t[1]+'</span><span class="ck">✓</span></button>';
    });
    panel.innerHTML=html;
    document.body.appendChild(fab); document.body.appendChild(panel);
    apply(cur());
    function open(){ panel.classList.add('open'); fab.setAttribute('aria-expanded','true'); show(); }
    function close(){ panel.classList.remove('open'); fab.setAttribute('aria-expanded','false'); }
    fab.addEventListener('click',function(e){ e.stopPropagation(); panel.classList.contains('open')?close():open(); });
    panel.addEventListener('click',function(e){
      var b=e.target.closest('button[data-t]');
      if(b){ apply(b.getAttribute('data-t')); close(); return; }
      if(e.target.closest('.tp-x')){ close(); }
    });
    document.addEventListener('click',function(e){ if(!panel.contains(e.target)&&!fab.contains(e.target)) close(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var last=window.pageYOffset||document.documentElement.scrollTop, down=0, hidden=false, t=null;
    function hide(){ if(hidden||reduce)return; hidden=true; fab.style.transform='translateY(190%)'; fab.style.opacity='0'; }
    function show(){ if(!hidden)return; hidden=false; fab.style.transform=''; fab.style.opacity=''; }
    window.addEventListener('scroll',function(){
      var y=window.pageYOffset||document.documentElement.scrollTop;
      if(y>last+3){ down+=Math.abs(y-last); if(down>36){ hide(); if(panel.classList.contains('open')) close(); } }
      else if(y<last-3){ down=0; show(); }
      last=y; clearTimeout(t); t=setTimeout(show,650);
    },{passive:true});
  }catch(e){}
})();
