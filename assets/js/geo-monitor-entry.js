(() => {
  const style = document.createElement('style');
  style.textContent = `
    .geo-monitor-nav-cta{display:inline-flex!important;align-items:center;gap:7px;padding:9px 13px;border:1px solid rgba(91,139,255,.8);border-radius:5px;background:linear-gradient(110deg,rgba(23,107,255,.28),rgba(85,198,216,.12));color:#dce8ff!important;font-weight:700!important;letter-spacing:.04em;box-shadow:0 0 18px rgba(23,107,255,.16);transition:all .25s ease}
    .geo-monitor-nav-cta:hover{background:linear-gradient(110deg,#176bff,#397fff);color:#fff!important;box-shadow:0 0 24px rgba(23,107,255,.38);transform:translateY(-1px)}
    .geo-monitor-nav-cta:before{content:"◈";font-size:12px;color:#8fc8ff}
    #mobile-menu .geo-monitor-nav-cta{justify-content:center;padding:13px 16px;border-radius:4px}
    @media(max-width:767px){.geo-monitor-nav-cta{margin-top:4px}}
  `;
  document.head.appendChild(style);
  const link = (mobile) => {
    const a = document.createElement('a');
    a.href = '/geo-monitor.html';
    a.className = 'geo-monitor-nav-cta' + (mobile ? ' mobile-link' : '');
    a.textContent = 'GEO Monitor';
    a.setAttribute('aria-label','Explore RGS GEO Monitor');
    return a;
  };
  const navs = [...document.querySelectorAll('header nav')];
  if (navs.length) {
    navs.forEach(nav => {
      const mobile = !!nav.closest('#mobile-menu') || /mobile/i.test(nav.className);
      const existing = nav.querySelector('a[href*="geo-monitor"]');
      if (existing) {
        existing.classList.add('geo-monitor-nav-cta');
        if (mobile) existing.classList.add('mobile-link');
        return;
      }
      const contact = [...nav.querySelectorAll('a')].find(a => /contact|let.s talk/i.test(a.textContent));
      nav.insertBefore(link(mobile), contact || null);
    });
  } else if (!document.querySelector('.geo-monitor-floating')) {
    const a = link(false);
    a.classList.add('geo-monitor-floating');
    a.style.cssText = 'position:fixed;z-index:9999;top:18px;right:18px';
    document.body.appendChild(a);
  }
})();