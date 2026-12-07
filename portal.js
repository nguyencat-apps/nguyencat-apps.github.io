(() => {
  const config = window.NC_PORTAL_CONFIG || {};
  const el = id => document.getElementById(id);
  const endpoint = (value, view) => {
    try {
      const url = new URL(value);
      if (url.origin !== 'https://script.google.com' ||
          !/^\/(?:macros|a\/[^/]+\/macros)\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname) ||
          url.username || url.password) return null;
      url.search = '';
      url.hash = '';
      url.searchParams.set('view', view);
      return url.href;
    } catch { return null; }
  };
  const localAsset = value => typeof value === 'string' &&
    /^\.\/[\w-][\w./-]*\.(png|webp|jpe?g|ico)$/i.test(value) && !value.includes('..') ? value : '';
  const company = config.companyName || '';
  const product = config.productName || 'Cổng truy cập ERP';
  el('company').textContent = company;
  el('product').textContent = product;
  document.title = company ? product + ' – ' + company : product;
  const logo = localAsset(config.logo);
  if (logo) { el('logo').src = logo; el('logo').hidden = false; }
  const favicon = localAsset(config.favicon);
  if (favicon) el('favicon').href = favicon;
  const owner = endpoint(config.ownerUrl, 'owner');
  const erp = endpoint(config.erpUrl, 'b22');
  for (const [id, href] of [['owner', owner], ['erp', erp]]) {
    if (href) { el(id).href = href; el(id).hidden = false; }
  }
  if (!owner || !erp) el('status').textContent = 'URL ứng dụng chưa được cấu hình đầy đủ.';
  if (!erp || config.embedErp !== true) return;
  const trigger = el('embed');
  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    const host = el('frameHost');
    if (host.firstChild) return;
    const frame = document.createElement('iframe');
    frame.title = 'NC APPS ERP';
    frame.referrerPolicy = 'no-referrer';
    frame.src = erp;
    host.append(frame);
    host.hidden = false;
    el('status').textContent = 'Nếu ERP không hiển thị hoặc không đăng nhập được, chọn Mở ERP.';
  });
})();
