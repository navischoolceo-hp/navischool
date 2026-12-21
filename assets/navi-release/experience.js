<<<<<<< Updated upstream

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
  const defs=[['나의 변화 어디서 시작할까요?','explore.html'],['META 인사이트 독서법이란?','meta-insight.html'],['프로그램 지원 바로 가기','programs-review.html']];
  [...wrap.querySelectorAll('.cta')].forEach((a,i)=>{a.hidden=false;const label=a.querySelector('.cta-t');if(label&&label.textContent!==defs[i][0])label.textContent=defs[i][0];a.href=new URL(core+defs[i][1],origin).href;a.dataset.classicAction=String(i);});
 }


 const headline='1만 권 독서가 · 43만 실버버튼 유튜버\n책추남 코치';
 if(window.__HTU_CMS_DATA__){const meta=window.__HTU_CMS_DATA__.settings&&window.__HTU_CMS_DATA__.settings.hero;if(meta&&meta.intro_body_html)meta.intro_body_html=meta.intro_body_html.replace('책 · 사람 · 무의식 · AI 에이전트 · 명상','책 · 사람 · 명상 · 무의식 · AI');(window.__HTU_CMS_DATA__.intro||[]).forEach(s=>s.eyebrow=headline);const columns=window.__HTU_CMS_DATA__.columns||[];if(!columns.some(c=>(c.pdf_url||'').includes('column-perspective-05'))){columns.push({title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',card_title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',subtitle:'관점 변화의 기술 · 5 / 5',image_url:'./uploads/column/2026/11/mx28omer-2gwt-navischool-perspective-05.webp',pdf_url:new URL(core+'column-perspective-05.html',origin).href});}}
 function numbers(){document.querySelectorAll('.bsg-card[data-pdf-url]').forEach(card=>{const m=(card.getAttribute('data-pdf-url')||'').match(/column-(perspective|choice|self)-(\d\d)/);if(!m)return;const n=Number(m[2]);if(n<1||n>5)return;const cover=card.querySelector('.bsg-cover')||card;if(!cover.querySelector('[data-nv-column-order]')){const badge=document.createElement('span');badge.className='nv-column-order';badge.dataset.nvColumnOrder=n+'/5';badge.textContent=n+' / 5';cover.style.position='relative';cover.append(badge);}});}

 let scheduled=false;
 function scan(){scheduled=false;buttons();numbers();
  if(document.getElementById("nwHero")&&!document.querySelector(".nv-kakao-contact"))document.body.insertAdjacentHTML("beforeend","<a class=\"nv-kakao-contact\" href=\"https://pf.kakao.com/_KnXwj\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"바로 문의하기 · 나비스쿨 카카오톡 공식 채널, 새 창\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#fee500\" d=\"M12 3C6.48 3 2 6.36 2 10.5c0 2.66 1.85 5 4.64 6.32L5.5 21l4.76-3.12c.57.08 1.15.12 1.74.12 5.52 0 10-3.36 10-7.5S17.52 3 12 3Z\"/></svg><span>바로 문의하기<small>카카오톡</small></span></a>");
  document.querySelectorAll('a[href]').forEach(a=>{let value=a.getAttribute('href');if(value==='#'&&['오픈 채팅방','뉴스레터','나비스쿨 굿즈샵'].includes(a.textContent.trim())){a.removeAttribute('href');a.hidden=true;a.style.setProperty('display','none','important');a.setAttribute('aria-hidden','true');return;}const next=route(value);if(next!==value)a.setAttribute('href',next);
   if(a.textContent.trim()==='나비출판'&&value==='#')a.href='https://www.aladin.co.kr/search/wsearchresult.aspx?BranchType=1&PublisherSearch=%EB%82%98%EB%B9%84%EC%8A%A4%EC%BF%A8%40407384';
  });
  const intro=document.querySelector('[data-cms="intro-body"]');if(intro&&!intro.querySelector('[data-meta-route]')){const walker=document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const term='META 인사이트 독서법',at=node.nodeValue.indexOf(term);if(at<0)continue;const fragment=document.createDocumentFragment();fragment.append(node.nodeValue.slice(0,at));const a=document.createElement('a');a.href=new URL(core+'meta-insight.html',origin).href;a.dataset.metaRoute='';a.textContent=term;a.style.color='inherit';a.style.textDecoration='none';a.addEventListener('mouseenter',()=>a.style.textDecoration='underline');a.addEventListener('mouseleave',()=>a.style.textDecoration='none');fragment.append(a,node.nodeValue.slice(at+term.length));node.replaceWith(fragment);break;}}
 }
 function ready(){scan();new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scan)}}).observe(document.body,{subtree:true,childList:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
=======
<<<<<<< HEAD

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
  const defs=[['나의 변화 어디서 시작할까요?','explore.html'],['META 인사이트 독서법이란?','meta-insight.html'],['프로그램 지원 바로 가기','programs-review.html']];
  [...wrap.querySelectorAll('.cta')].forEach((a,i)=>{a.hidden=false;const label=a.querySelector('.cta-t');if(label&&label.textContent!==defs[i][0])label.textContent=defs[i][0];a.href=new URL(core+defs[i][1],origin).href;a.dataset.classicAction=String(i);});
 }


 const headline='1만 권 독서가 · 43만 실버버튼 유튜버\n책추남 코치';
 if(window.__HTU_CMS_DATA__){const meta=window.__HTU_CMS_DATA__.settings&&window.__HTU_CMS_DATA__.settings.hero;if(meta&&meta.intro_body_html)meta.intro_body_html=meta.intro_body_html.replace('책 · 사람 · 무의식 · AI 에이전트 · 명상','책 · 사람 · 명상 · 무의식 · AI');(window.__HTU_CMS_DATA__.intro||[]).forEach(s=>s.eyebrow=headline);const columns=window.__HTU_CMS_DATA__.columns||[];if(!columns.some(c=>(c.pdf_url||'').includes('column-perspective-05'))){columns.push({title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',card_title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',subtitle:'관점 변화의 기술 · 5 / 5',image_url:'./uploads/column/2026/11/mx28omer-2gwt-navischool-perspective-05.webp',pdf_url:new URL(core+'column-perspective-05.html',origin).href});}}
 function numbers(){document.querySelectorAll('.bsg-card[data-pdf-url]').forEach(card=>{const m=(card.getAttribute('data-pdf-url')||'').match(/column-(perspective|choice|self)-(\d\d)/);if(!m)return;const n=Number(m[2]);if(n<1||n>5)return;const cover=card.querySelector('.bsg-cover')||card;if(!cover.querySelector('[data-nv-column-order]')){const badge=document.createElement('span');badge.className='nv-column-order';badge.dataset.nvColumnOrder=n+'/5';badge.textContent=n+' / 5';cover.style.position='relative';cover.append(badge);}});}

 let scheduled=false;
 function scan(){scheduled=false;buttons();numbers();
  if(document.getElementById("nwHero")&&!document.querySelector(".nv-kakao-contact"))document.body.insertAdjacentHTML("beforeend","<a class=\"nv-kakao-contact\" href=\"https://pf.kakao.com/_KnXwj\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"바로 문의하기 · 나비스쿨 카카오톡 공식 채널, 새 창\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#fee500\" d=\"M12 3C6.48 3 2 6.36 2 10.5c0 2.66 1.85 5 4.64 6.32L5.5 21l4.76-3.12c.57.08 1.15.12 1.74.12 5.52 0 10-3.36 10-7.5S17.52 3 12 3Z\"/></svg><span>바로 문의하기<small>카카오톡</small></span></a>");
  document.querySelectorAll('a[href]').forEach(a=>{let value=a.getAttribute('href');if(value==='#'&&['오픈 채팅방','뉴스레터','나비스쿨 굿즈샵'].includes(a.textContent.trim())){a.removeAttribute('href');a.hidden=true;a.style.setProperty('display','none','important');a.setAttribute('aria-hidden','true');return;}const next=route(value);if(next!==value)a.setAttribute('href',next);
   if(a.textContent.trim()==='나비출판'&&value==='#')a.href='https://www.aladin.co.kr/search/wsearchresult.aspx?BranchType=1&PublisherSearch=%EB%82%98%EB%B9%84%EC%8A%A4%EC%BF%A8%40407384';
  });
  const intro=document.querySelector('[data-cms="intro-body"]');if(intro&&!intro.querySelector('[data-meta-route]')){const walker=document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const term='META 인사이트 독서법',at=node.nodeValue.indexOf(term);if(at<0)continue;const fragment=document.createDocumentFragment();fragment.append(node.nodeValue.slice(0,at));const a=document.createElement('a');a.href=new URL(core+'meta-insight.html',origin).href;a.dataset.metaRoute='';a.textContent=term;a.style.color='inherit';a.style.textDecoration='none';a.addEventListener('mouseenter',()=>a.style.textDecoration='underline');a.addEventListener('mouseleave',()=>a.style.textDecoration='none');fragment.append(a,node.nodeValue.slice(at+term.length));node.replaceWith(fragment);break;}}
 }
 function ready(){scan();new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scan)}}).observe(document.body,{subtree:true,childList:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
=======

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
  const defs=[['나의 변화 어디서 시작할까요?','explore.html'],['META 인사이트 독서법이란?','meta-insight.html'],['프로그램 지원 바로 가기','programs-review.html']];
  [...wrap.querySelectorAll('.cta')].forEach((a,i)=>{a.hidden=false;const label=a.querySelector('.cta-t');if(label&&label.textContent!==defs[i][0])label.textContent=defs[i][0];a.href=new URL(core+defs[i][1],origin).href;a.dataset.classicAction=String(i);});
 }


 const headline='1만 권 독서가 · 43만 실버버튼 유튜버\n책추남 코치';
 if(window.__HTU_CMS_DATA__){const meta=window.__HTU_CMS_DATA__.settings&&window.__HTU_CMS_DATA__.settings.hero;if(meta&&meta.intro_body_html)meta.intro_body_html=meta.intro_body_html.replace('책 · 사람 · 무의식 · AI 에이전트 · 명상','책 · 사람 · 명상 · 무의식 · AI');(window.__HTU_CMS_DATA__.intro||[]).forEach(s=>s.eyebrow=headline);const columns=window.__HTU_CMS_DATA__.columns||[];if(!columns.some(c=>(c.pdf_url||'').includes('column-perspective-05'))){columns.push({title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',card_title:'알아도 바뀌지 않던 문제를, 움직이게 하는 코칭',subtitle:'관점 변화의 기술 · 5 / 5',image_url:'./uploads/column/2026/11/mx28omer-2gwt-navischool-perspective-05.webp',pdf_url:new URL(core+'column-perspective-05.html',origin).href});}}
 function numbers(){document.querySelectorAll('.bsg-card[data-pdf-url]').forEach(card=>{const m=(card.getAttribute('data-pdf-url')||'').match(/column-(perspective|choice|self)-(\d\d)/);if(!m)return;const n=Number(m[2]);if(n<1||n>5)return;const cover=card.querySelector('.bsg-cover')||card;if(!cover.querySelector('[data-nv-column-order]')){const badge=document.createElement('span');badge.className='nv-column-order';badge.dataset.nvColumnOrder=n+'/5';badge.textContent=n+' / 5';cover.style.position='relative';cover.append(badge);}});}

 let scheduled=false;
 function scan(){scheduled=false;buttons();numbers();
  if(document.getElementById("nwHero")&&!document.querySelector(".nv-kakao-contact"))document.body.insertAdjacentHTML("beforeend","<a class=\"nv-kakao-contact\" href=\"https://pf.kakao.com/_KnXwj\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"바로 문의하기 · 나비스쿨 카카오톡 공식 채널, 새 창\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#fee500\" d=\"M12 3C6.48 3 2 6.36 2 10.5c0 2.66 1.85 5 4.64 6.32L5.5 21l4.76-3.12c.57.08 1.15.12 1.74.12 5.52 0 10-3.36 10-7.5S17.52 3 12 3Z\"/></svg><span>바로 문의하기<small>카카오톡</small></span></a>");
  document.querySelectorAll('a[href]').forEach(a=>{let value=a.getAttribute('href');if(value==='#'&&['오픈 채팅방','뉴스레터','나비스쿨 굿즈샵'].includes(a.textContent.trim())){a.removeAttribute('href');a.hidden=true;a.style.setProperty('display','none','important');a.setAttribute('aria-hidden','true');return;}const next=route(value);if(next!==value)a.setAttribute('href',next);
   if(a.textContent.trim()==='나비출판'&&value==='#')a.href='https://www.aladin.co.kr/search/wsearchresult.aspx?BranchType=1&PublisherSearch=%EB%82%98%EB%B9%84%EC%8A%A4%EC%BF%A8%40407384';
  });
  const intro=document.querySelector('[data-cms="intro-body"]');if(intro&&!intro.querySelector('[data-meta-route]')){const walker=document.createTreeWalker(intro,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const term='META 인사이트 독서법',at=node.nodeValue.indexOf(term);if(at<0)continue;const fragment=document.createDocumentFragment();fragment.append(node.nodeValue.slice(0,at));const a=document.createElement('a');a.href=new URL(core+'meta-insight.html',origin).href;a.dataset.metaRoute='';a.textContent=term;a.style.color='inherit';a.style.textDecoration='none';a.addEventListener('mouseenter',()=>a.style.textDecoration='underline');a.addEventListener('mouseleave',()=>a.style.textDecoration='none');fragment.append(a,node.nodeValue.slice(at+term.length));node.replaceWith(fragment);break;}}
 }
 function ready(){scan();new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scan)}}).observe(document.body,{subtree:true,childList:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
>>>>>>> 3c095eed537dfa5832b9e3e46b5301ec49908673
>>>>>>> Stashed changes
