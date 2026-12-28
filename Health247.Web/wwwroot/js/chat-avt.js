// Ảnh đại diện + nền chat cho Anatomy AI (file riêng, không phụ thuộc mô hình 3D)
(() => {
    const $ = s => document.querySelector(s), log = $('#alog');
    if (!log || $('#ex .cfg')) return;
    const userName = document.body.dataset.name || 'Bạn', KEY = 'h247ana:' + userName;
    const svg = x => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${x}</svg>`);
    const DEF = {
        ai: svg('<rect width="64" height="64" fill="#1583e9"/><path d="M32 12v8" stroke="#fff" stroke-width="3"/><rect x="14" y="20" width="36" height="28" rx="11" fill="#fff"/><circle cx="25" cy="33" r="4" fill="#0b2140"/><circle cx="39" cy="33" r="4" fill="#0b2140"/><path d="M26 41q6 4 12 0" stroke="#0b2140" stroke-width="2.5" fill="none"/>'),
        me: svg('<rect width="64" height="64" fill="#8a97a8"/><circle cx="32" cy="25" r="12" fill="#fff"/><path d="M10 64c0-30 44-30 44 0z" fill="#fff"/>')
    };
    let cfg = {};
    try { cfg = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
    const ana = $('#ex .ana'), head = ana.querySelector('b');
    head.insertAdjacentHTML('afterend', `<div class="cfg" hidden>
        <label>Màu nền <input type="color" data-c value="#050d18"></label>
        <label class="up">Tải ảnh nền<input type="file" accept="image/*" data-f="bg" hidden></label>
        <label class="up">Đổi ảnh AI<input type="file" accept="image/*" data-f="ai" hidden></label>
        <label class="up">Đổi ảnh của bạn<input type="file" accept="image/*" data-f="me" hidden></label>
        <button type="button" data-r>Về mặc định</button></div>`);
    const panel = ana.querySelector('.cfg'), gear = document.createElement('button');
    const bar = document.createElement('div');
    bar.className = 'top'; head.before(bar);
    gear.type = 'button'; gear.textContent = '⚙'; gear.title = 'Tùy chỉnh khung chat';
    gear.onclick = () => panel.hidden = !panel.hidden;
    bar.append(head, gear);

    const paint = () => {
        ana.style.background = cfg.bg ? `linear-gradient(#050d1855,#050d1855), url("${cfg.bg}") center/cover` : cfg.color || '';
        log.querySelectorAll('.msg').forEach(m => { const k = m.classList.contains('me') ? 'me' : 'ai'; m.querySelector('img').src = cfg[k] || DEF[k]; });
    };
    const store = () => {
        paint();
        try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch { alert('Ảnh quá lớn, chỉ dùng được đến khi tải lại trang.'); }
    };
    // thu nhỏ ảnh trước khi lưu cho nhẹ
    const shrink = (file, max) => new Promise((ok, fail) => {
        const img = new Image(), url = URL.createObjectURL(file);
        img.onload = () => {
            const r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
            c.width = img.width * r; c.height = img.height * r;
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .82));
        };
        img.onerror = fail; img.src = url;
    });
    panel.querySelector('[data-c]').oninput = e => { cfg.color = e.target.value; delete cfg.bg; store(); };
    panel.querySelector('[data-r]').onclick = () => { cfg = {}; store(); };
    panel.querySelectorAll('[data-f]').forEach(i => i.onchange = async () => {
        const f = i.files[0], k = i.dataset.f;
        i.value = '';
        if (!f) return;
        try { cfg[k] = await shrink(f, k === 'bg' ? 1000 : 128); store(); } catch { alert('Không đọc được ảnh này.'); }
    });

    // bọc mỗi tin nhắn kèm ảnh và tên
    const wrap = p => {
        const k = p.classList.contains('me') ? 'me' : 'ai', m = document.createElement('div');
        m.className = 'msg ' + k;
        m.innerHTML = '<img alt=""><div><small></small></div>';
        m.querySelector('img').src = cfg[k] || DEF[k];
        m.querySelector('small').textContent = k === 'me' ? userName : 'Anatomy AI';
        p.replaceWith(m);
        m.querySelector('div').appendChild(p);
        log.scrollTop = log.scrollHeight;
    };
    log.querySelectorAll(':scope > p').forEach(wrap);
    new MutationObserver(list => list.forEach(x => x.addedNodes.forEach(n => n.nodeName === 'P' && n.parentNode === log && wrap(n))))
        .observe(log, { childList: true });
    paint();
})();