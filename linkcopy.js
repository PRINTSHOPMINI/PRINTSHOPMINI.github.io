// 사용방법 페이지 위쪽 "링크 복사" 줄 — 톡톡 상담 때 해당 부분 주소를 바로 복사해서 붙여 주기 위한 것 (한국어 페이지에만)
(function () {
  if (window.I18N_LANG) return;                 // 외국어 페이지에서는 안 보이게
  var BASE = 'https://www.printshopmini.com/';
  var LINKS = {
    'guide-print.html': [['인쇄 전체', ''], ['인쇄하는 방법', 'store'], ['인쇄 꿀팁', 'ptips'], ['PDF', 'acrobat'], ['한글', 'hancom'],
      ['MS 오피스', 'office'], ['크롬 · 엣지', 'browser'], ['알씨(사진)', 'alsee'], ['증명서', 'cert'], ['복합기에서 결제·출력', 'mfp']],
    'guide-copy.html': [['복사 전체', ''], ['복사하는 방법', 'copy'], ['ADF 주의', 'adf'], ['유리판 복사', 'glass'], ['신분증', 'idcard'],
      ['통장', 'passbook'], ['책', 'book'], ['복사 꿀팁', 'ctips']],
    'guide-scan.html': [['스캔 전체', ''], ['스캔하는 방법', 'scan'], ['스캔 파일 찾기', 'scan-files'], ['스캔 꿀팁', 'stips']],
    'guide-fax.html': [['팩스 전체', ''], ['팩스 보내는 방법', 'fax'], ['팩스 결과 확인', 'fax-result']]
  };
  var page = location.pathname.split('/').pop() || '';
  var list = LINKS[page];
  var tabs = document.querySelector('.tabs');            // 탭 줄 바로 아래 (스캔·팩스처럼 탭이 없으면 첫 내용 칸 위)
  var firstSec = document.querySelector('.sec');
  if (!list || (!tabs && !firstSec)) return;

  var css = document.createElement('style');
  css.textContent =
    '.lc-bar{background:var(--bg2,#F7F9FC);border-bottom:1px solid var(--border,#E5E8EB);padding:8px 6%}' +
    '.lc-in{max-width:1160px;margin:0 auto;display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none}' +
    '.lc-in::-webkit-scrollbar{display:none}' +
    '.lc-t{font-size:12px;font-weight:700;color:var(--text3,#6B7684);white-space:nowrap;margin-right:2px}' +
    '.lc-b{flex:none;font:inherit;font-size:12px;font-weight:600;color:var(--blue,#1976D2);background:#fff;border:1px solid #CFE0F5;border-radius:999px;padding:5px 10px;cursor:pointer;white-space:nowrap}' +
    '.lc-b:hover{background:var(--blue-light,#E8F2FC)}' +
    '.lc-b.ok{background:#22B24C;border-color:#22B24C;color:#fff}' +
    '.lc-h{display:inline-flex;align-items:center;vertical-align:middle;margin-left:8px;font-size:12px;letter-spacing:0;line-height:1.2;font-weight:700}' +
    '.lc-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 14px;width:100%;margin:28px 0 0;padding:16px 22px;border-radius:14px;' +
      'background:#E8F2FC;border:2px solid #1976D2;color:#0D47A1;font:inherit;font-size:14.5px;line-height:1.5;cursor:pointer;text-align:left}' +
    '.lc-top span{font-weight:700}' +
    '.lc-top b{font-weight:900;font-size:16px;color:#0D47A1}' +
    '.lc-top:hover{background:#D6E8FA}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.className = 'lc-bar';
  var inner = document.createElement('div');
  inner.className = 'lc-in';
  var t = document.createElement('span');
  t.className = 'lc-t';
  t.textContent = '🔗 링크 복사';
  inner.appendChild(t);

  function copy(text, btn, label) {
    function done() {
      btn.classList.add('ok');
      btn.textContent = '✓ 복사됐어요';
      setTimeout(function () { btn.classList.remove('ok'); btn.textContent = label; }, 1500);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else { fallback(text); done(); }
  }
  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  list.forEach(function (it) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lc-b';
    b.textContent = it[0];
    var url = BASE + page + (it[1] ? '#' + it[1] : '');
    b.title = url;
    b.addEventListener('click', function () { copy(url, b, it[0]); });
    inner.appendChild(b);
  });
  bar.appendChild(inner);
  if (tabs) tabs.parentNode.insertBefore(bar, tabs.nextSibling);
  else firstSec.parentNode.insertBefore(bar, firstSec);

  // 각 제목 옆 "🔗 링크 복사" 버튼
  list.forEach(function (it) {
    if (!it[1]) return;
    var el = document.getElementById(it[1]);
    if (!el) return;
    var h = el.querySelector('.sec-h2') || (el.matches('.subhead,.step-h') ? el : null) ||
            el.querySelector('.adfw-h,.mini-top') || el.firstElementChild;
    if (!h) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lc-b lc-h';
    var label = '🔗 링크 복사';
    b.textContent = label;
    var url = BASE + page + '#' + it[1];
    b.title = url;
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); copy(url, b, label); });
    h.appendChild(b);
  });

  // 각 섹션 끝 "맨 위 메뉴로 올라가기" 띠
  Array.prototype.forEach.call(document.querySelectorAll('.sec > .sec-in'), function (box) {
    var a = document.createElement('button');
    a.type = 'button';
    a.className = 'lc-top';
    a.innerHTML = '<span>다른 내용을 보려면</span><b>⬆ 맨 위 메뉴로 올라가기</b>';
    a.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    box.appendChild(a);
  });
})();
