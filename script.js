// スムーズスクロール
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({behavior:'smooth'});
    }
  });
});

// 連絡先コピーボタン
const copyButtons = document.querySelectorAll('.copy');
copyButtons.forEach(btn => {
  btn.addEventListener('click', async () => {
    const sel = btn.getAttribute('data-target');
    const el = document.querySelector(sel);
    if (!el) return;
    const val = (el.getAttribute('href') || el.textContent).replace(/^mailto:|^tel:/, '');
    try{
      await navigator.clipboard.writeText(val);
      const old = btn.textContent;
      btn.textContent = 'コピーしました';
      setTimeout(()=> btn.textContent = old, 1500);
    }catch(err){
      alert('コピーに失敗しました');
    }
  });
});

// ページトップボタン表示
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
});

toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));


// UTM/リファラルコードを件名に付与
(function(){
  const params = new URLSearchParams(location.search);
  const utmSource = params.get('utm_source') || params.get('ref') || '';
  if(!utmSource) return;
  const mailLink = document.querySelector('a[href^="mailto:"]');
  if(!mailLink) return;
  const url = new URL(mailLink.href);
  const subj = url.searchParams.get('subject') || '【エントリー導入】綿半ソリューションズ';
  url.searchParams.set('subject', subj + ` / ref:${utmSource}`);
  mailLink.href = url.toString();
})();
