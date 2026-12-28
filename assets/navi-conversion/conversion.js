/* No personal data, network submission, tracking, or automatic clipboard writes. */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('from') === 'lifechanger') {
    const landing = document.getElementById('navi-insight-landing');
    if (landing) {
      landing.querySelectorAll('[data-standalone-conditions]').forEach(condition => { condition.hidden = true; });
      const readingCondition = landing.querySelector('#nv-reading-guide a[href="#nv-participation-conditions"]');
      const packageApply = landing.querySelector('#nv-package-apply');
      if (readingCondition && packageApply) {
        readingCondition.href = '#nv-package-apply';
        readingCondition.textContent = '전체 구성';
      }
      const qualification = landing.querySelector('.hero-qualification');
      if (qualification) {
        qualification.replaceChildren();
        const price = document.createElement('strong');
        const amount = landing.querySelector('[data-package-apply] [data-offer-field="lifechanger.priceText"]');
        price.textContent = '라이프 체인저 7회 + 무의식 인사이트 1회 · ' + (amount ? amount.textContent : '참가비 안내 예정');
        const note = document.createElement('span');
        note.textContent = '이 코칭은 전체 구성에 포함됩니다. 단독 참가비를 추가 결제하는 안내가 아닙니다.';
        qualification.append(price, note);
      }
    }
  }
  const root = document.querySelector('[data-book-chooser]');
  if (!root) return;
  const selected = root.querySelector('[data-selected-topic]');
  const message = root.querySelector('[data-context-message]');
  const result = root.querySelector('[data-choice-result]');
  const status = root.querySelector('[data-copy-status]');
  const progress = root.querySelector('[data-choice-progress]');
  root.querySelectorAll('[data-book-topic]').forEach(button => {
    button.addEventListener('click', () => {
      root.querySelectorAll('[data-book-topic]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      const name = button.dataset.bookTopic;
      selected.textContent = name;
      message.textContent = `책추남 북살롱 — ${name} 분야에 관심이 있습니다. 다음 시즌의 과정명·참가비·일정·지원 방법을 알려주세요.`;
      result.hidden = false;
      status.textContent = '';
      if (progress) progress.textContent = `${name} 주제를 골랐습니다. 아래 문의 문장을 확인해 주세요.`;
    });
  });
  root.querySelector('[data-copy-context]').addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(message.textContent);
      status.textContent = '문의 문장을 복사했습니다. 공식 채널을 열어 붙여넣어 주세요.';
    } catch {
      status.textContent = '자동 복사를 사용할 수 없습니다. 위 문의 문장을 선택해 직접 복사해 주세요.';
    }
  });
})();

/* V6: one shared course picker; no storage, tracking or submission. */
(() => {
 const form=document.getElementById('nv-fit-form');if(!form)return;
 const result=document.getElementById('nv-fit-result'),error=document.getElementById('nv-fit-error');
 const cafe='https://cafe.naver.com/booktuber/';
 const courses={
  basic:{name:'BASIC 북살롱',why:'다양한 주제의 책을 읽고 질문과 토론으로 생각을 넓히는 과정입니다.',source:cafe+'5872'},
  money:{name:'머니 북살롱',why:'돈에 대한 생각과 태도, 돈의 철학과 금융 지혜를 책과 대화로 살펴보는 과정입니다. 수익을 보장하지 않습니다.',source:cafe+'6552'},
  templeton:{name:'템플턴 투자 마인드 북살롱',why:'투자 대가의 지혜를 배우고 나의 투자 철학·원칙·시나리오를 구체화하는 과정입니다. 종목 추천이나 수익 보장이 아닙니다.',source:cafe+'6553'},
  special:{name:'스페셜 북살롱',why:'라이프 패러다임·그림자 통합·끌어당김의 법칙 같은 주제를 워크숍과 함께 다루는 과정입니다. 지금 열리는 주제는 신청 전에 확인해 주세요.',source:'https://cafe.naver.com/f-e/cafes/29287544/menus/145'},
  youth:{name:'피닉스 미래 인재 독서 학교',why:'청소년 독서와 미래 교육을 위한 과정입니다. 대상 연령·구성·일정은 문의해 주세요.',source:cafe+'3084'}};
 const el=(tag,text,parent,cls)=>{const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;};
 const out=(text,href,parent,cls)=>{const a=el('a',text,parent,cls);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;};
 const kakao='https://pf.kakao.com/_KnXwj';
 form.addEventListener('change',()=>{error.hidden=true;result.hidden=true;});
 form.addEventListener('submit',event=>{
  event.preventDefault();const key=new FormData(form).get('booksalon-course');
  if(!key){error.hidden=false;error.textContent='하나를 골라주세요.';form.querySelector('input').focus();return;}
  result.replaceChildren();
  const box=el('div','',result,'nv-fit-match'),course=courses[key];
  if(!course){
   el('h3','다섯 과정 비교',box);
   for(const [id,c] of Object.entries(courses)){el('h4',c.name,box);el('p',c.why,box);const pick=el('button',c.name+' 선택',box,'nv-action secondary');pick.type='button';pick.addEventListener('click',()=>{form.querySelector(`[value="${id}"]`).checked=true;form.requestSubmit();});}
   out('카카오톡으로 물어보기',kakao,box,'nv-action');
  }else{
   el('h3',course.name,box);el('p',course.why,box);
   el('p','기수·선정 도서·일정·참가비는 모집 안내에서 확인해 주세요.',box);
   out('공식 소개 글 보기(카페) ↗',course.source,el('p','',box));
   if(key==='youth'){out('카카오톡으로 청소년 과정 문의하기',kakao,box,'nv-action');}
   else{
    const url=new URL('https://docs.google.com/forms/d/e/1FAIpQLSfY_DB4Ga1uCTeJL9i-xE_1hcbrkoXof2mSt7CKkpGdvgx7Hg/viewform');url.searchParams.set('usp','pp_url');url.searchParams.set('entry.833305560',course.name+' (   )기');
    out(course.name+' 신청서 쓰기 ↗',url.href,box,'nv-action').dataset.fitApplication=key;
    el('p','구글 신청서가 새 창에서 열리고 과정 이름이 미리 적혀 있습니다. 기수만 채워 주세요. 작성만으로 참가가 확정되지는 않습니다.',box,'nv-note');
    out('카카오톡으로 먼저 물어보기',kakao,el('p','',box));
   }
  }
  result.hidden=false;result.focus({preventScroll:true});result.scrollIntoView({behavior:'smooth',block:'start'});
 });
})();
