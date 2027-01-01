// Studio Today web analytics. No Google requests until opt-in.
(() => {
  const id = 'G-HCZ9V4CFZZ', key = 'st-ga-v1';
  const read = (where) => { try { return window[where].getItem(key); } catch {} };
  function save(where, value) {
    try {
      if (value) window[where].setItem(key, value);
      else window[where].removeItem(key);
    } catch {}
  }
  const footer = document.querySelector('footer nav');
  if (!footer) return;
  const en = () => document.documentElement.lang === 'en';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.style.cssText = 'font:inherit;color:inherit;background:none;border:none;cursor:pointer;padding:0';
  footer.append(settings);
  const panel = document.createElement('aside');
  panel.style.cssText = 'position:fixed;bottom:12px;left:50%;transform:translateX(-50%);width:min(92vw,460px);box-sizing:border-box;padding:16px;background:#17152c;color:white;border:1px solid #8173bd;border-radius:14px;font:14px/1.6 system-ui;z-index:9999;box-shadow:0 5px 22px #0006';
  panel.innerHTML = '<span></span> <a href="/privacy/#analytics" style="color:#ffdc88;text-decoration:underline"></a><div style="display:flex;gap:10px;margin-top:10px"><button type="button"></button><button type="button"></button></div>';
  const [no, yes] = panel.querySelectorAll('button');
  for (const b of [no, yes]) b.style.cssText = 'cursor:pointer;flex:1;padding:9px;background:#393158;color:white;border:1px solid #998ace;border-radius:8px;font:inherit';
  function labels() {
    settings.textContent = en() ? 'Analytics settings' : '분석 설정';
    panel.querySelector('span').textContent = en() ? 'Allow Google Analytics cookies to measure visits, traffic sources and Google Play clicks? Campaign tags can carry over to Google Play. You can change this below.' : '방문 경로와 게임별 Google Play 클릭을 파악하기 위해 Google Analytics 쿠키를 허용할까요? 유입 경로는 Google Play에도 전달돼요. 하단에서 언제든 변경할 수 있어요.';
    panel.querySelector('a').textContent = en() ? 'Details' : '자세히';
    no.textContent = en() ? 'Decline' : '거부';
    yes.textContent = en() ? 'Allow' : '허용';
  }
  labels();
  new MutationObserver(labels).observe(document.documentElement, { attributes:true, attributeFilter:['lang'] });
  const choice = read('localStorage');
  panel.hidden = choice === 'yes' || choice === 'no';
  document.body.append(panel);
  settings.onclick = () => { panel.hidden = false; no.focus(); };
  let active = false;
  no.onclick = () => {
    window['ga-disable-' + id] = true;
    save('localStorage','no');
    save('sessionStorage',null);
    for (const name of ['_ga','_ga_HCZ9V4CFZZ']) document.cookie = name + '=; Max-Age=0; Path=/; Secure';
    panel.hidden = true;
    if (active) location.reload();
  };
  yes.onclick = () => {
    save('localStorage','yes');
    panel.hidden = true;
    window['ga-disable-' + id] = false;
    start();
  };
  if (choice === 'yes') start();

  function start() {
    if (active) return;
    active = true;
    const page = new URL(location.pathname, location.origin);
    const ref = document.referrer ? new URL(document.referrer) : null;
    const fields = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
    const query = new URLSearchParams(location.search);
    for (const k of fields) {
      const v = query.get(k);
      if (v && /^[a-z0-9_-]{1,80}$/i.test(v)) page.searchParams.set(k,v);
    }
    const tags = page.searchParams;
    const campaign = new URLSearchParams(tags);
    if (!campaign.has('utm_source') && ref && ref.origin === location.origin) {
      const prior = new URLSearchParams(read('sessionStorage') || '');
      for (const k of fields) if (prior.has(k)) campaign.set(k,prior.get(k));
    }
    save('sessionStorage',campaign.toString());
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_domain:'none',cookie_expires:15552000,cookie_update:false,
      page_location:page.href,page_referrer:ref ? ref.origin + '/' : ''});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    for (const a of document.querySelectorAll('a[href^="https://play.google.com/"]')) {
      const url = new URL(a.href);
      const pkg = url.searchParams.get('id') || '';
      const match = /^com\.studiotoday\.(junkgold|dungeon|settlement|bridge)$/.exec(pkg);
      if (!match || url.pathname !== '/store/apps/details') continue;
      const game = match[1];
      const params = new URLSearchParams(url.searchParams.get('referrer') || '');
      if (campaign.has('utm_source') && (!params.has('utm_source') || params.get('utm_source') === 'website')) {
        for (const k of fields) params.delete(k);
        campaign.forEach((v,k) => params.set(k,v));
        url.searchParams.set('referrer',params.toString());
        a.href = url.href;
      }
      const clicked = () => gtag('event','store_click_' + game,{game_id:game,store:'google_play',link_url:url.origin + url.pathname + '?id=' + pkg});
      a.addEventListener('click',clicked);
      a.addEventListener('auxclick',e => { if (e.button === 1) clicked(); });
    }
  }
})();
