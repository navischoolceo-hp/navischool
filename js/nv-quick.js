/*! NAVISCHOOL quick site — 관리자 > 퀵 버튼 · 연락 요청 */
/* ▼ 연락 요청 접수 연결 — 관리자에서 발행하면 자동으로 채워집니다. 사이트 파일만 올릴 때는 아래 두 값을 넣으세요.
   Supabase → Project Settings → API 의 Project URL 과 anon(public) 키 (공개용 키 · 신청 함수만 쓸 수 있음) */
window.NV_LEAD_API = window.NV_LEAD_API || { url: '', key: '' };
/* ▲ ------------------------------------------------------------------------------------------------ */
(function(){var go=function(){(function (C, CSS, I) {
  if (window.__nvQuick) return; window.__nvQuick = 1;
  var d = document, F = C.form;
  /* 접수 연결(api)이 없으면 '연락 요청'을 띄우지 않음 — 적어도 보낸 줄 아는 일이 없게. 관리자에서 연결되면 자동으로 다시 보임 */
  var LEAD_OK = !!(C.api || (window.NV_LEAD_API && window.NV_LEAD_API.url && window.NV_LEAD_API.key));
  var hasKakao = C.links.some(function (x) { return x.icon === 'kakao'; });
  var st = d.createElement('style'); st.setAttribute('data-nv', 'quick'); st.textContent = CSS + (hasKakao ? '.nv-kakao-contact{display:none!important}' : ''); d.head.appendChild(st);
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ── 버튼 묶음 ──
  var root = el('div', 'st-' + C.style + ' is-' + C.size + (C.mobile ? '' : ' no-mo')); root.id = 'nvQuick';
  var panel = null, qb = null;
  if (C.links.length) {
    panel = el('div', 'nq-panel'); panel.id = 'nqPanel';
    C.links.forEach(function (x) {
      var a = el('a', 'nq-link', '<span class="nq-ic ' + x.icon + '">' + (I[x.icon] || I.link) + '</span><span>' + esc(x.label) + '</span>');
      a.href = x.url; if (x.blank) { a.target = '_blank'; a.rel = 'noopener'; }
      a.addEventListener('click', function () { setTimeout(close, 150); });
      panel.appendChild(a);
    });
    qb = el('button', 'nq-btn nq-quick', '<span class="nq-bolt">' + I.bolt + '</span><span class="nq-x">' + I.close + '</span><span>' + esc(C.quick) + '</span>');
    qb.type = 'button'; qb.setAttribute('aria-expanded', 'false'); qb.setAttribute('aria-controls', 'nqPanel'); qb.setAttribute('aria-label', C.quick + ' 메뉴');
    qb.addEventListener('click', function () { root.classList.contains('is-open') ? close() : open(); });
    root.appendChild(panel); root.appendChild(qb);
  }
  function open() { root.classList.add('is-open'); qb && qb.setAttribute('aria-expanded', 'true'); }
  function close() { root.classList.remove('is-open'); qb && qb.setAttribute('aria-expanded', 'false'); }
  d.addEventListener('click', function (e) { if (root.classList.contains('is-open') && !root.contains(e.target)) close(); });

  var ab = null;
  if (F.cats.length && LEAD_OK) {
    ab = el('button', 'nq-btn nq-apply', I.pen + '<span>' + esc(C.apply) + '</span>'); ab.type = 'button'; ab.setAttribute('aria-haspopup', 'dialog');
    ab.addEventListener('click', function () { close(); showForm(''); });
    root.appendChild(ab);
  }
  var tb = null;
  if (C.top) {
    tb = el('button', 'nq-btn nq-top is-hide', I.top + '<span>TOP</span>'); tb.type = 'button'; tb.setAttribute('aria-label', '맨 위로');
    tb.addEventListener('click', function () { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } });
    root.appendChild(tb);
  }
  if (!root.children.length) return;

  // ── 연락 요청 창 ──
  var M = null, form, err, go, last = null;
  function build() {
    M = el('div', ''); M.id = 'nqModal'; M.setAttribute('aria-hidden', 'true');
    var cats = F.cats.map(function (c, i) {
      return '<label class="nqm-cat"><input type="radio" name="program" value="' + esc(c.label) + '"' + (i === 0 ? ' required' : '') + '><span><b>' + esc(c.label) + '</b>' + (c.desc ? '<small>' + esc(c.desc) + '</small>' : '') + '</span></label>';
    }).join('');
    var kakao = C.links.filter(function (x) { return x.icon === 'kakao'; })[0];
    M.innerHTML = '<div class="nqm-dim" data-x></div>'
      + '<div class="nqm-box" role="dialog" aria-modal="true" aria-labelledby="nqmT">'
      + '<button type="button" class="nqm-x" data-x aria-label="닫기">' + I.close + '</button>'
      + '<div class="nqm-main"><p class="nqm-eyebrow">NAVI SCHOOL</p><h2 id="nqmT">' + esc(F.title) + '</h2>' + (F.desc ? '<p class="nqm-desc">' + F.desc + '</p>' : '')
      + '<form novalidate>'
      + '<fieldset><legend class="nqm-lb">신청 프로그램<em>*</em></legend><div class="nqm-cats">' + cats + '</div></fieldset>'
      + '<div class="nqm-row"><label><span class="nqm-lb">성함<em>*</em></span><input class="nqm-in" name="name" autocomplete="name" maxlength="40" placeholder="홍길동" required></label>'
      + '<label><span class="nqm-lb">연락처<em>*</em></span><input class="nqm-in" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-0000-0000" required></label></div>'
      + (F.email ? '<label><span class="nqm-lb">이메일 <small style="font-weight:500;color:#8a8a8a">(선택)</small></span><input class="nqm-in" name="email" type="email" autocomplete="email" maxlength="120" placeholder="name@example.com"></label>' : '')
      + (F.message ? '<label><span class="nqm-lb">문의 내용 <small style="font-weight:500;color:#8a8a8a">(선택)</small></span><textarea class="nqm-in" name="message" rows="3" maxlength="1000" placeholder="' + esc(F.messagePh) + '"></textarea></label>' : '')
      + '<div><label class="nqm-agree"><input type="checkbox" name="consent" required><span>' + esc(F.agree) + (F.privacy ? '<button type="button" data-priv aria-expanded="false">보기</button>' : '') + '</span></label></div>'
      + (F.privacy ? '<p class="nqm-priv" id="nqmPriv">' + F.privacy + '</p>' : '')
      + '<input class="nqm-hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true">'
      + '<p class="nqm-err" role="alert"></p>'
      + '<button type="submit" class="nqm-go">' + esc(F.submit) + '</button>'
      + '</form></div>'
      + '<div class="nqm-done" aria-live="polite"><div class="nqm-ok">' + I.check + '</div><h2>' + esc(F.doneTitle) + '</h2>' + (F.doneMsg ? '<p>' + F.doneMsg + '</p>' : '')
      + '<div class="nqm-acts">' + (kakao ? '<a class="nqm-sub kakao" href="' + esc(kakao.url) + '" target="_blank" rel="noopener">' + I.kakao + esc(kakao.label) + '로 바로 문의</a>' : '')
      + '<button type="button" class="nqm-sub" data-x>닫기</button></div></div>'
      + '</div>';
    d.body.appendChild(M);
    form = M.querySelector('form'); err = M.querySelector('.nqm-err'); go = M.querySelector('.nqm-go');
    M.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-x],[data-priv]') : null;
      if (!t) return;
      if (t.hasAttribute('data-priv')) { e.preventDefault(); var p = M.querySelector('.nqm-priv'); var on = p.classList.toggle('is-on'); t.setAttribute('aria-expanded', on ? 'true' : 'false'); return; }
      hideForm();
    });
    M.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hideForm();
      if (e.key === 'Tab') { // 창 안에서만 이동
        var f = M.querySelectorAll('button,a[href],input:not(.nqm-hp),textarea'); f = Array.prototype.filter.call(f, function (x) { return x.offsetParent !== null; });
        if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    var ph = form.phone;
    ph.addEventListener('input', function () {
      var v = ph.value.replace(/\D/g, '').slice(0, 11), o = v;
      if (v.indexOf('02') === 0) o = v.length > 9 ? v.slice(0, 2) + '-' + v.slice(2, 6) + '-' + v.slice(6) : v.length > 5 ? v.slice(0, 2) + '-' + v.slice(2, 5) + '-' + v.slice(5) : v.length > 2 ? v.slice(0, 2) + '-' + v.slice(2) : v;
      else o = v.length > 10 ? v.slice(0, 3) + '-' + v.slice(3, 7) + '-' + v.slice(7) : v.length > 6 ? v.slice(0, 3) + '-' + v.slice(3, 6) + '-' + v.slice(6) : v.length > 3 ? v.slice(0, 3) + '-' + v.slice(3) : v;
      ph.value = o;
    });
    form.addEventListener('submit', submit);
  }
  function pick(name) {
    var rs = form.querySelectorAll('input[name=program]');
    for (var i = 0; i < rs.length; i++) rs[i].checked = !!name && rs[i].value === name;
    if (!name && rs.length === 1) rs[0].checked = true;
  }
  function showForm(name) {
    if (!M) build();
    last = d.activeElement;
    M.classList.remove('is-done'); err.textContent = ''; go.disabled = false;
    pick(name);
    M.classList.add('is-on'); M.setAttribute('aria-hidden', 'false'); d.documentElement.classList.add('nq-lock');
    setTimeout(function () { var f = name ? form.name : (form.querySelector('input[name=program]:checked') ? form.name : form.querySelector('input[name=program]')); try { f && f.focus({ preventScroll: true }); } catch (e) { f && f.focus(); } }, 60);
  }
  function hideForm() {
    if (!M) return;
    M.classList.remove('is-on'); M.setAttribute('aria-hidden', 'true'); d.documentElement.classList.remove('nq-lock');
    if (location.hash.indexOf('#quick-apply') === 0) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (last && last.focus) try { last.focus({ preventScroll: true }); } catch (e) {}
  }
  function utm() {
    var o = {}, q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { var v = q.get(k); if (v) o[k] = v.slice(0, 120); });
    try { if (Object.keys(o).length) sessionStorage.setItem('nv_utm', JSON.stringify(o)); else o = JSON.parse(sessionStorage.getItem('nv_utm') || '{}'); } catch (e) {}
    return o;
  }
  utm();
  function submit(e) {
    e.preventDefault();
    var fd = form, prog = fd.querySelector('input[name=program]:checked');
    var say = function (m, f) { err.textContent = m; if (f && f.focus) f.focus(); };
    if (!prog) return say('신청할 프로그램을 골라 주세요.', fd.querySelector('input[name=program]'));
    var name = fd.name.value.trim(), phone = fd.phone.value.replace(/\D/g, '');
    if (name.length < 2) return say('성함을 입력해 주세요.', fd.name);
    if (!/^0\d{8,10}$/.test(phone)) return say('연락처를 확인해 주세요.', fd.phone);
    var email = fd.email ? fd.email.value.trim() : '';
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return say('이메일 주소를 확인해 주세요.', fd.email);
    if (!fd.consent.checked) return say('개인정보 수집 · 이용에 동의해 주세요.', fd.consent);
    var W = window.NV_LEAD_API, api = C.api || (W && W.url && W.key ? W : null);
    if (!api) return say('신청 연결이 아직 설정되지 않았습니다. 잠시 후 다시 시도해 주세요.');
    err.textContent = ''; go.disabled = true; var label = go.textContent; go.textContent = '보내는 중…';
    var body = { program: prog.value, name: name, phone: phone, email: email, message: fd.message ? fd.message.value.trim() : '', consent: true, utm: utm(), page: location.href.split('#')[0], ref: d.referrer, ua: navigator.userAgent, hp: fd.hp.value };
    fetch(String(api.url).replace(/\/+$/, '') + '/rest/v1/rpc/nv_quick_apply', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: api.key, Authorization: 'Bearer ' + api.key }, body: JSON.stringify({ p: body }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        go.disabled = false; go.textContent = label;
        if (x.ok && x.j && x.j.ok) {
          form.reset(); M.classList.add('is-done');
          try { window.dataLayer && window.dataLayer.push({ event: 'nv_quick_apply', program: body.program }); } catch (e) {}
          var b = M.querySelector('.nqm-done .nqm-sub:last-child'); b && b.focus();
        } else say((x.j && (x.j.error || x.j.message)) || '신청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.');
      })
      .catch(function () { go.disabled = false; go.textContent = label; say('인터넷 연결을 확인한 뒤 다시 시도해 주세요.'); });
  }

  // 다른 버튼에서 열기: href="#quick-apply" · "#quick-apply=프로그램" · data-quick-apply="프로그램"
  function fromHash(h) { var m = /^#quick-apply(?:=(.*))?$/.exec(h || ''); if (!m) return null; try { return decodeURIComponent(m[1] || ''); } catch (e) { return m[1] || ''; } }
  if (F.cats.length && LEAD_OK) {
    d.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href*="#quick-apply"],[data-quick-apply]') : null;
      if (!a || root.contains(a)) return;
      var n = a.hasAttribute('data-quick-apply') ? a.getAttribute('data-quick-apply') : fromHash('#' + (a.getAttribute('href') || '').split('#')[1]);
      if (n === null) return;
      e.preventDefault(); showForm(n);
    });
    var h0 = fromHash(location.hash); if (h0 !== null) setTimeout(function () { showForm(h0); }, 300);
    window.addEventListener('hashchange', function () { var h = fromHash(location.hash); if (h !== null) showForm(h); });
  }
  window.NVQuickApply = function (n) { if (F.cats.length && LEAD_OK) showForm(n || ''); };

  // ── 위치: 하단 고정 바가 오른쪽 아래를 가리면 그 위로 / TOP 은 내려왔을 때만 ──
  var BARS = '.nv-application-dock,.nv-sticky.is-on,.nv-kakao-contact,[data-nv-bottom-bar]';
  var tick = 0;
  function place() {
    tick = 0;
    var lift = 0, w = window.innerWidth, h = window.innerHeight, r0 = root.getBoundingClientRect(), left = w - (w < 768 ? 14 : 24) - r0.width;
    var bars = d.querySelectorAll(BARS);
    for (var i = 0; i < bars.length; i++) {
      var b = bars[i], cs = window.getComputedStyle(b);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || (cs.position !== 'fixed' && cs.position !== 'sticky')) continue;
      var r = b.getBoundingClientRect();
      if (r.height && r.bottom > h - 4 - 120 && r.top < h && r.right > left - 8 && r.left < w) lift = Math.max(lift, h - r.top + 10);
    }
    var base = w < 768 ? 14 : 24;
    root.style.transform = lift > base ? 'translateY(' + -(lift - base) + 'px)' : '';
    if (tb) tb.classList.toggle('is-hide', (window.pageYOffset || d.documentElement.scrollTop) < 320);
  }
  function req() { if (!tick) tick = (window.requestAnimationFrame || setTimeout)(place); }
  window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);

  // ── 스크롤 잠김 안전장치: 화면을 덮은 창(팝업 · 메뉴 · 신청 창)이 없는데 스크롤이 막혀 있으면 풀어 줌 ──
  function covered() {
    if (M && M.classList.contains('is-on')) return true;
    var w = window.innerWidth, h = window.innerHeight, pts = [[w / 2, h / 2], [w / 2, h * 0.3], [w * 0.3, h / 2]];
    for (var i = 0; i < pts.length; i++) {
      for (var e = d.elementFromPoint(pts[i][0], pts[i][1]); e && e !== d.body && e !== d.documentElement; e = e.parentElement) {
        var cs = window.getComputedStyle(e);
        if (cs.position === 'fixed') { var r = e.getBoundingClientRect(); if (r.width >= w * 0.5 && r.height >= h * 0.4) return true; break; }
      }
    }
    return false;
  }
  function unstick() {
    var H = d.documentElement, Bd = d.body;
    var locked = H.style.overflow === 'hidden' || Bd.style.overflow === 'hidden' || H.style.overflowY === 'hidden' || Bd.style.overflowY === 'hidden' || H.classList.contains('nq-lock');
    if (!locked || covered()) return;
    ['overflow', 'overflowY'].forEach(function (k) { if (H.style[k] === 'hidden') H.style[k] = ''; if (Bd.style[k] === 'hidden') Bd.style[k] = ''; });
    H.classList.remove('nq-lock');
  }
  window.addEventListener('wheel', unstick, { passive: true });
  window.addEventListener('touchmove', unstick, { passive: true });
  window.addEventListener('keydown', function (e) { if (/^(ArrowDown|PageDown|Space| |End)$/.test(e.key)) unstick(); });
  d.body.appendChild(root); place(); setTimeout(place, 600); setTimeout(place, 2000);
})({"mobile":true,"top":true,"style":"gold","size":"m","quick":"QUICK","apply":"연락 요청","links":[{"icon":"kakao","label":"카카오톡","url":"https://pf.kakao.com/_KnXwj","blank":true},{"icon":"cafe","label":"네이버 카페","url":"https://cafe.naver.com/booktuber","blank":true}],"form":{"title":"연락 요청","desc":"이름과 연락처를 남기시면 먼저 연락드려요. 정식 신청은 각 프로그램 지원서로 해요.","cats":[{"label":"무의식 인사이트 코칭","desc":"1:1 코칭"},{"label":"책추남 북살롱","desc":"함께 읽고 나누는 모임"},{"label":"라이프 체인저 코칭","desc":"7회 코칭 과정"},{"label":"오리엔테이션 · 상담","desc":"어떤 프로그램이 맞을지 상담"},{"label":"기타 문의","desc":""}],"email":false,"message":true,"messagePh":"궁금한 점이나 연락받기 편한 시간을 적어 주세요 (선택)","submit":"연락 요청 보내기","agree":"개인정보 수집 · 이용에 동의합니다 (필수)","privacy":"수집 항목: 성함, 연락처, (선택) 이메일 · 문의 내용<br>이용 목적: 프로그램 신청 확인 및 안내 연락<br>보유 기간: 신청일로부터 1년 (요청 시 즉시 삭제)","doneTitle":"연락 요청이 접수되었습니다","doneMsg":"남겨 주신 연락처로 빠르게 안내드리겠습니다.<br>감사합니다."},"api":null},"#nvQuick{--q:80px;--qr:22px;--qi:24px;--qf:12px;--ink:#171717;--gold:#d9c49b;--gold-h:#cdb582;--gold-ink:#242016;--line:#e6e3d9;--muted:#6b6b6b;--ivory:#fafbf6;position:fixed;right:24px;bottom:calc(24px + env(safe-area-inset-bottom,0px));z-index:9000;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:Pretendard,\"Pretendard Variable\",-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif;transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .3s;-webkit-tap-highlight-color:transparent}#nvQuick.is-s{--q:68px;--qr:19px;--qi:21px;--qf:11px}#nvQuick.is-l{--q:92px;--qr:25px;--qi:27px;--qf:13px}#nvQuick *{box-sizing:border-box}#nvQuick .nq-btn{position:relative;width:var(--q);height:var(--q);border-radius:var(--qr);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--ink);color:#fff;border:1px solid rgba(255,255,255,.1);box-shadow:0 14px 30px -12px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.12);cursor:pointer;padding:0;margin:0;font-family:inherit;font-weight:800;font-size:var(--qf);line-height:1;letter-spacing:.1em;text-decoration:none;transition:transform .2s ease,background .2s ease,box-shadow .2s ease}#nvQuick .nq-btn:hover{transform:translateY(-2px);box-shadow:0 18px 34px -12px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.12)}#nvQuick .nq-btn:active{transform:translateY(0) scale(.97)}#nvQuick .nq-btn:focus-visible{outline:3px solid var(--gold);outline-offset:3px}#nvQuick .nq-btn svg{width:var(--qi);height:var(--qi);flex:none}#nvQuick .nq-btn span{display:block;white-space:nowrap}#nvQuick .nq-apply span{letter-spacing:.04em}#nvQuick.st-gold .nq-apply{background:var(--gold);color:var(--gold-ink);border-color:rgba(0,0,0,.06)}#nvQuick.st-gold .nq-apply:hover{background:var(--gold-h)}#nvQuick.st-white .nq-apply{background:#fff;color:var(--ink);border-color:var(--line)}#nvQuick .nq-quick .nq-x{display:none}#nvQuick.is-open .nq-quick .nq-x{display:block}#nvQuick.is-open .nq-quick .nq-bolt{display:none}#nvQuick .nq-panel{width:var(--q);display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--qr);box-shadow:0 18px 40px -16px rgba(0,0,0,.35);overflow:hidden;transform-origin:50% 100%;transform:translateY(10px) scale(.96);opacity:0;visibility:hidden;max-height:0;transition:opacity .25s ease,transform .3s cubic-bezier(.2,.8,.2,1),visibility .3s,max-height .35s ease}#nvQuick.is-open .nq-panel{opacity:1;visibility:visible;transform:none;max-height:70vh}#nvQuick .nq-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:calc(var(--q) - 6px);padding:12px 4px;color:var(--ink);text-decoration:none;font-family:inherit;font-weight:700;font-size:calc(var(--qf) - .5px);line-height:1.25;letter-spacing:-.01em;text-align:center;word-break:keep-all;transition:background .2s}#nvQuick .nq-link+.nq-link{border-top:1px solid var(--line)}#nvQuick .nq-link:hover,#nvQuick .nq-link:focus-visible{background:var(--ivory);outline:none}#nvQuick .nq-ic{width:calc(var(--qi) + 14px);height:calc(var(--qi) + 14px);border-radius:50%;display:grid;place-items:center;background:#f2f0e9;color:var(--ink)}#nvQuick .nq-ic svg{width:calc(var(--qi) - 4px);height:calc(var(--qi) - 4px)}#nvQuick .nq-ic.kakao{background:#fee500;color:#191600}#nvQuick .nq-top{opacity:1;transition:opacity .25s,transform .2s,visibility .25s}#nvQuick .nq-top.is-hide{opacity:0;visibility:hidden;pointer-events:none}@media (max-width:767px){#nvQuick{--q:60px;--qr:17px;--qi:19px;--qf:10px;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));gap:9px}#nvQuick.is-s{--q:54px;--qr:15px;--qi:17px;--qf:9.5px}#nvQuick.is-l{--q:66px;--qr:18px;--qi:21px;--qf:11px}#nvQuick .nq-btn{gap:6px}#nvQuick.no-mo{display:none}}@media (prefers-reduced-motion:reduce){#nvQuick,#nvQuick *{transition:none!important}}@media print{#nvQuick,#nqModal{display:none!important}}#nqModal{position:fixed;inset:0;z-index:41000;display:flex;align-items:center;justify-content:center;padding:24px;visibility:hidden;opacity:0;transition:opacity .25s,visibility .25s;font-family:Pretendard,\"Pretendard Variable\",-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif;color:#171717;-webkit-text-size-adjust:100%}#nqModal *{box-sizing:border-box}#nqModal.is-on{visibility:visible;opacity:1}#nqModal .nqm-dim{position:absolute;inset:0;background:rgba(17,17,17,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}#nqModal .nqm-box{position:relative;width:100%;max-width:500px;max-height:calc(100dvh - 48px);overflow:auto;overscroll-behavior:contain;background:#fff;border-radius:18px;box-shadow:0 30px 80px -20px rgba(0,0,0,.45);padding:34px 32px 28px;transform:translateY(14px);transition:transform .35s cubic-bezier(.2,.8,.2,1)}#nqModal.is-on .nqm-box{transform:none}#nqModal .nqm-x{position:absolute;top:14px;right:14px;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:#171717;cursor:pointer;display:grid;place-items:center}#nqModal .nqm-x:hover{background:#f2f0e9}#nqModal .nqm-x svg{width:20px;height:20px}#nqModal .nqm-eyebrow{margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:.16em;color:#9c8350}#nqModal h2{margin:0;font-size:24px;line-height:1.35;font-weight:800;letter-spacing:-.02em;color:#171717}#nqModal .nqm-desc{margin:10px 0 0;font-size:15px;line-height:1.7;color:#5a5a5a}#nqModal form{margin:22px 0 0;display:flex;flex-direction:column;gap:16px}#nqModal fieldset{border:0;margin:0;padding:0;min-width:0}#nqModal .nqm-lb{display:block;margin:0 0 8px;font-size:14px;font-weight:700;color:#171717}#nqModal .nqm-lb em{font-style:normal;color:#b0874a;margin-left:3px}#nqModal .nqm-cats{display:grid;grid-template-columns:1fr 1fr;gap:8px}#nqModal .nqm-cat{position:relative;display:block;cursor:pointer}#nqModal .nqm-cat input{position:absolute;opacity:0;pointer-events:none}#nqModal .nqm-cat span{display:flex;flex-direction:column;justify-content:center;gap:3px;min-height:58px;height:100%;padding:11px 14px;border:1px solid #e6e3d9;border-radius:10px;background:#fff;transition:border-color .15s,background .15s,box-shadow .15s}#nqModal .nqm-cat b{font-size:14.5px;line-height:1.35;font-weight:700;color:#171717;word-break:keep-all}#nqModal .nqm-cat small{font-size:12.5px;line-height:1.4;color:#7a7a7a;word-break:keep-all}#nqModal .nqm-cat:hover span{border-color:#c9c3b2}#nqModal .nqm-cat input:checked+span{border-color:#171717;background:#faf6ec;box-shadow:inset 0 0 0 1px #171717}#nqModal .nqm-cat input:focus-visible+span{outline:3px solid #d9c49b;outline-offset:2px}#nqModal .nqm-in{display:block;width:100%;height:50px;padding:0 14px;border:1px solid #dcd8cc;border-radius:10px;background:#fff;font-family:inherit;font-weight:400;font-size:16px;line-height:1.4;color:#171717;transition:border-color .15s,box-shadow .15s;-webkit-appearance:none;appearance:none}#nqModal textarea.nqm-in{height:auto;min-height:92px;padding:12px 14px;resize:vertical;line-height:1.6}#nqModal .nqm-in::placeholder{color:#a3a3a3}#nqModal .nqm-in:focus{outline:none;border-color:#171717;box-shadow:0 0 0 3px rgba(217,196,155,.45)}#nqModal .nqm-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}#nqModal .nqm-agree{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.5;color:#333}#nqModal .nqm-agree input{width:20px;height:20px;margin:1px 0 0;flex:none;accent-color:#171717}#nqModal .nqm-agree button{margin-left:6px;padding:0;border:0;background:none;color:#7a6a45;font:inherit;font-size:13px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}#nqModal .nqm-priv{display:none;margin:-6px 0 0;padding:12px 14px;border-radius:10px;background:#fafbf6;border:1px solid #ece9df;font-size:13px;line-height:1.7;color:#5a5a5a}#nqModal .nqm-priv.is-on{display:block}#nqModal .nqm-err{min-height:0;margin:0;font-size:14px;line-height:1.5;color:#b3261e}#nqModal .nqm-err:empty{display:none}#nqModal .nqm-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:54px;border:0;border-radius:6px;background:#d9c49b;color:#242016;font-family:inherit;font-weight:800;font-size:16px;line-height:1;letter-spacing:.02em;cursor:pointer;transition:background .2s}#nqModal .nqm-go:hover{background:#cdb582}#nqModal .nqm-go:disabled{opacity:.6;cursor:wait}#nqModal .nqm-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}#nqModal .nqm-done{display:none;text-align:center;padding:16px 0 6px}#nqModal.is-done .nqm-done{display:block}#nqModal.is-done .nqm-main{display:none}#nqModal .nqm-ok{width:64px;height:64px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;background:#faf6ec;color:#171717;border:1px solid #e6dcc4}#nqModal .nqm-ok svg{width:30px;height:30px}#nqModal .nqm-done p{margin:12px 0 0;font-size:15px;line-height:1.75;color:#5a5a5a}#nqModal .nqm-acts{display:flex;flex-direction:column;gap:8px;margin-top:24px}#nqModal .nqm-sub{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border:1px solid #e6e3d9;border-radius:6px;background:#fff;color:#171717;font-family:inherit;font-weight:700;font-size:15px;line-height:1;text-decoration:none;cursor:pointer}#nqModal .nqm-sub.kakao{background:#fee500;border-color:#fee500;color:#191600}#nqModal .nqm-sub svg{width:18px;height:18px}@media (max-width:767px){#nqModal{padding:0;align-items:flex-end}#nqModal .nqm-box{max-width:none;max-height:92dvh;border-radius:20px 20px 0 0;padding:28px 20px calc(22px + env(safe-area-inset-bottom,0px));transform:translateY(100%)}#nqModal .nqm-box::before{content:\"\";position:absolute;top:9px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:4px;background:#e2dfd6}#nqModal h2{font-size:21px;padding-right:36px}#nqModal .nqm-desc{font-size:14.5px}#nqModal .nqm-cats{gap:7px}#nqModal .nqm-cat span{min-height:54px;padding:10px 12px}#nqModal .nqm-cat b{font-size:14px}#nqModal .nqm-cat small{font-size:12px}#nqModal .nqm-row{grid-template-columns:1fr}}@media (max-width:359px){#nqModal .nqm-cats{grid-template-columns:1fr}}html.nq-lock,html.nq-lock body{overflow:hidden!important}",{"bolt":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M13.2 3.8 6.9 12h4.35l-.45 8.2L17.1 12h-4.2l.3-8.2Z\" fill=\"currentColor\"/></svg>","close":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M7 7l10 10M17 7 7 17\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"/></svg>","pen":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M4.75 19.25h4.5l9.1-9.1-4.5-4.5-9.1 9.1v4.5Z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M12.9 6.6l4.5 4.5\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>","top":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M5 4.5h14M12 20V9M7 13.5 12 8.5l5 5\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>","kakao":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 4.2c-4.7 0-8.5 3-8.5 6.7 0 2.4 1.6 4.5 4 5.7l-.8 3c-.1.3.3.6.6.4l3.6-2.4c.4 0 .7.1 1.1.1 4.7 0 8.5-3 8.5-6.8S16.7 4.2 12 4.2Z\" fill=\"currentColor\"/></svg>","doc":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M7 3.75h7.5L19.25 8.5V18A2.25 2.25 0 0 1 17 20.25H7A2.25 2.25 0 0 1 4.75 18V6A2.25 2.25 0 0 1 7 3.75Z\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M14.5 3.75V8.5h4.75M8.5 12.25h7M8.5 15.75h5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>","phone":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M6.7 4.75a2.2 2.2 0 0 1 3.1 0l1.36 1.36a2.2 2.2 0 0 1 0 3.11l-.72.72a13.3 13.3 0 0 0 3.62 3.62l.72-.72a2.2 2.2 0 0 1 3.11 0l1.36 1.36a2.2 2.2 0 0 1 0 3.1l-.68.68c-.77.77-1.92 1.08-2.98.8-2.36-.62-4.85-2.24-6.97-4.36-2.12-2.12-3.74-4.61-4.36-6.97-.28-1.06.03-2.21.8-2.98l.6-.72Z\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>","mail":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><rect x=\"3.75\" y=\"5.75\" width=\"16.5\" height=\"12.5\" rx=\"2.25\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"m4.5 7 7.5 6 7.5-6\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>","play":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><rect x=\"3.25\" y=\"5.75\" width=\"17.5\" height=\"12.5\" rx=\"3.5\" stroke=\"currentColor\" stroke-width=\"1.6\"/><path d=\"M10.5 9.5v5l4.25-2.5-4.25-2.5Z\" fill=\"currentColor\"/></svg>","cafe":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M5 9.25h11.5v4.5A4.75 4.75 0 0 1 11.75 18.5h-2A4.75 4.75 0 0 1 5 13.75v-4.5ZM16.5 10.5h1.25a2.25 2.25 0 0 1 0 4.5H16.3M8.5 4.5v2M12 4.5v2\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>","insta":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4.5\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\" stroke=\"currentColor\" stroke-width=\"1.6\"/><circle cx=\"16.6\" cy=\"7.4\" r=\"1\" fill=\"currentColor\"/></svg>","link":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M10 14a4 4 0 0 0 5.66 0l2.83-2.83a4 4 0 0 0-5.66-5.66l-1.06 1.06M14 10a4 4 0 0 0-5.66 0l-2.83 2.83a4 4 0 0 0 5.66 5.66l1.06-1.06\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>","check":"<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"m5 12.5 4.5 4.5L19 7.5\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
