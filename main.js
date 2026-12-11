const P=[["Shaan & Stitch","shop","shaanandstitch.com"],["Nex Living","shop","nex-living.com"],["Narayanji Gajakwale","shop","narayanjigajakwale.in"],["Wolvenix","shop","wolvenix.in"],["Volamarts","shop","volamarts.com"],["VS Jewels","shop","vsjewels.in"],["Eva Jewellery","shop","evajewellery.in"],["Aayuritz","wp","aayuritz.com"],["Volante International","wp","volanteintl.com"],["IIG India","wp","iigindia.com"],["HS Foundation","wp","hs.foundation"],["Amba Shakti","wp","ambashakti.com"],["Indifoss (staging)","wp","indifoss.nyasatech.in"],["Cube Club (staging)","wp","cube.nyasadigital.com"]];
document.getElementById('track').innerHTML=P.map(p=>`<a class="proj ${p[1]}" href="https://${p[2]}/" target="_blank" rel="noopener"><div class="top"><span>${p[1]==='shop'?'Shopify':'WordPress'}</span><span>${/staging/.test(p[0])?'Staging':'Live'}</span></div><div><h3>${p[0].replace(' (staging)','')}</h3><small>${p[2]}</small></div><span class="go">Visit site</span></a>`).join('');
const w=['WordPress','Shopify','WooCommerce','Elementor','Tailwind CSS','React.js','ACF','Meta Ads pages'];
document.getElementById('mq').innerHTML=[...w,...w,...w,...w].map(t=>`<span>${t}</span>`).join('');

if(window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  gsap.registerPlugin(ScrollTrigger);
  const tl=gsap.timeline();
  tl.from('.copy h1 i',{yPercent:110,duration:.9,ease:'power3.out',stagger:.1})
    .from('.disc',{scale:.6,opacity:0,duration:.8,ease:'power3.out'},0)
    .from('#stage img',{y:40,opacity:0,duration:.8,ease:'power3.out'},.2)
    .from('.badge',{opacity:0,y:16,duration:.5,stagger:.1},.7)
    .from('.pill,.sub,.copy .row',{opacity:0,y:12,duration:.5,stagger:.08},.4);
  gsap.to('#bar',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
  gsap.to('#ghost',{xPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  ScrollTrigger.batch('.bento .tile,.job,.proj',{start:'top 92%',once:true,onEnter:els=>gsap.fromTo(els,{y:24,opacity:0},{y:0,opacity:1,duration:.55,ease:'power2.out',stagger:.06,overwrite:true,clearProps:'transform'})});
  gsap.to('.fl',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.tl',start:'top 70%',end:'bottom 70%',scrub:true}});
}else{document.querySelector('.fl').style.transform='scaleY(1)'}
