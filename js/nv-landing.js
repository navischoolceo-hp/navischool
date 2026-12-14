/*! NAVISCHOOL landing 57c459f1 */
(function(){var CFG={"u":"https://uhsinochulfxhopbsmjp.supabase.co","k":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVoc2lub2NodWxmeGhvcGJzbWpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyOTExNzQsImV4cCI6MjExMDg2NzE3NH0.ozK_kByLTMvr5RgtBOXQle8QNt9qaXwCYpy5P1FLcnY"};
var R=document.getElementById('nvLand');if(!R)return;var W=window,D=document;
var bar=R.querySelector('.nl-progress span'),art=R.querySelector('.nl-art'),apply=R.querySelector('#apply'),fl=R.querySelector('.nl-float'),seen=false;
function tick(){if(art&&bar){var r=art.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-W.innerHeight)));bar.style.transform='scaleX('+p.toFixed(4)+')'}if(fl){var on=W.scrollY>320&&!seen;fl.classList.toggle('is-on',on);fl.setAttribute('aria-hidden',on?'false':'true');fl.tabIndex=on?0:-1}}
if(apply&&'IntersectionObserver' in W)new IntersectionObserver(function(es){seen=es[0].isIntersecting;tick()},{rootMargin:'0px 0px -20% 0px'}).observe(apply);
var raf=0;W.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;tick()})},{passive:true});W.addEventListener('resize',tick);tick();
R.querySelectorAll('a[href="#apply"]').forEach(function(a){a.addEventListener('click',function(e){if(!apply)return;e.preventDefault();apply.scrollIntoView({behavior:W.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(function(){var f=apply.querySelector('input:not(.nl-hp),textarea');if(f)try{f.focus({preventScroll:true})}catch(x){}},500)})});
// 광고 유입 (utm_*) — 처음 들어온 주소 기준으로 기억
var utm={};try{var q=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid'].forEach(function(k){var v=q.get(k);if(v)utm[k]=v.slice(0,200)});if(Object.keys(utm).length)sessionStorage.setItem('nv.utm',JSON.stringify(utm));else utm=JSON.parse(sessionStorage.getItem('nv.utm')||'{}')}catch(x){}
function rpc(fn,p,keep){var H={'Content-Type':'application/json',apikey:CFG.k};if(/^eyJ/.test(CFG.k))H.Authorization='Bearer '+CFG.k;return fetch(CFG.u+'/rest/v1/rpc/'+fn,{method:'POST',headers:H,body:JSON.stringify({p:p}),keepalive:!!keep}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{ok:r.ok,j:j}})})}
function fileBtns(box,files,t){var lab=box.getAttribute('data-label');box.innerHTML='';(files||[]).filter(function(f){return f&&f.url}).slice(0,1).forEach(function(f){if(!f||!f.url)return;var a=D.createElement('a');a.className='nl-btn';a.href=f.url;a.rel='noopener';var same=/^\.?\//.test(f.url)||f.url.indexOf(location.origin)===0;if(same&&f.mode!=='open')a.setAttribute('download','');else a.target='_blank';a.textContent=lab+(f.mode==='open'?' ↗':' ↓');if(t)a.addEventListener('click',function(){try{rpc('nv_lead_files',{t:t,hit:true},true)}catch(x){}});box.appendChild(a)})}
if(R.classList.contains('nl-dlp')){var slug=R.getAttribute('data-slug'),key='nv.dl.'+slug,t=(location.hash.match(/[#&]t=([0-9a-f-]{36})/i)||[])[1];try{if(t)localStorage.setItem(key,t);else t=localStorage.getItem(key)}catch(x){}
var wait=R.querySelector('.nl-dlp-wait'),ok=R.querySelector('.nl-dlp-ok'),miss=R.querySelector('.nl-dlp-miss');function nope(m){wait.hidden=true;miss.hidden=false;if(m)miss.querySelector('.nl-dlp-msg').textContent=m;try{localStorage.removeItem(key)}catch(x){}}
if(!t||!CFG||!W.fetch)return nope();
rpc('nv_lead_files',{t:t}).then(function(res){var j=res.j||{};if(!res.ok||!j.ok)return nope(j.error==='expired'?'다운로드 기간(신청 후 90일)이 지났습니다. 다시 신청해 주세요.':j.error==='closed'?'지금은 이 전자책을 받을 수 없습니다.':'');
wait.hidden=true;ok.hidden=false;var m=ok.querySelector('.nl-dlp-msg');m.textContent=m.getAttribute('data-msg').replace(/\{이름\}/g,j.name||'');fileBtns(ok.querySelector('.nl-files'),j.files,t);
try{(W.dataLayer=W.dataLayer||[]).push({event:'nv_download_page',landing:slug})}catch(x){}}).catch(function(){nope('인터넷 연결을 확인하고 새로고침해 주세요.')});return}
var form=R.querySelector('.nl-form');if(!form)return;var err=form.querySelector('.nl-err'),btn=form.querySelector('.nl-submit'),done=R.querySelector('.nl-done');
var ph=form.querySelector('[name=phone]');ph.addEventListener('input',function(){var d=ph.value.replace(/\D/g,'').slice(0,11),o=d;if(d.length>3&&d.indexOf('02')===0)o=d.length>9?d.slice(0,2)+'-'+d.slice(2,6)+'-'+d.slice(6):d.slice(0,2)+'-'+d.slice(2,5)+(d.length>5?'-'+d.slice(5):'');else if(d.length>3)o=d.length>10?d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7):d.slice(0,3)+'-'+d.slice(3,6)+(d.length>6?'-'+d.slice(6):'');ph.value=o});
form.querySelectorAll('.nl-in').forEach(function(i){i.addEventListener('input',function(){i.removeAttribute('aria-invalid')})});
function fail(m,el){err.textContent=m;if(el){el.setAttribute('aria-invalid','true');try{el.focus()}catch(x){}}}
form.addEventListener('submit',function(e){e.preventDefault();err.textContent='';
var ans=[],bad=null;form.querySelectorAll('.nl-q').forEach(function(f){if(bad)return;var t=f.getAttribute('data-type'),a='';if(t==='text')a=f.querySelector('textarea').value.trim();else a=[].map.call(f.querySelectorAll('input:checked'),function(i){return i.value}).join(', ');if(!a&&f.getAttribute('data-req')){bad=f;return}if(a)ans.push({q:f.getAttribute('data-q'),a:a})});
if(bad){fail('「'+bad.getAttribute('data-q')+'」에 답해 주세요.');bad.scrollIntoView({block:'center'});return}
var n=form.name.value.trim(),p=ph.value.replace(/\D/g,''),m=form.email.value.trim();
if(n.length<2)return fail('성함을 입력해 주세요.',form.name);
if(!/^0\d{8,10}$/.test(p))return fail('전화번호를 확인해 주세요.',ph);
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m))return fail('이메일 주소를 확인해 주세요.',form.email);
if(!form.consent.checked)return fail('개인정보 수집 · 이용에 동의해 주세요.',form.consent);
if(!CFG||!W.fetch)return fail('지금은 온라인 신청을 받을 수 없습니다. 잠시 후 다시 시도해 주세요.');
btn.disabled=true;var old=btn.textContent;btn.textContent='보내는 중…';
var body={p:{slug:form.getAttribute('data-slug'),name:n,phone:p,email:m,consent:true,answers:ans,utm:utm,page:location.href.split('#')[0],ref:D.referrer||'',ua:navigator.userAgent,hp:form.website.value}};
rpc('nv_submit_lead',body.p).then(function(res){
btn.disabled=false;btn.textContent=old;var j=res.j||{};if(!res.ok||!j.ok)return fail(j.error||j.message||'신청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.');
try{(W.dataLayer=W.dataLayer||[]).push({event:'nv_lead',landing:body.p.slug});if(W.fbq)W.fbq('track','Lead');if(W.gtag)W.gtag('event','generate_lead',{landing:body.p.slug})}catch(x){}
if(j.dl&&j.t){try{localStorage.setItem('nv.dl.'+body.p.slug,j.t)}catch(x){}location.href='download-'+body.p.slug+'.html#t='+j.t;return}
form.hidden=true;done.hidden=false;try{done.focus({preventScroll:true})}catch(x){}done.scrollIntoView({block:'center'});
}).catch(function(){btn.disabled=false;btn.textContent=old;fail('인터넷 연결을 확인하고 다시 시도해 주세요.')})});
})();
