<<<<<<< Updated upstream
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

/* V4.4: local interest questionnaire; no storage, tracking, diagnosis or submission. */
(() => {
 const form=document.getElementById('nv-fit-form');if(!form)return;
 const result=document.getElementById('nv-fit-result'),error=document.getElementById('nv-fit-error');
 const groups={mind:{name:'마음 공부',course:'마음 공부 BASIC 북살롱을 먼저 살펴보세요.',why:'마음과 자기 이해에 관한 책을 읽고, 지금의 고민을 자신의 언어로 나누는 방향입니다.'},money:{name:'돈 공부',course:'머니·글로벌 머니·템플턴 투자 마인드 북살롱의 모집 안내를 비교해 보세요.',why:'돈을 바라보는 관점과 판단 기준을 책과 대화로 살펴보는 방향입니다.'},people:{name:'사람 공부',course:'사람 공부 분야에서 현재 열리는 과정과 주제를 문의해 보세요.',why:'서로 다른 시선을 이해하고, 관계와 대화에 배움을 적용하는 방향입니다.'}};
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(form),scores={mind:0,money:0,people:0};
  for(let i=0;i<3;i++){const value=data.get(`booksalon-fit-${i}`);if(!Object.hasOwn(scores,value)){error.hidden=false;error.textContent='세 질문에서 하나씩 골라주세요.';form.querySelector(`[name="booksalon-fit-${i}"]`).focus();return;}scores[value]++;}
  error.hidden=true;result.replaceChildren();const heading=document.createElement('h3');heading.textContent='먼저 살펴볼 분야';result.append(heading);
  const max=Math.max(...Object.values(scores)),matches=Object.keys(scores).filter(k=>scores[k]===max);
  if(matches.length>1){const p=document.createElement('p');p.textContent='관심이 여러 분야에 걸쳐 있네요. 아래 분야 중 지금 더 마음이 가는 곳부터 살펴보세요.';result.append(p);}
  for(const key of matches){const item=groups[key],section=document.createElement('div');section.className='nv-fit-match';
   const title=document.createElement('h4');title.textContent=item.name;
   const course=document.createElement('p');course.textContent=item.course;
   const why=document.createElement('p');why.textContent=item.why;
   const link=document.createElement('a');link.className='nv-action';link.textContent=item.name+' 관심 분야로 신청서 열기';link.target='_blank';link.rel='noopener noreferrer';
   const url=new URL('https://docs.google.com/forms/d/e/1FAIpQLSfY_DB4Ga1uCTeJL9i-xE_1hcbrkoXof2mSt7CKkpGdvgx7Hg/viewform');url.searchParams.set('usp','pp_url');url.searchParams.set('entry.833305560',item.name+' / 희망 과정·기수: ');link.href=url.href;link.dataset.fitApplication=key;
   const inquiry=document.createElement('a');inquiry.href='#apply';inquiry.textContent='과정·일정부터 문의하기';inquiry.addEventListener('click',()=>{const button=document.querySelector(`[data-book-topic="${item.name}"]`);if(button)button.click();});
   section.append(title,course,why,link,inquiry);result.append(section);}
  const note=document.createElement('p');note.className='nv-note';note.textContent='답변에서 많이 고른 분야를 우선 안내합니다. 실제 개설 과정·기수·일정·참가비는 모집 안내에서 확인하고, 신청서의 희망 과정·기수를 완성해 주세요.';result.append(note);result.hidden=false;result.focus();
 });
 form.addEventListener('reset',()=>{result.hidden=true;result.replaceChildren();error.hidden=true;});
})();
=======
<<<<<<< HEAD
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

/* V4.4: local interest questionnaire; no storage, tracking, diagnosis or submission. */
(() => {
 const form=document.getElementById('nv-fit-form');if(!form)return;
 const result=document.getElementById('nv-fit-result'),error=document.getElementById('nv-fit-error');
 const groups={mind:{name:'마음 공부',course:'마음 공부 BASIC 북살롱을 먼저 살펴보세요.',why:'마음과 자기 이해에 관한 책을 읽고, 지금의 고민을 자신의 언어로 나누는 방향입니다.'},money:{name:'돈 공부',course:'머니·글로벌 머니·템플턴 투자 마인드 북살롱의 모집 안내를 비교해 보세요.',why:'돈을 바라보는 관점과 판단 기준을 책과 대화로 살펴보는 방향입니다.'},people:{name:'사람 공부',course:'사람 공부 분야에서 현재 열리는 과정과 주제를 문의해 보세요.',why:'서로 다른 시선을 이해하고, 관계와 대화에 배움을 적용하는 방향입니다.'}};
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(form),scores={mind:0,money:0,people:0};
  for(let i=0;i<3;i++){const value=data.get(`booksalon-fit-${i}`);if(!Object.hasOwn(scores,value)){error.hidden=false;error.textContent='세 질문에서 하나씩 골라주세요.';form.querySelector(`[name="booksalon-fit-${i}"]`).focus();return;}scores[value]++;}
  error.hidden=true;result.replaceChildren();const heading=document.createElement('h3');heading.textContent='먼저 살펴볼 분야';result.append(heading);
  const max=Math.max(...Object.values(scores)),matches=Object.keys(scores).filter(k=>scores[k]===max);
  if(matches.length>1){const p=document.createElement('p');p.textContent='관심이 여러 분야에 걸쳐 있네요. 아래 분야 중 지금 더 마음이 가는 곳부터 살펴보세요.';result.append(p);}
  for(const key of matches){const item=groups[key],section=document.createElement('div');section.className='nv-fit-match';
   const title=document.createElement('h4');title.textContent=item.name;
   const course=document.createElement('p');course.textContent=item.course;
   const why=document.createElement('p');why.textContent=item.why;
   const link=document.createElement('a');link.className='nv-action';link.textContent=item.name+' 관심 분야로 신청서 열기';link.target='_blank';link.rel='noopener noreferrer';
   const url=new URL('https://docs.google.com/forms/d/e/1FAIpQLSfY_DB4Ga1uCTeJL9i-xE_1hcbrkoXof2mSt7CKkpGdvgx7Hg/viewform');url.searchParams.set('usp','pp_url');url.searchParams.set('entry.833305560',item.name+' / 희망 과정·기수: ');link.href=url.href;link.dataset.fitApplication=key;
   const inquiry=document.createElement('a');inquiry.href='#apply';inquiry.textContent='과정·일정부터 문의하기';inquiry.addEventListener('click',()=>{const button=document.querySelector(`[data-book-topic="${item.name}"]`);if(button)button.click();});
   section.append(title,course,why,link,inquiry);result.append(section);}
  const note=document.createElement('p');note.className='nv-note';note.textContent='답변에서 많이 고른 분야를 우선 안내합니다. 실제 개설 과정·기수·일정·참가비는 모집 안내에서 확인하고, 신청서의 희망 과정·기수를 완성해 주세요.';result.append(note);result.hidden=false;result.focus();
 });
 form.addEventListener('reset',()=>{result.hidden=true;result.replaceChildren();error.hidden=true;});
})();
=======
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

/* V4.4: local interest questionnaire; no storage, tracking, diagnosis or submission. */
(() => {
 const form=document.getElementById('nv-fit-form');if(!form)return;
 const result=document.getElementById('nv-fit-result'),error=document.getElementById('nv-fit-error');
 const groups={mind:{name:'마음 공부',course:'마음 공부 BASIC 북살롱을 먼저 살펴보세요.',why:'마음과 자기 이해에 관한 책을 읽고, 지금의 고민을 자신의 언어로 나누는 방향입니다.'},money:{name:'돈 공부',course:'머니·글로벌 머니·템플턴 투자 마인드 북살롱의 모집 안내를 비교해 보세요.',why:'돈을 바라보는 관점과 판단 기준을 책과 대화로 살펴보는 방향입니다.'},people:{name:'사람 공부',course:'사람 공부 분야에서 현재 열리는 과정과 주제를 문의해 보세요.',why:'서로 다른 시선을 이해하고, 관계와 대화에 배움을 적용하는 방향입니다.'}};
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(form),scores={mind:0,money:0,people:0};
  for(let i=0;i<3;i++){const value=data.get(`booksalon-fit-${i}`);if(!Object.hasOwn(scores,value)){error.hidden=false;error.textContent='세 질문에서 하나씩 골라주세요.';form.querySelector(`[name="booksalon-fit-${i}"]`).focus();return;}scores[value]++;}
  error.hidden=true;result.replaceChildren();const heading=document.createElement('h3');heading.textContent='먼저 살펴볼 분야';result.append(heading);
  const max=Math.max(...Object.values(scores)),matches=Object.keys(scores).filter(k=>scores[k]===max);
  if(matches.length>1){const p=document.createElement('p');p.textContent='관심이 여러 분야에 걸쳐 있네요. 아래 분야 중 지금 더 마음이 가는 곳부터 살펴보세요.';result.append(p);}
  for(const key of matches){const item=groups[key],section=document.createElement('div');section.className='nv-fit-match';
   const title=document.createElement('h4');title.textContent=item.name;
   const course=document.createElement('p');course.textContent=item.course;
   const why=document.createElement('p');why.textContent=item.why;
   const link=document.createElement('a');link.className='nv-action';link.textContent=item.name+' 관심 분야로 신청서 열기';link.target='_blank';link.rel='noopener noreferrer';
   const url=new URL('https://docs.google.com/forms/d/e/1FAIpQLSfY_DB4Ga1uCTeJL9i-xE_1hcbrkoXof2mSt7CKkpGdvgx7Hg/viewform');url.searchParams.set('usp','pp_url');url.searchParams.set('entry.833305560',item.name+' / 희망 과정·기수: ');link.href=url.href;link.dataset.fitApplication=key;
   const inquiry=document.createElement('a');inquiry.href='#apply';inquiry.textContent='과정·일정부터 문의하기';inquiry.addEventListener('click',()=>{const button=document.querySelector(`[data-book-topic="${item.name}"]`);if(button)button.click();});
   section.append(title,course,why,link,inquiry);result.append(section);}
  const note=document.createElement('p');note.className='nv-note';note.textContent='답변에서 많이 고른 분야를 우선 안내합니다. 실제 개설 과정·기수·일정·참가비는 모집 안내에서 확인하고, 신청서의 희망 과정·기수를 완성해 주세요.';result.append(note);result.hidden=false;result.focus();
 });
 form.addEventListener('reset',()=>{result.hidden=true;result.replaceChildren();error.hidden=true;});
})();
>>>>>>> 3c095eed537dfa5832b9e3e46b5301ec49908673
>>>>>>> Stashed changes
