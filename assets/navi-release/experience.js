
(() => {
 const origin=new URL('./',document.baseURI).href,core='./',programs='./';
 const map={'index.html':'./index.html','index-heartful-review.html':'./index.html','column.html':'./explore.html','programs.html':'./programs-review.html','program-detail.html':'./programs-review.html','program-p-insight-heartful-review.html':'./program-p-insight.html','columns-perspective.html':'./perspective.html','columns-choice.html':'./choice.html','columns-self.html':'./self.html','perspective-program.html':'./program-p-insight.html','choice-program.html':'./program-p-booksalon.html','self-program.html':'./program-p-lifechanger.html'};
 function route(value){if(typeof value!=='string'||!value||value==='#'||/^(javascript:|mailto:|tel:)/.test(value))return value;
  if(value[0]==='#')return new URL(value,location.href).href;
  let u;try{u=new URL(value,'https://navischool.co.kr/')}catch{return value}
  if(!['navischool.co.kr','www.navischool.co.kr','navischoolceo-hp.github.io',location.hostname,'navischool-review-v4-20261221.booktuber.chatgpt.site'].includes(u.hostname))return value;
  const name=u.pathname.split('/').pop();
  let path=map[name];if(/^column-(perspective|choice|self)-\d\d\.html$/.test(name))path=core+name;
  if(path)return new URL(path+u.search+u.hash,origin).href;
  if(name.endsWith('.html'))return new URL(name+u.search+u.hash,origin).href;
  return value;
 }
 function dataLinks(data){if(Array.isArray(data)){data.forEach(dataLinks);return}if(!data||typeof data!=='object')return;for(const [key,value] of Object.entries(data)){if(['url','href','link','link_url','btn_url','pdf_url','home_url'].includes(key)&&typeof value==='string')data[key]=route(value);else if(value&&typeof value==='object')dataLinks(value)}}
 if(window.__HTU_CMS_DATA__&&Array.isArray(window.__HTU_CMS_DATA__.notices))window.__HTU_CMS_DATA__.notices=window.__HTU_CMS_DATA__.notices.filter(n=>n.title!=='테스트');
 dataLinks(window.__HTU_CMS_DATA__);dataLinks(window.HTU_CMS_SNAPSHOT);

 function buttons(){
  const hero=document.getElementById('nwHero');if(!hero)return;
  let wrap=hero.querySelector('.nv-classic-actions'),first=hero.querySelector('.cta');if(!first){const parent=hero.querySelector('.content');if(!parent)return;first=document.createElement('a');first.className='cta is-gold';first.innerHTML='<span class="cta-t"></span>';parent.append(first);}
  if(!wrap){wrap=document.createElement('div');wrap.className='nv-classic-actions';first.before(wrap);wrap.append(first);for(let i=1;i<3;i++){const clone=first.cloneNode(true);clone.hidden=false;clone.className='cta is-glass';clone.removeAttribute('style');wrap.append(clone);}}
  const defs=[['나의 변화 어디서 시작할까요?','explore.html','처음 오셨다면'],['META 인사이트 독서법이란?','meta-insight.html','무엇이 다른지 궁금하다면'],['지금 참여할 수 있는 프로그램','programs-review.html','바로 참여하고 싶다면']];
  [...wrap.querySelectorAll('.cta')].forEach((a,i)=>{a.hidden=false;const label=a.querySelector('.cta-t');if(label&&a.dataset.nvDoor!==defs[i][2]){const k=document.createElement('small');k.className='cta-k';k.textContent=defs[i][2];label.textContent=defs[i][0];label.prepend(k);a.dataset.nvDoor=defs[i][2];}a.href=new URL(core+defs[i][1],origin).href;a.dataset.classicAction=String(i);});
  if(!document.getElementById('nvDoorStyle')){const st=document.createElement('style');st.id='nvDoorStyle';st.textContent='#nwHero .nv-classic-actions .cta{height:auto!important;min-height:58px;padding-top:9px;padding-bottom:9px}#nwHero .nv-classic-actions .cta-t{display:flex;flex-direction:column;align-items:center;gap:2px;line-height:1.35}#nwHero .nv-classic-actions .cta-k{font-size:12px;font-weight:500;letter-spacing:.02em;opacity:.78}';document.head.append(st);}
 }


 const headline='1만 권 독서가 · 43만 실버버튼 유튜버\n책추남 코치';
 if(window.__HTU_CMS_DATA__){const meta=window.__HTU_CMS_DATA__.settings&&window.__HTU_CMS_DATA__.settings.hero;if(meta&&meta.intro_body_html)meta.intro_body_html=meta.intro_body_html.replace('책 · 사람 · 무의식 · AI 에이전트 · 명상','책 · 사람 · 명상 · 무의식 · AI');(window.__HTU_CMS_DATA__.intro||[]).forEach(s=>s.eyebrow=headline);const columns=window.__HTU_CMS_DATA__.columns||[];if(!columns.some(c=>(c.pdf_url||'').includes('column-perspective-05'))){columns.push({title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',card_title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',subtitle:'관점 변화의 기술 · 5 / 5',image_url:'./uploads/column/2026/11/mx28omer-2gwt-navischool-perspective-05.webp',pdf_url:new URL(core+'column-perspective-05.html',origin).href});}}
 function numbers(){document.querySelectorAll('.bsg-card[data-pdf-url]').forEach(card=>{const m=(card.getAttribute('data-pdf-url')||'').match(/column-(perspective|choice|self)-(\d\d)/);if(!m)return;const n=Number(m[2]);if(n<1||n>5)return;const cover=card.querySelector('.bsg-cover')||card;if(!cover.querySelector('[data-nv-column-order]')){const badge=document.createElement('span');badge.className='nv-column-order';badge.dataset.nvColumnOrder=n+'/5';badge.textContent=n+' / 5';cover.style.position='relative';cover.append(badge);}});}

 let scheduled=false;
 function founder(){
  const hero=document.getElementById('nwHero');if(!hero||document.getElementById('nvFounder'))return;
  const s=document.createElement('section');s.id='nvFounder';s.setAttribute('aria-label','책추남 조우석 코치 소개');
  s.innerHTML='<style>#nvFounder{background:#fafbf6;color:#171717;padding:clamp(64px,9vw,120px) 20px;font-family:Pretendard,"Noto Sans KR",sans-serif}#nvFounder .fw{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(32px,6vw,80px);align-items:center}#nvFounder figure{margin:0}#nvFounder img{width:100%;height:auto;aspect-ratio:559/837;object-fit:cover;border-radius:4px;display:block}#nvFounder .fk{margin:0 0 14px;color:#9a7b3f;font-size:14px;font-weight:600;letter-spacing:.08em}#nvFounder h2{margin:0 0 22px;font-weight:700;font-size:clamp(26px,3.2vw,40px);line-height:1.4;letter-spacing:-.02em;word-break:keep-all}#nvFounder .fb p{margin:0 0 14px;font-size:clamp(16px,1.2vw,18px);line-height:1.9;color:#3d3d3a;word-break:keep-all}#nvFounder ul{list-style:none;margin:28px 0;padding:22px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid #e6e3d9;border-bottom:1px solid #e6e3d9}#nvFounder li+li{border-left:1px solid #e6e3d9;padding-left:22px}#nvFounder li strong{display:block;font-size:clamp(26px,2.6vw,34px);font-weight:700;letter-spacing:-.02em;color:#171717}#nvFounder li span{font-size:14px;color:#6e6e6e;word-break:keep-all}#nvFounder .fa{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:12px 26px;background:#d9c49b;color:#242016;border-radius:3px;font-weight:600;text-decoration:none}#nvFounder .fa:hover{filter:brightness(1.05)}#nvFounder .fa:focus-visible{outline:3px solid #171717;outline-offset:3px}@media(max-width:760px){#nvFounder .fw{grid-template-columns:1fr}#nvFounder figure{max-width:320px}}</style>'
  +'<div class="fw"><figure><img src="'+new URL('./assets/navi-programs/assets/coach-signing.jpg',origin).href+'" alt="책에 서명하는 책추남 조우석 코치" width="559" height="837" loading="lazy"></figure>'
  +'<div class="fb"><p class="fk">책추남 조우석 코치</p><h2>저에게도 길이 보이지 않던 때가 있었습니다.</h2>'
  +'<p>목표를 하나씩 이룰수록 마음은 오히려 더 비어 갔습니다. 1만 권의 책을 읽고 수백 개의 강연을 들었지만, 삶은 제자리였습니다.</p>'
  +'<p>애쓰기를 멈췄을 때 비로소 답이 보였습니다. 나비스쿨은 그 경험에서 시작한 배움의 자리입니다.</p>'
  +'<ul><li><strong>1만 권</strong><span>읽은 책</span></li><li><strong>43만</strong><span>책추남TV 구독자 · 실버버튼</span></li></ul>'
  +'<a class="fa" href="'+new URL('./greeting.html',origin).href+'">책추남 이야기 전체 읽기 <span aria-hidden="true">→</span></a></div></div>';
  hero.after(s);
 }
 // v12-4: 홈에 참여자의 말(프로그램 랜딩에 이미 실린 익명 발췌 그대로). 제목·안내 문구는 초안.
 // shortcut: 인용 3건을 여기 직접 적음 — 랜딩의 후기를 바꾸면 여기도 같이 고칠 것.
 function voices(){
  if(!document.getElementById('nwHero')||document.getElementById('nvVoices'))return;
  const at=document.getElementById('partner-logo-slider-section')||document.querySelector('.partner-logo-slider-section');if(!at)return;
  const u=f=>new URL('./'+f,origin).href;
  const q=[['관점 변화 · 무의식 인사이트 코칭','제 안에 있었던 걸, 오늘 처음 알았습니다. 이제까지 저 자신을 돌본 적이 없었다는 걸, 오늘 확실하게 깨닫고 갑니다.','인사이트 코칭 참여자','program-p-insight.html'],['선택 변화 · 책추남 북살롱','저렇게도 생각할 수 있구나! 저렇게 표현할 수 있구나!','북살롱 참여자','program-p-booksalon.html'],['나다움 변화 · 라이프 체인저 코칭','언제부터인가 회의를 하는데 제 말을 전과 다른 말투로 자신감 있게 말하고 있더라고요.','라이프 체인저 코칭 참여자','program-p-lifechanger.html']];
  const s=document.createElement('section');s.id='nvVoices';s.setAttribute('aria-label','참여자의 말');
  s.innerHTML='<style>#nvVoices{background:#fff;color:#171717;padding:clamp(56px,8vw,104px) 20px;font-family:Pretendard,"Noto Sans KR",sans-serif;word-break:keep-all}#nvVoices .vw{max-width:1040px;margin:0 auto}#nvVoices .vk{margin:0 0 14px;color:#8a6d33;font-size:14px;font-weight:600;letter-spacing:.08em}#nvVoices h2{margin:0 0 36px;font-weight:700;font-size:clamp(24px,3vw,36px);line-height:1.4;letter-spacing:-.02em}#nvVoices ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0;border-top:1px solid #e6e3d9}#nvVoices li{padding:28px 28px 28px 0;border-bottom:1px solid #e6e3d9;display:flex;flex-direction:column;gap:16px}#nvVoices li small{font-size:13px;font-weight:600;color:#6e6e6e}#nvVoices blockquote{margin:0;flex:1;font-size:clamp(17px,1.3vw,19px);line-height:1.8;color:#171717}#nvVoices cite{font-style:normal;font-size:14px;color:#6e6e6e}#nvVoices a{color:#171717;font-weight:600;text-underline-offset:5px}#nvVoices a:focus-visible{outline:3px solid #171717;outline-offset:3px}#nvVoices .vn{margin:24px 0 0;font-size:14px;line-height:1.8;color:#6e6e6e}</style>'
  +'<div class="vw"><p class="vk">참여자의 말</p><h2>먼저 걸어 본 분들이 남긴 기록입니다.</h2><ul>'
  +q.map(v=>'<li><small>'+v[0]+'</small><blockquote>'+v[1]+'</blockquote><cite>— '+v[2]+' · 참여 기록 · 익명</cite><a href="'+u(v[3])+'">이 과정 살펴보기 <span aria-hidden="true">→</span></a></li>').join('')
  +'</ul><p class="vn">참여 기록에서 발췌했습니다. 개인의 경험이며 동일한 결과를 보장하지 않습니다. <a href="'+u('reviews.html')+'">후기 모두 보기 <span aria-hidden="true">→</span></a></p></div>';
  at.before(s);
 }
 function luxe(){
  if(!document.getElementById('nwHero'))return;
  if(!document.getElementById('nvLuxe')){
   const st=document.createElement('style');st.id='nvLuxe';st.textContent='.nv-lx-h{font-weight:700!important;letter-spacing:-.025em!important}.nv-lx-c{border-radius:4px!important}.nv-lx-s{box-shadow:none!important;border:1px solid rgba(0,0,0,.09)!important}.nv-lx-b{border-radius:3px!important}';document.head.appendChild(st);
  }
  ['partner-logo-slider-section','youtubeVideoSection','bookshelf-gallery','newsSlideSection','htuNoticeMain','youtubePopupGallerySection'].forEach(id=>{
   const s=document.getElementById(id)||document.querySelector('.'+id);if(!s)return;
   const h=s.querySelector('h2');if(h)h.classList.add('nv-lx-h');
   s.querySelectorAll('div,li,article,a,button,span,img:not([data-nv-lx])').forEach(e=>{
    if(e.dataset.nvLx)return;e.dataset.nvLx='1';
    const c=getComputedStyle(e),r=c.borderRadius;
    if(r.includes('%')||parseFloat(r)<=6)return;
    if(e.offsetWidth&&e.offsetWidth===e.offsetHeight)return; // 동그란 재생·화살표 버튼은 그대로
    e.classList.add(/^(A|BUTTON|SPAN)$/.test(e.tagName)?'nv-lx-b':'nv-lx-c');
    if(c.boxShadow!=='none'&&e.offsetHeight>120)e.classList.add('nv-lx-s');
   });
  });
 }
 function scan(){scheduled=false;buttons();founder();voices();luxe();numbers();
  if(document.getElementById("nwHero")&&!document.querySelector(".nv-kakao-contact"))document.body.insertAdjacentHTML("beforeend","<a class=\"nv-kakao-contact\" href=\"https://pf.kakao.com/_KnXwj\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"바로 문의하기 · 나비스쿨 카카오톡 공식 채널, 새 창\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#fee500\" d=\"M12 3C6.48 3 2 6.36 2 10.5c0 2.66 1.85 5 4.64 6.32L5.5 21l4.76-3.12c.57.08 1.15.12 1.74.12 5.52 0 10-3.36 10-7.5S17.52 3 12 3Z\"/></svg><span>바로 문의하기<small>카카오톡</small></span></a>");
  document.querySelectorAll('a[href]').forEach(a=>{let value=a.getAttribute('href');if(value==='#'&&['오픈 채팅방','뉴스레터','나비스쿨 굿즈샵'].includes(a.textContent.trim())){a.removeAttribute('href');a.hidden=true;a.style.setProperty('display','none','important');a.setAttribute('aria-hidden','true');return;}const next=route(value);if(next!==value)a.setAttribute('href',next);
   if(a.textContent.trim()==='나비출판'&&value==='#')a.href='https://www.aladin.co.kr/search/wsearchresult.aspx?BranchType=1&PublisherSearch=%EB%82%98%EB%B9%84%EC%8A%A4%EC%BF%A8%40407384';
  });
  const intro=document.querySelector('[data-cms="intro-body"]');if(intro&&!intro.querySelector('[data-meta-route]')){const walker=document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const term='META 인사이트 독서법',at=node.nodeValue.indexOf(term);if(at<0)continue;const fragment=document.createDocumentFragment();fragment.append(node.nodeValue.slice(0,at));const a=document.createElement('a');a.href=new URL(core+'meta-insight.html',origin).href;a.dataset.metaRoute='';a.textContent=term;a.style.color='inherit';a.style.textDecoration='none';a.addEventListener('mouseenter',()=>a.style.textDecoration='underline');a.addEventListener('mouseleave',()=>a.style.textDecoration='none');fragment.append(a,node.nodeValue.slice(at+term.length));node.replaceWith(fragment);break;}}
 }
 function ready(){scan();new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scan)}}).observe(document.body,{subtree:true,childList:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
