/* Cursor, contact form and scroll-scrubbed character background.
   The scrub logic is adapted from Sarang's MIT-licensed Nextjs-cinematic-portfolio (see THIRD_PARTY_LICENSE.txt). */
(function(){
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var cd=document.getElementById('cur'),cur={x:0,y:0,sx:0,sy:0};
addEventListener('pointermove',function(e){cur.x=e.clientX;cur.y=e.clientY;cd.style.opacity=1});
(function cl(){requestAnimationFrame(cl);cur.sx+=(cur.x-cur.sx)*.18;cur.sy+=(cur.y-cur.sy)*.18;cd.style.transform='translate('+cur.sx+'px,'+cur.sy+'px)'})();
document.querySelectorAll('a,button,summary').forEach(function(a){a.addEventListener('pointerenter',function(){cd.classList.add('big')});a.addEventListener('pointerleave',function(){cd.classList.remove('big')})});
/* theme toggle (saved in localStorage; the initial value is set in <head> to avoid a flash) */
var root=document.documentElement,tb=document.getElementById('theme');
function paint(){var l=root.dataset.theme==='light';tb.setAttribute('aria-label',l?'Switch to dark mode':'Switch to day mode');tb.title=tb.getAttribute('aria-label')}
paint();tb.addEventListener('click',function(){var n=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}paint()});
/* contact form: Email -> mailto only, WhatsApp -> wa.me only */
var MAIL='amansharma9122004@gmail.com',WA='917722986931',mode='email',c=document.getElementById('c'),cl=document.getElementById('cl'),msg=document.getElementById('msg'),sb=document.getElementById('sb'),rt=document.getElementById('route');
function go(u){window.open(u,'_self')}
function setMode(m){mode=m;var w=m==='wa';document.querySelectorAll('.tog button').forEach(function(x){var on=x.dataset.m===m;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 cl.textContent=w?'Your WhatsApp number':'Your email';c.placeholder=w?'+91 98765 43210':'email@example.com';c.type=w?'tel':'email';c.autocomplete=w?'tel':'email';c.value='';
 sb.textContent=w?'Send via WhatsApp →':'Send via Email →';rt.innerHTML=w?'Opens a WhatsApp chat with <b>+91 77229 86931</b>':'Opens your email app to <b>'+MAIL+'</b>';msg.textContent=''}
document.querySelectorAll('.tog button').forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.m)})});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();
 var n=document.getElementById('n').value.trim(),v=c.value.trim(),r=document.getElementById('r').value.trim();
 if(!n||!v||!r){msg.textContent='Please fill in your name, contact details and reason.';return}
 if(mode==='email'){if(!/^\S+@\S+\.\S+$/.test(v)){msg.textContent='Please enter a valid email address.';return}
  msg.textContent='Opening your email app…';
  go('mailto:'+MAIL+'?subject='+encodeURIComponent('Portfolio enquiry from '+n)+'&body='+encodeURIComponent('Hi Aman,\n\n'+r+'\n\nFrom: '+n+'\nReply to: '+v))}
 else{if(v.replace(/\D/g,'').length<8){msg.textContent='Please enter a valid WhatsApp number.';return}
  msg.textContent='Opening WhatsApp…';
  go('https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Aman, I’m '+n+'.\n'+r+'\nMy WhatsApp: '+v))}});
/* intro: a short scripted "nod" through the first frames so the character moves as soon as the page opens */
var t0=performance.now()+250;
function introP(){if(reduce)return 0;var t=(performance.now()-t0)/2200;return(t>0&&t<1&&scrollY<2)?.06*Math.sin(Math.PI*t):0}
/* background */
var fwd=document.getElementById('vf'),rev=document.getElementById('vr'),lays=[].slice.call(document.querySelectorAll('.lay'));
var FR=window.FR,img=innerWidth<=480||(!fwd&&!FR);
document.body.classList.add(img?'img':'vid');
function sec(id){return id?document.getElementById(id):null}
if(FR){
 var fc=document.getElementById('fc'),g=fc.getContext('2d'),ims=FR.map(function(s){var i=new Image();i.src=s;return i}),cp=0,ve=1;
 function rz(){fc.width=innerWidth;fc.height=innerHeight;var k=document.getElementById('contact');ve=Math.max(1,k.offsetTop+k.offsetHeight*.5-innerHeight*.5)}
 rz();addEventListener('resize',rz);addEventListener('load',rz);
 (function f(){requestAnimationFrame(f);cp+=(Math.max(Math.min(1,scrollY/ve),introP())-cp)*.12;var i=ims[Math.round(cp*(ims.length-1))];if(!i||!i.naturalWidth)return;var s=Math.max(fc.width/i.naturalWidth,fc.height/i.naturalHeight),w=i.naturalWidth*s,hh=i.naturalHeight*s;g.drawImage(i,(fc.width-w)/2,(fc.height-hh)/2,w,hh)})();
}else if(!img){
 var d=0,prevY=scrollY,prevT=performance.now(),vel=0,froz=null,act=fwd,vE=1,FZ=5,PV=90,EDGE=.12;
 function calc(){var k=document.getElementById('contact');vE=Math.max(1,k.offsetTop+k.offsetHeight*.5-innerHeight*.5)}
 calc();addEventListener('load',calc);addEventListener('resize',calc);
 function show(e){if(act===e)return;act=e;fwd.style.opacity=e===fwd?1:0;rev.style.opacity=e===rev?1:0}
 function mk(v){var s=false,p=null;function fl(){if(!p){s=false;return}var t=p.t,f=p.f;p=null;if(Math.abs(v.currentTime-t)<.033){s=false;return}s=true;f&&v.fastSeek?v.fastSeek(t):(v.currentTime=t)}v.addEventListener('seeked',fl);return function(t,f){p={t:Math.max(0,Math.min(d,t)),f:f};if(!s)fl()}}
 var sF=mk(fwd),sR=mk(rev),kF={a:0},kR={a:0};
 function bg(v,t,n,k){if(n-k.a<300||Math.abs(v.currentTime-t)<.3)return;v.fastSeek?v.fastSeek(t):(v.currentTime=t);k.a=n}
 function frame(now){requestAnimationFrame(frame);if(!d)return;
  var dt=Math.max((now-prevT)/1e3,.001);prevT=now;var y=scrollY;vel=vel*.82+((y-prevY)/dt)*.18;prevY=y;
  var ip=introP(),pr=Math.max(Math.min(1,y/vE),ip),tg=pr*d,rt=d-tg,av=Math.abs(vel),atS=tg<=EDGE;
  if(pr>=1){fwd.pause();rev.pause();show(fwd);froz=null;return}
  if(av<FZ||atS){fwd.pause();rev.pause();show(fwd);if(ip>0)froz=null;if(froz===null){froz=(atS&&!ip)?0:tg;sF(froz)}return}
  froz=null;
  if(av<PV){fwd.pause();rev.pause();if(vel>0){if(tg>fwd.currentTime+.033)sF(tg);show(fwd);bg(rev,rt,now,kR)}else{if(rt>rev.currentTime+.033)sR(rt,true);show(rev);bg(fwd,tg,now,kF)}return}
  var iv=d/vE;
  if(vel>0){var r1=Math.min(8,Math.max(.25,vel*iv));if(Math.abs(fwd.playbackRate-r1)>.05)fwd.playbackRate=r1;if(Math.abs(fwd.currentTime-tg)>1.5)fwd.currentTime=tg;if(fwd.paused)fwd.play().catch(function(){});rev.pause();show(fwd);bg(rev,rt,now,kR)}
  else{var r2=Math.min(8,Math.max(.25,av*iv));if(Math.abs(rev.playbackRate-r2)>.05)rev.playbackRate=r2;if(Math.abs(rev.currentTime-rt)>1.5)rev.currentTime=rt;if(rev.paused)rev.play().catch(function(){});fwd.pause();show(rev);bg(fwd,tg,now,kF)}}
 fwd.addEventListener('ended',function(){fwd.pause();fwd.currentTime=d});rev.addEventListener('ended',function(){rev.pause();rev.currentTime=d});
 function setup(){t0=performance.now()+150;d=fwd.duration;fwd.currentTime=0;rev.currentTime=d;requestAnimationFrame(frame);setTimeout(function(){rev.play().then(function(){rev.pause();rev.currentTime=d}).catch(function(){})},3000)}
 if(fwd.readyState>=1)setup();else fwd.addEventListener('loadedmetadata',setup,{once:true});
}else{
 var ids=[null,'projects','about','contact'];
 function idx(){var y=scrollY+innerHeight*.5,r=0;for(var i=1;i<ids.length;i++){var e=sec(ids[i]);if(e&&y>=e.offsetTop)r=i}return r}
 function prog(i){var n=sec(ids[i+1]);if(!n)return 0;var z=n.offsetHeight*.35,rel=scrollY+innerHeight*.5-(n.offsetTop-z);return Math.max(0,Math.min(1,rel/z))}
 function lz(l){if(l&&!l.style.backgroundImage)l.style.backgroundImage='url('+l.dataset.bg+')'}
 (function f(){requestAnimationFrame(f);var i=idx(),p=prog(i);lz(lays[i]);lz(lays[i+1]);
  lays.forEach(function(l,k){if(k===i){l.style.transform='translateY('+(-p*8)+'%)';l.style.opacity=1-p*.6;l.style.zIndex=1}else if(k===i+1){l.style.transform='translateY('+(1-p)*100+'%)';l.style.opacity=.4+p*.6;l.style.zIndex=2}else if(k<i){l.style.transform='translateY(-8%)';l.style.opacity=0;l.style.zIndex=0}else{l.style.transform='translateY(100%)';l.style.opacity=0;l.style.zIndex=0}})})();
}
})();
