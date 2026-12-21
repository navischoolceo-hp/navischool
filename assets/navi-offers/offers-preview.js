<<<<<<< Updated upstream
/* No draft is loaded by normal visitors. Only the local framed editor can send data. */
(() => {
 'use strict';
 if(window.parent===window||!(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))||new URLSearchParams(location.search).get('navi_offers_editor')!=='1')return;
 function apply(raw,focusField){
  const data=NaviOffers.validate(raw),map=NaviOffers.fields(data);
  document.querySelectorAll('[data-offer-field]').forEach(el=>{const value=map[el.dataset.offerField];if(value!==undefined)el.textContent=value;});
  if(new URLSearchParams(location.search).get('from')==='lifechanger'){
   const qualification=document.querySelector('#navi-insight-landing .hero-qualification strong');
   if(qualification)qualification.textContent=data.programs[2].duration+' · '+NaviOffers.price(data.programs[2].priceKRW);
  }
  if(Object.hasOwn(map,focusField)){
   const el=Array.from(document.querySelectorAll('[data-offer-field]')).find(el=>el.dataset.offerField===focusField&&el.getClientRects().length);
   if(el){const target=el.closest('[data-offer]')||el;window.scrollTo({top:Math.max(0,scrollY+target.getBoundingClientRect().top-100),behavior:'auto'});}
  }
 }
 window.addEventListener('message',e=>{if(e.source!==window.parent||!['null',location.origin].includes(e.origin)||e.data?.type!=='navi-offers-preview')return;try{apply(e.data.data,e.data.focusField);}catch{/* Keep last valid rendering. */}});
 function ready(){parent.postMessage({type:'navi-offers-ready'},location.protocol==='file:'?'*':location.origin);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
=======
<<<<<<< HEAD
/* No draft is loaded by normal visitors. Only the local framed editor can send data. */
(() => {
 'use strict';
 if(window.parent===window||!(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))||new URLSearchParams(location.search).get('navi_offers_editor')!=='1')return;
 function apply(raw,focusField){
  const data=NaviOffers.validate(raw),map=NaviOffers.fields(data);
  document.querySelectorAll('[data-offer-field]').forEach(el=>{const value=map[el.dataset.offerField];if(value!==undefined)el.textContent=value;});
  if(new URLSearchParams(location.search).get('from')==='lifechanger'){
   const qualification=document.querySelector('#navi-insight-landing .hero-qualification strong');
   if(qualification)qualification.textContent=data.programs[2].duration+' · '+NaviOffers.price(data.programs[2].priceKRW);
  }
  if(Object.hasOwn(map,focusField)){
   const el=Array.from(document.querySelectorAll('[data-offer-field]')).find(el=>el.dataset.offerField===focusField&&el.getClientRects().length);
   if(el){const target=el.closest('[data-offer]')||el;window.scrollTo({top:Math.max(0,scrollY+target.getBoundingClientRect().top-100),behavior:'auto'});}
  }
 }
 window.addEventListener('message',e=>{if(e.source!==window.parent||!['null',location.origin].includes(e.origin)||e.data?.type!=='navi-offers-preview')return;try{apply(e.data.data,e.data.focusField);}catch{/* Keep last valid rendering. */}});
 function ready(){parent.postMessage({type:'navi-offers-ready'},location.protocol==='file:'?'*':location.origin);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
=======
/* No draft is loaded by normal visitors. Only the local framed editor can send data. */
(() => {
 'use strict';
 if(window.parent===window||!(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))||new URLSearchParams(location.search).get('navi_offers_editor')!=='1')return;
 function apply(raw,focusField){
  const data=NaviOffers.validate(raw),map=NaviOffers.fields(data);
  document.querySelectorAll('[data-offer-field]').forEach(el=>{const value=map[el.dataset.offerField];if(value!==undefined)el.textContent=value;});
  if(new URLSearchParams(location.search).get('from')==='lifechanger'){
   const qualification=document.querySelector('#navi-insight-landing .hero-qualification strong');
   if(qualification)qualification.textContent=data.programs[2].duration+' · '+NaviOffers.price(data.programs[2].priceKRW);
  }
  if(Object.hasOwn(map,focusField)){
   const el=Array.from(document.querySelectorAll('[data-offer-field]')).find(el=>el.dataset.offerField===focusField&&el.getClientRects().length);
   if(el){const target=el.closest('[data-offer]')||el;window.scrollTo({top:Math.max(0,scrollY+target.getBoundingClientRect().top-100),behavior:'auto'});}
  }
 }
 window.addEventListener('message',e=>{if(e.source!==window.parent||!['null',location.origin].includes(e.origin)||e.data?.type!=='navi-offers-preview')return;try{apply(e.data.data,e.data.focusField);}catch{/* Keep last valid rendering. */}});
 function ready(){parent.postMessage({type:'navi-offers-ready'},location.protocol==='file:'?'*':location.origin);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
>>>>>>> 3c095eed537dfa5832b9e3e46b5301ec49908673
>>>>>>> Stashed changes
