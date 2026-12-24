/* v12-2: ① 어디서든 길 찾기 ② 마지막 결정 안내 ③ 자가 점검 문장. v12-4: 결정 전 질문, 무료 첫걸음, 신청 줄. 문구는 초안(코치 확인 필요). */
(() => {
  if (window.__nvJourney) return; window.__nvJourney = 1;
  const file = location.pathname.split('/').pop() || 'index.html';
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const css = document.createElement('style');
  css.textContent = '.nvj{box-sizing:border-box;font-family:Pretendard,"Noto Sans KR",sans-serif;color:#171717;background:#fafbf6;border-top:1px solid #e6e3d9;padding:40px 20px;word-break:keep-all}'
    + '.nvj *{box-sizing:border-box}.nvj-in{max-width:1040px;margin:0 auto}.nvj h2{margin:0 0 8px;font-size:clamp(21px,2.4vw,28px);font-weight:700;letter-spacing:-.02em}.nvj p{margin:0 0 18px;line-height:1.8;color:#3d3d3a}'
    + '.nvj-links{display:flex;flex-wrap:wrap;gap:10px}.nvj a{display:inline-flex;align-items:center;min-height:46px;padding:10px 18px;border:1px solid #cfcabb;border-radius:3px;color:#171717;text-decoration:none;font-weight:600;background:#fff}'
    + '.nvj a.gold{background:#d9c49b;border-color:#d9c49b}.nvj a:focus-visible{outline:3px solid #171717;outline-offset:2px}'
    + '.nvj ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}.nvj li{background:#fff;border:1px solid #e6e3d9;border-radius:4px;padding:22px;display:flex;flex-direction:column;gap:12px}.nvj li strong{font-size:18px}.nvj li p{margin:0;flex:1}'
    + '.nvj-check{margin:14px 0;padding:16px 18px;background:#fff;border:1px solid #e6e3d9;border-radius:4px;color:#171717}.nvj-check label{display:flex;gap:10px;align-items:flex-start;padding:7px 0;line-height:1.6;cursor:pointer}.nvj-check input{margin-top:5px}.nvj-check output{display:block;margin-top:8px;font-weight:600}'
    + '.nvj details{border-top:1px solid #e6e3d9}.nvj details:last-of-type{border-bottom:1px solid #e6e3d9}.nvj summary{cursor:pointer;padding:14px 0;font-weight:600;line-height:1.6}.nvj summary:focus-visible{outline:3px solid #171717;outline-offset:2px}.nvj details p{margin:0 0 16px}.nvj details a{display:inline;min-height:0;padding:0;border:0;background:none;text-decoration:underline;text-underline-offset:4px}'
    + '.nvj-dock{box-sizing:border-box;position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px max(16px,calc((100% - 1040px)/2)) calc(10px + env(safe-area-inset-bottom,0px));background:rgba(250,251,246,.97);border-top:1px solid #e6e3d9;font-family:Pretendard,"Noto Sans KR",sans-serif;color:#171717;word-break:keep-all}.nvj-dock[hidden]{display:none}.nvj-dock span{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.nvj-dock a{flex:none;display:inline-flex;align-items:center;min-height:46px;padding:10px 22px;background:#d9c49b;color:#242016;border-radius:3px;font-weight:700;text-decoration:none}.nvj-dock a:focus-visible{outline:3px solid #171717;outline-offset:2px}';
  document.head.appendChild(css);

  // ③ 자가 점검 (explore.html 의 세 이야기 순서: 관점·선택·나다움)
  const checks = [
    ['같은 문제로 다짐했다가 다시 돌아온 적이 여러 번 있다', '방법은 이미 많이 아는데 행동이 잘 따라주지 않는다', '비슷한 사람, 비슷한 상황에서 늘 같은 반응이 나온다'],
    ['눈앞의 두 갈래 길 말고는 다른 길이 떠오르지 않는다', '늘 해오던 방식 안에서만 고르고 있다는 생각이 든다', '다르게 보면 내가 미처 생각하지 못한 선택이 있을 것 같다'],
    ['예전의 방식과 모습 그대로는 더 나아가기 어렵다고 느낀다', '새롭게 본 것과 새롭게 고른 것을 내 삶으로 만들고 싶다', '지금까지의 나를 넘어 새로운 나로 다시 시작하고 싶다'],
  ];
  if (file === 'explore.html') {
    document.querySelectorAll('#nv-question-stories .nv-question-story').forEach((d, i) => {
      if (!checks[i]) return;
      const box = el('<fieldset class="nvj-check"><legend>지금 내 모습과 가까운 문장에 표시해 보세요</legend>' + checks[i].map((t) => '<label><input type="checkbox">' + t + '</label>').join('') + '<output aria-live="polite"></output></fieldset>');
      box.addEventListener('change', () => {
        const n = box.querySelectorAll('input:checked').length;
        box.querySelector('output').textContent = n === 0 ? '' : n === 1 ? '먼저 칼럼을 읽으며 내 이야기인지 살펴보세요.' : n + '개가 해당됩니다. 이 주제가 지금의 출발점일 수 있습니다. 아래에서 진행 방식을 확인해 보세요.';
      });
      d.querySelector('a').before(box);
    });
  }

  const footer = document.getElementById('footerElite') || document.querySelector('footer');
  const add = (node) => footer ? footer.before(node) : document.body.appendChild(node);

  // ② 마지막 결정 (결정 페이지 한 곳에만)
  if (file === 'programs-review.html') {
    // v12-4: 결정 직전의 질문. 답은 각 프로그램 페이지에 이미 있는 사실만 옮김. 문구는 초안.
    add(el('<section class="nvj" id="nvFaq" aria-label="결정 전에 자주 묻는 질문"><div class="nvj-in"><h2>결정하기 전에, 자주 묻는 질문</h2>' + [
      ['세 과정을 순서대로 모두 들어야 하나요?', '아닙니다. 지금의 질문에 가장 가까운 과정 하나에서 시작하면 됩니다.'],
      ['어떤 과정이 나에게 맞는지 모르겠습니다.', '매달 첫째 주 월요일 저녁 8시, 온라인으로 여는 <a href="./program-p-orientation.html">무료 오리엔테이션</a>에서 세 변화의 흐름과 과정을 고르는 법을 안내합니다. 듣기만 하셔도 됩니다. 혼자 살펴보고 싶다면 <a href="./explore.html">출발점 점검</a>부터 해 보세요.'],
      ['신청하면 바로 참여가 확정되나요?', '과정마다 다릅니다. 무의식 인사이트 코칭은 신청서 제출과 전화 인터뷰를 거쳐 진행 여부와 일정을 안내받습니다. 북살롱은 지원서 심사 후 합격하신 분이 참여합니다. 라이프 체인저 코칭은 상담 후 배정됩니다.'],
      ['다른 분들과 같은 변화를 기대해도 되나요?', '개인의 경험과 변화는 서로 다르며, 동일한 결과를 보장하지 않습니다. <a href="./reviews.html">참여 후기</a>는 참여 기록에서 발췌한 개인의 경험입니다.'],
    ].map((f) => '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>').join('') + '</div></section>'));
    add(el('<section class="nvj" id="nvDecide" aria-label="과정 결정"><div class="nvj-in"><h2>이제, 지금의 질문 하나를 고르세요.</h2><p>세 과정을 차례로 들을 필요는 없습니다. 지금 가장 가까운 문장에서 시작하면 됩니다.</p><ul>'
      + '<li><strong>왜 같은 선택이 반복될까?</strong><p>무의식 인사이트 코칭 · 1:1 · 2시간 1회</p><a class="gold" href="./program-p-insight.html">조건 확인하고 지원하기</a></li>'
      + '<li><strong>미처 생각하지 못한 선택은 없을까?</strong><p>책추남 북살롱 · 4개월 한 시즌 · 월 1회</p><a class="gold" href="./program-p-booksalon.html">조건 확인하고 문의하기</a></li>'
      + '<li><strong>새로운 나로 다시 태어나고 싶다</strong><p>라이프 체인저 코칭 · 7회 + 인사이트 1회</p><a class="gold" href="./program-p-lifechanger.html">조건 확인하고 문의하기</a></li>'
      + '</ul><p style="margin:22px 0 10px">아직 정하기 어렵다면, 무료 오리엔테이션에서 먼저 들어보세요.</p><div class="nvj-links"><a href="./program-p-orientation.html">무료 오리엔테이션 보기</a></div></div></section>'));
  }

  // v12-4: 유료 랜딩 세 곳 — 결정 전 무료 첫걸음(오리엔테이션 페이지의 사실만) + 화면 아래 신청 줄. 문구는 초안.
  if (/^program-p-(insight|booksalon|lifechanger)\.html$/.test(file)) {
    add(el('<section class="nvj" id="nvFirst" aria-label="결정 전 무료로 먼저 듣기"><div class="nvj-in"><h2>아직 결정 전이라면, 무료로 먼저 들어보세요.</h2><p>매달 첫째 주 월요일 저녁 8시, 온라인 오리엔테이션에서 관점·선택·나다움 세 변화의 흐름과 나에게 맞는 과정을 고르는 법을 안내합니다. 바로 결정하지 않아도 되고, 듣기만 하셔도 됩니다.</p><div class="nvj-links"><a href="./program-p-orientation.html">무료 오리엔테이션 일정 보기</a></div></div></section>'));
    // 신청 줄: 페이지에 이미 있는 신청 버튼을 그대로 복제(링크·문구 동일). 원래 버튼이 화면에 보이는 동안은 숨김.
    const cta = [...document.querySelectorAll('a[href]')].find((a) => /^(신청서 작성하기|신청 · 문의)$/.test(a.textContent.trim()));
    if (cta && 'IntersectionObserver' in window) {
      const dock = el('<div class="nvj-dock" role="region" aria-label="신청 바로가기" hidden><span></span></div>');
      dock.firstChild.textContent = ((document.querySelector('h1') || {}).textContent || '').trim();
      const a = cta.cloneNode(true); a.removeAttribute('class'); a.removeAttribute('style'); dock.appendChild(a);
      document.body.appendChild(dock); document.body.style.paddingBottom = '72px';
      new IntersectionObserver((es) => { dock.hidden = es[0].isIntersecting; }).observe(cta);
    }
  }

  // ① 어디서든 길 찾기
  const nav = el('<nav class="nvj" aria-label="다음 길 고르기"><div class="nvj-in"><p>어디로 가시겠어요?</p><div class="nvj-links"></div></div></nav>');
  const links = nav.querySelector('.nvj-links');
  const link = (href, text, gold) => { if (href.split('#')[0] === './' + file) return; const a = document.createElement('a'); a.href = href; a.textContent = text; if (gold) a.className = 'gold'; links.appendChild(a); };
  if (history.length > 1) { const b = el('<a href="#">← 이전 화면</a>'); b.addEventListener('click', (e) => { e.preventDefault(); history.back(); }); links.appendChild(b); }
  link('./explore.html', '나의 출발점 다시 고르기');
  link('./programs-review.html#nvDecide', '세 과정 비교하고 결정하기', true);
  link('./index.html', '홈으로');
  add(nav);
})();
