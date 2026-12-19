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
