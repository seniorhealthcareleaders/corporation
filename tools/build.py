import os, sys
OUT = sys.argv[1]
DESC = "시니어헬스케어리더스는 시니어 운동재활과 인지재활의 연구·교육을 지원하는 스포츠의학 전문가 비영리 법인단체입니다."
def page(fn, key, title, body):
    t = f"{title} | 시니어헬스케어리더스" if title else "시니어헬스케어리더스 | 시니어 운동·인지재활 교육"
    html = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="시니어헬스케어리더스">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{DESC}">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="assets/img/favicon.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="assets/style.css">
</head>
<body data-page="{key}">
<a class="sr" href="#main">본문 바로가기</a>
<header class="gnav" id="gnav"></header>
<main id="main">
{body}
</main>
<footer class="gfoot" id="gfoot"></footer>
<script src="assets/data.js"></script>
<script src="assets/secure.js"></script>
<script src="assets/auth.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
'''
    open(os.path.join(OUT, fn), "w").write(html)

ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'
PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/></svg>'
FILE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>'


A = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
MUS = [("fcu","자쪽손목굽힘근"),("uptrap","위등세모근"),("tfl","넙다리근막긴장근"),("ql","허리네모근")]
mosaic = "".join(f'<a href="massage.html"><img src="assets/img/muscle/{k}.webp" alt="{n}"><span>{n}</span></a>' for k,n in MUS)

page("index.html", "home", "", f"""
<section class="hero">
  <div class="wrap">
    <div class="hero-txt rv">
      <span class="label">Senior Healthcare Leaders</span>
      <h1>몸을 아는 <span>전문가</span>가<br>시니어의 <u>건강한 내일</u>을<br>함께 만듭니다.</h1>
      <p class="sub">시니어헬스케어리더스는 시니어 운동재활과 인지재활의 연구와 교육을 지원하는 스포츠의학 전문가 비영리 법인단체입니다.</p>
      <div class="acts"><a class="btn" href="programs.html">활동영역 보기 {A}</a><a class="btn line" href="contact.html">교육의뢰</a></div>
    </div>
    <figure class="hero-img rv"><img src="assets/img/hero.webp" alt="강사가 어르신들의 밴드 운동과 균형 운동을 돕는 모습" width="1448" height="1086"></figure>
  </div>
</section>

<section class="band">
  <dl class="wrap">
    <div class="cell"><dt>설립</dt><dd>2025<small>.09.09</small></dd></div>
    <div class="cell"><dt>회원</dt><dd>21<small>명</small></dd></div>
    <div class="cell"><dt>교육 프로그램</dt><dd>9<small>개</small></dd></div>
    <a class="tel" href="tel:0629587598"><span>교육 문의</span><b>062-958-7598</b><small>평일 오전 9시 ~ 오후 6시</small></a>
  </dl>
</section>

<section class="about-strip">
  <div class="wrap">
    <p class="quote rv">상생과 동반성장을 바탕으로<br><em>시니어 헬스케어의 리더</em>로서<br>지속가능한 미래 가치를 만듭니다.</p>
    <div class="txt rv">
      <p>광주보건대학교 시니어운동처방학과 졸업생으로 구성된 스포츠의학 전공 강사진이, 국가와 대학의 정규 자격과정을 이수한 전문성으로 교육합니다.</p>
      <p>복지관, 경로당, 기관과 단체 어디든 대상과 목적에 맞춘 운동·건강 교육을 의뢰받아 찾아갑니다.</p>
      <a class="link" href="about.html">단체소개 {A}</a>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <div class="head rv"><div><span class="label">활동영역</span><h2 class="h2">대상에 맞춘 9가지 교육</h2></div><a class="link" href="programs.html">전체 보기 {A}</a></div>
    <ul class="plist cols rv" data-render="programs" data-limit="6"></ul>
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <div class="head rv"><div><span class="label">리더스</span><h2 class="h2">회원 전용 자료</h2><p class="sub">채용정보, 교육자료, 스포츠마사지, SEPA는 로그인한 회원만 볼 수 있습니다.</p></div><a class="link" href="member.html">회원 로그인 {A}</a></div>
    <ul class="leaders rv" data-render="leaders"></ul>
  </div>
</section>

<div class="split">
  <a class="s1 rv" href="partners.html"><span class="label">파트너스</span><h3>함께하는<br>협력기관</h3><p>여러 공식 파트너와 함께 시니어 헬스케어 교육을 넓혀 가고 있습니다.</p><span class="go">파트너스 보기 {A}</span></a>
  <a class="s2 rv" href="contact.html"><span class="label">교육의뢰</span><h3>필요한 교육을<br>알려 주세요</h3><p>기관명과 대상, 희망 일정을 남겨 주시면 확인 후 빠르게 연락드립니다.</p><span class="go">의뢰서 작성하기 {A}</span></a>
</div>

<section>
  <div class="wrap">
    <div class="head rv"><div><span class="label">뉴스·미디어</span><h2 class="h2">최근 소식</h2></div><a class="link" href="news.html">전체 보기 {A}</a></div>
    <ul class="nlist rv" data-render="news" data-limit="4"></ul>
  </div>
</section>
""")

def ph(label, h, sub): return f'<div class="phead"><div class="wrap"><span class="label">{label}</span><h1>{h}</h1><p class="sub">{sub}</p></div></div>'

page("about.html", "about", "단체소개", ph("About","단체소개","시니어 운동재활과 인지재활의 연구와 교육을 지원하는 스포츠의학 전문가 비영리 법인단체입니다. 현장 중심의 전문 학술·실무 단체로 활동합니다.") + f"""
<section>
  <div class="wrap">
    <dl class="ov rv"><div><dt>설립일</dt><dd>2025. 9. 9.</dd></div><div><dt>회원</dt><dd>21명</dd></div><div><dt>교육 프로그램</dt><dd>9개</dd></div><div><dt>고유번호</dt><dd>123-82-87965</dd></div></dl>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <div class="head rv"><div><span class="label">Vision</span><h2 class="h2">세 가지 가치</h2></div></div>
    <p class="vq rv">상생경영 기반의 동반성장은 우리가 추구하는 중요한 가치입니다.</p>
    <ul class="vlist rv" data-render="vision"></ul>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <div class="head rv"><div><span class="label">People</span><h2 class="h2">임원과 강사진</h2></div></div>
    <ul class="plist2 rv" data-render="people"></ul>
    <p class="note rv">강사진은 광주보건대학교 시니어운동처방학과 졸업생으로 구성된 스포츠의학 전공 강사풀이며, 국가와 대학에서 발급한 정규 자격과정을 이수했습니다.</p>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <div class="head rv"><div><span class="label">Contact</span><h2 class="h2">찾아오시는 길</h2></div></div>
    <div class="cts rv">
      <a href="tel:0629587598"><span>전화</span><b>062-958-7598</b></a>
      <div><span>팩스</span><b>062-958-7610</b></div>
      <a href="https://map.naver.com/p/search/%EA%B4%91%EC%A3%BC%EA%B4%91%EC%97%AD%EC%8B%9C%20%EA%B4%91%EC%82%B0%EA%B5%AC%20%EB%B6%81%EB%AC%B8%EB%8C%80%EB%A1%9C419%EB%B2%88%EA%B8%B8%2073" target="_blank" rel="noopener"><span>주소 (네이버 지도)</span><b>광주광역시 광산구 북문대로419번길 73, 바울관 416</b></a>
    </div>
  </div>
</section>
""")

page("programs.html", "programs", "활동영역", ph("Programs","활동영역","건강관리 교육부터 파크골프 지도까지, 기관의 목적과 참여자의 체력에 맞추어 구성합니다.") + f"""
<section>
  <div class="wrap">
    <ul class="plist rv" data-render="programs"></ul>
    <div style="margin-top:48px" class="rv"><a class="btn" href="contact.html">교육의뢰 하기 {A}</a></div>
  </div>
</section>
""")

def gated(fn, key, title, en, sub):
    page(fn, key, title, ph(en, title, sub) + f'''
<section class="light"><div class="wrap"><p class="crumb">리더스 <span>회원 전용</span></p><div data-gate="{key}"></div></div></section>
''')
gated("jobs.html", "jobs", "채용정보", "Leaders · Jobs", "회원을 대상으로 한 강사·채용 공고를 안내합니다.")
gated("materials.html", "materials", "교육자료", "Leaders · Materials", "교육에서 쓰는 영상과 교안(PPT)을 보고 내려받을 수 있습니다.")
gated("massage.html", "massage", "스포츠마사지", "Leaders · Sports Massage", "근육을 누르면 위치 그림과 함께 마사지 영상, 교안을 볼 수 있습니다.")
gated("sepa.html", "sepa", "SEPA", "Leaders · SEPA", "시니어운동처방학과 동문회(SEPA)의 설립 목적, 조직, 회칙을 안내합니다.")

page("partners.html", "partners", "파트너스", ph("Partners","파트너스","여러 공식 파트너와 함께 앞으로 나아가고 있습니다.") + """
<section><div class="wrap"><div class="head rv"><div><span class="label">협력기관</span><h2 class="h2">함께하는 기관</h2></div></div><ul class="plogos rv" data-render="partners"></ul><p class="note rv" style="margin-top:32px">협력 문의: 062-958-7598</p></div></section>
""")

page("news.html", "news", "뉴스·미디어", ph("News","뉴스·미디어","시니어헬스케어리더스의 활동과 발간 소식을 알려 드립니다.") + """
<section><div class="wrap"><ul class="nlist rv" data-render="news"></ul></div></section>
""")

checks = "".join(f'<label><input type="checkbox" name="prog" value="{p}">{p}</label>' for p in
  ["건강관리 교육","관절건강 운동","수술 후 재활운동","치매예방 운동","질환별 스포츠테이핑","소도구 필라테스","시니어 맞춤 운동","파크골프 지도","만성질환 예방 및 관리"])
page("contact.html", "contact", "교육의뢰", ph("Request","교육의뢰","아래 내용을 적어 주시면 담당자가 확인한 뒤 빠르게 연락드립니다. 전화로 바로 문의하셔도 됩니다.") + f"""
<section>
  <div class="wrap req-wrap">
    <div>
      <form class="form" id="req" novalidate>
        <div class="row">
          <div class="field"><label for="f-org">기관명<span class="req">*</span></label><input id="f-org" name="org" required placeholder="예: ○○노인복지관"></div>
          <div class="field"><label for="f-name">담당자 성함<span class="req">*</span></label><input id="f-name" name="name" required></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-phone">담당자 휴대전화<span class="req">*</span></label><input id="f-phone" name="phone" type="tel" inputmode="tel" required placeholder="010-0000-0000"></div>
          <div class="field"><label for="f-when">희망 일정</label><input id="f-when" name="when" placeholder="예: 3월 매주 화요일 오전"></div>
        </div>
        <div class="field"><label for="f-target">교육 대상과 인원</label><input id="f-target" name="target" placeholder="예: 70대 어르신 20명"></div>
        <fieldset class="field"><legend>희망 프로그램 (여러 개 선택 가능)</legend><div class="checks">{checks}</div></fieldset>
        <div class="field"><label for="f-msg">요청 사항</label><textarea id="f-msg" name="msg" placeholder="교육 장소, 시간, 참여자 특성 등을 적어 주세요."></textarea></div>
        <label class="agree"><input type="checkbox" name="agree" required><span>교육의뢰 회신을 위해 기관명, 성함, 연락처를 수집·이용하는 데 동의합니다. 동의하지 않으시면 의뢰서를 보낼 수 없습니다.</span></label>
        <button class="btn" type="submit">의뢰서 작성 완료</button>
      </form>
      <div class="done" id="req-done" hidden aria-live="polite"><p class="msg"></p><pre></pre><a class="btn" href="tel:0629587598">전화로 전달하기</a></div>
    </div>
    <aside class="side">
      <a class="call" href="tel:0629587598"><span>전화 문의</span><b>062-958-7598</b><small>평일 오전 9시 ~ 오후 6시 · 팩스 062-958-7610</small></a>
      <div class="steps"><h3>진행 순서</h3><ol><li>의뢰서 작성 또는 전화 문의</li><li>담당자가 대상과 일정 확인</li><li>맞춤 교육 구성 안내</li><li>현장 교육 진행</li></ol></div>
    </aside>
  </div>
</section>
""")
page("member.html", "member", "회원 로그인", ph("Members","회원 로그인","리더스 메뉴는 회원만 볼 수 있습니다. 아이디는 휴대폰 번호, 비밀번호는 생년월일 6자리입니다.") + f"""
<section>
  <div class="wrap req-wrap">
    <div>
      <div class="mtab" role="tablist"><button type="button" role="tab" data-t="login" aria-selected="true">로그인</button><button type="button" role="tab" data-t="join">회원가입 신청</button></div>
      <div id="pane-login">
        <form class="form" id="mem-form" novalidate>
          <div class="field"><label for="m-uid">아이디 (휴대폰 번호)</label><input id="m-uid" name="uid" type="tel" inputmode="tel" autocomplete="username" placeholder="010-1234-5678" aria-describedby="e-uid"><p class="ferr" id="e-uid" aria-live="polite"></p></div>
          <div class="field"><label for="m-upw">비밀번호 (생년월일 6자리)</label><input id="m-upw" name="upw" type="password" inputmode="numeric" autocomplete="current-password" placeholder="예: 920319" aria-describedby="e-upw"><p class="ferr" id="e-upw" aria-live="polite"></p></div>
          <button class="btn" type="submit">로그인</button>
          <p class="mem-msg" id="mem-msg" hidden role="alert"></p>
        </form>
      </div>
      <div id="pane-join" hidden>
        <form class="form" id="join-form" novalidate>
          <div class="field"><label for="j-sid">학번<span class="req">*</span></label><input id="j-sid" name="sid" inputmode="numeric" autocomplete="off" placeholder="숫자만 입력" aria-describedby="e-sid"><p class="ferr" id="e-sid" aria-live="polite"></p></div>
          <div class="field"><label for="j-name">이름<span class="req">*</span></label><input id="j-name" name="jname" autocomplete="name" placeholder="예: 홍길동" aria-describedby="e-jname"><p class="ferr" id="e-jname" aria-live="polite"></p></div>
          <div class="field"><label for="j-phone">휴대폰 번호<span class="req">*</span></label><input id="j-phone" name="jphone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-1234-5678" aria-describedby="e-jphone"><p class="ferr" id="e-jphone" aria-live="polite"></p></div>
          <label class="agree"><input type="checkbox" name="agree"><span>회원 등록을 위해 학번, 이름, 휴대폰 번호를 이용하는 데 동의합니다.</span></label>
          <p class="ferr" id="e-agree" aria-live="polite" style="margin:-16px 0 16px"></p>
          <button class="btn" type="submit">가입 신청서 작성</button>
        </form>
        <div class="done" id="join-done" hidden aria-live="polite"><p class="msg"></p><pre></pre><a class="btn" href="tel:0629587598">전화로 전달하기</a></div>
      </div>
      <div class="mem-in" id="mem-in" hidden>
        <p class="label">로그인 완료</p>
        <h2><span id="mem-name"></span> 회원님, 환영합니다.</h2>
        <p>이제 리더스 메뉴(채용정보, 교육자료, 스포츠마사지, SEPA)를 볼 수 있습니다. 이 기기에서는 로그아웃 전까지 로그인이 유지됩니다.</p>
        <div class="acts"><a class="btn" id="mem-go" href="materials.html">교육자료 보기 {A}</a><button type="button" class="btn line" id="mem-out">로그아웃</button></div>
      </div>
    </div>
    <aside class="side">
      <div class="steps"><h3>이용 안내</h3><ol><li>아이디는 가입하신 휴대폰 번호입니다</li><li>비밀번호는 생년월일 6자리입니다 (예: 1992년 3월 19일생은 920319)</li><li>새로 가입하려면 회원가입 신청서를 작성해 관리자에게 전달해 주세요</li><li>로그인하면 리더스 메뉴(채용정보, 교육자료, 스포츠마사지, SEPA)를 볼 수 있습니다</li></ol></div>
      <a class="call" href="tel:0629587598"><span>로그인이 안 될 때</span><b>062-958-7598</b><small>평일 오전 9시 ~ 오후 6시</small></a>
    </aside>
  </div>
</section>
""")
print("ok")
