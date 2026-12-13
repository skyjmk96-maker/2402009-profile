
// load 이벤트: 페이지 로드 완료 시 메시지 및 방문 시각 표시
window.addEventListener('load', () => {
  const c = document.getElementById('clock');
  if (c) c.textContent = '페이지 로드: ' + new Date().toLocaleString('ko-KR');
  document.body.classList.add('loaded');
});

// scroll 이벤트: 상단 이동 버튼 표시
window.addEventListener('scroll', () => {
  const b = document.getElementById('topBtn');
  if (b) b.classList.toggle('show', window.scrollY > 200);
});
const topBtn = document.getElementById('topBtn');
if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// mouseover / mouseout 이벤트: 관심사 카드 강조 문구
document.querySelectorAll('.hover-info').forEach(el => {
  const original = el.textContent;
  el.addEventListener('mouseover', () => el.textContent = el.dataset.hover);
  el.addEventListener('mouseout', () => el.textContent = original);
});

// click 이벤트: 관심사 선택 토글
document.querySelectorAll('.interest-list li').forEach(li => {
  li.addEventListener('click', () => li.classList.toggle('on'));
});

// keydown 이벤트: Enter 키로 사진 확대 토글 (사진 영역 포커스 시)
const photo = document.getElementById('photoBig');
if (photo) {
  photo.setAttribute('tabindex', '0');
  photo.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      photo.style.width = photo.style.width === '600px' ? '420px' : '600px';
    }
  });
}

// 회원가입 폼: input/change/submit 이벤트
const form = document.getElementById('signupForm');
if (form) {
  const nameI = document.getElementById('name');
  const emailI = document.getElementById('email');
  const pwI = document.getElementById('pw');
  const pw2I = document.getElementById('pw2');
  const agree = document.getElementById('agree');
  const msg = document.getElementById('formMsg');

  // input 이벤트: 실시간 입력 길이 안내
  const counter = document.getElementById('introCount');
  const intro = document.getElementById('intro');
  intro.addEventListener('input', () => counter.textContent = intro.value.length + ' / 100자');

  // change 이벤트: 학년 선택 변경 시 안내
  document.getElementById('grade').addEventListener('change', e => {
    document.getElementById('gradeMsg').textContent = '선택한 학년: ' + e.target.value;
  });

  // change 이벤트: 라디오 버튼 변경
  document.querySelectorAll('input[name=gender]').forEach(r => r.addEventListener('change', e => {
    document.getElementById('genderMsg').textContent = '선택: ' + e.target.value;
  }));

  // change 이벤트: 관심사 체크박스 개수 표시
  document.querySelectorAll('input[name=interest]').forEach(cb => cb.addEventListener('change', () => {
    const n = document.querySelectorAll('input[name=interest]:checked').length;
    document.getElementById('interestMsg').textContent = '선택된 관심사: ' + n + '개';
  }));

  // input 이벤트: 비밀번호 확인 일치 여부 검사
  pw2I.addEventListener('input', () => {
    document.getElementById('pwErr').textContent =
      pw2I.value && pw2I.value !== pwI.value ? '비밀번호가 일치하지 않습니다.' : '';
  });

  // submit 이벤트: 유효성 검사 후 제출
  form.addEventListener('submit', e => {
    e.preventDefault();
    const errs = [];
    if (!nameI.value.trim()) errs.push('이름을 입력하세요.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailI.value)) errs.push('올바른 이메일을 입력하세요.');
    if (pwI.value.length < 6) errs.push('비밀번호는 6자 이상이어야 합니다.');
    if (pwI.value !== pw2I.value) errs.push('비밀번호 확인이 일치하지 않습니다.');
    if (!document.querySelector('input[name=gender]:checked')) errs.push('성별을 선택하세요.');
    if (!document.querySelector('input[name=interest]:checked')) errs.push('관심사를 하나 이상 선택하세요.');
    if (!agree.checked) errs.push('개인정보 동의에 체크하세요.');
    if (errs.length) {
      msg.className = 'msg err';
      msg.textContent = errs.join(' ');
    } else {
      msg.className = 'msg ok';
      msg.textContent = nameI.value + '님, 회원가입이 완료되었습니다. (데모)';
      form.reset();
      counter.textContent = '0 / 100자';
    }
  });
}
