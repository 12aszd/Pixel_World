// shared behaviours: reveal, progress bar, counters, coaster svg
(function(){
  var obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');obs.unobserve(e.target);}});},{threshold:0.12});
  document.querySelectorAll('.reveal,.rstat,.panel-box').forEach(function(el){obs.observe(el);});
})();
(function(){
  var bar=document.getElementById('progress');
  if(!bar)return;
  addEventListener('scroll',function(){
    var h=document.documentElement;
    bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  },{passive:true});
})();
(function(){
  function animate(el){
    var to=parseFloat(el.dataset.to),pre=el.dataset.prefix||'',suf=el.dataset.suffix||'';
    var t0=null,dur=1400;
    function step(t){
      if(!t0)t0=t;
      var p=Math.min((t-t0)/dur,1);
      p=1-Math.pow(1-p,3);
      el.textContent=pre+Math.round(to*p)+suf;
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){animate(e.target);obs.unobserve(e.target);}});},{threshold:0.4});
  document.querySelectorAll('.count').forEach(function(el){obs.observe(el);});
})();
(function(){
  var track=document.getElementById('pwTrack'),car=document.getElementById('pwCar');
  if(track&&car){var total=track.getTotalLength(),d=0;(function f(){d=(d+1.8)%total;var p=track.getPointAtLength(d),q=track.getPointAtLength((d+2)%total);var a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;car.setAttribute('transform','translate('+p.x+','+p.y+') rotate('+a+')');requestAnimationFrame(f);})();}
})();
