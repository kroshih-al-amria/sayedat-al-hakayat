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

/* شريط الألوان: يختفي وهو نازل، ويظهر لما يقف أو يطلع لفوق */
(function(){
  try{
    var bar=document.querySelector('.themebar'); if(!bar) return;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isStory=location.pathname.indexOf('/story/')>-1;
    var last=window.pageYOffset||document.documentElement.scrollTop, down=0, hidden=false, t=null;
    function hide(){ if(hidden)return; hidden=true; bar.style.transform='translateY(170%)'; bar.style.opacity='0'; bar.style.pointerEvents='none'; }
    function show(){ if(!hidden)return; hidden=false; bar.style.transform=''; bar.style.opacity=''; bar.style.pointerEvents=''; }
    if(reduce) return;
    window.addEventListener('scroll',function(){
      var y=window.pageYOffset||document.documentElement.scrollTop;
      if(y>last+3){ down+=Math.abs(y-last); if(down>36) hide(); }
      else if(y<last-3){ down=0; show(); }
      last=y;
      clearTimeout(t);
      if(!isStory){ t=setTimeout(show,650); }
    },{passive:true});
  }catch(e){}
})();
