(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$(".bg"), nav=$(".nav");
  if(bg&&nav){bg.addEventListener("click",function(){nav.classList.toggle("open")});
    $$(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});}

  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.08});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  /* сборка объекта */
  var chips=$$(".chip"), sts=$$(".iso .st"), out=$("#buildOut"), all=$("#buildAll");
  var NAMES={1:"Коробка и фронтон",2:"Кровля",3:"Терраса",4:"Навес",5:"Гараж и каркасы"};
  function show(n){
    sts.forEach(function(g,i){ if(i>0) g.classList.toggle("on", i<=n); });
    chips.forEach(function(c){ c.classList.toggle("on", +c.getAttribute("data-s")===n); });
    if(out){
      var t=[];for(var i=1;i<=n;i++)t.push(NAMES[i]);
      out.innerHTML="На объекте: <b>"+t.join(" · ")+"</b>";
    }
  }
  chips.forEach(function(c){
    c.addEventListener("click",function(){ show(+c.getAttribute("data-s")); });
  });
  if(all){
    all.addEventListener("click",function(){
      var n=0;
      (function tick(){ n++; show(n); if(n<5) setTimeout(tick,520); })();
    });
  }
  if(sts.length) show(1);

  /* faq */
  $$(".fq__q").forEach(function(b){
    b.addEventListener("click",function(){
      var box=b.parentNode, a=$(".fq__a",box);
      var open=box.classList.toggle("on");
      a.style.maxHeight=open?(a.scrollHeight+"px"):"0px";
      b.setAttribute("aria-expanded",open?"true":"false");
    });
  });
})();
