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

// Gợi ý có icon, thu gọn được (chỉ thêm, không đổi logic cũ)
(() => {
    const sug = document.querySelector('#ex .sug');
    if (!sug || sug.closest('details')) return;
    const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    // theo đúng thứ tự 4 nút: tim, phổi, dạ dày, não
    const ICONS = [
        'M12 21l-7-7c-2-2-3-3.5-3-5.5A5 5 0 0 1 12 6a5 5 0 0 1 10 2.500c0 2-1 3.500-3 5.500z',
        'M12 3v8l-3 3M12 11l3 3M9 7c-3 1-6 7-6 11s6 3 6-1zM15 7c3 1 6 7 6 11s-6 3-6-1z',
        'M10 2v6c0 2 2 2 3 1 3-2 7 0 7 4 0 5-4 8-9 8-3 0-4-1-5-3s-2-1-3 0',
        'M12 5a3 3 0 0 0-6 0 3 3 0 0 0-3 4 3.5 3.5 0 0 0 0 6 3 3 0 0 0 3 4 3 3 0 0 0 6 0zM12 5a3 3 0 0 1 6 0 3 3 0 0 1 3 4 3.5 3.5 0 0 1 0 6 3 3 0 0 1-3 4 3 3 0 0 1-6 0z'
    ];
    sug.querySelectorAll('button').forEach((b, i) => ICONS[i] && b.insertAdjacentHTML('afterbegin', icon(ICONS[i])));

    const box = document.createElement('details');
    box.className = 'sugbox';
    box.innerHTML = `<summary>${icon('M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z')}Gợi ý tìm hiểu</summary>`;
    sug.before(box);
    box.append(sug);
    sug.addEventListener('click', e => { if (e.target.closest('button')) box.open = false; });
})();

// Đổi nền khung chat chính, mở bằng nút ⓘ (chỉ thêm, không đổi logic cũ)
(() => {
    const head = document.querySelector('.chat .ch'), box = document.getElementById('msgs');
    const info = head?.querySelector('.ib:not(.mob)');
    if (!info || !box) return;
    const KEY = 'h247bg:' + (document.body.dataset.name || 'Bạn');
    let cfg = {};
    try { cfg = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }

    document.head.insertAdjacentHTML('beforeend', `<style>
        .chat .ch { position: relative; }
        .bgp { position: absolute; top: 100%; right: 16px; z-index: 20; display: grid; gap: 10px; width: 250px; padding: 14px; background: var(--c); border: 1px solid var(--b); border-radius: 14px; box-shadow: 0 10px 30px #0003; font-size: 14px; }
        .bgp[hidden] { display: none; }
        .bgp label, .bgp button { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border: 1px solid var(--b); border-radius: 10px; cursor: pointer; }
        .bgp input[type=color] { width: 34px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
    </style>`);
    head.insertAdjacentHTML('beforeend', `<div class="bgp" hidden>
        <b>Nền khung chat</b>
        <label>Chọn màu<input type="color" value="#eaf3ff"></label>
        <label>Tải ảnh từ thiết bị<input type="file" accept="image/*" hidden></label>
        <button type="button">Về mặc định</button></div>`);

    const panel = head.querySelector('.bgp');
    const color = panel.querySelector('[type=color]'), file = panel.querySelector('[type=file]');
    if (cfg.color) color.value = cfg.color;

    const paint = () => box.style.background = cfg.img ? `url("${cfg.img}") center/cover` : cfg.color || '';
    const save = () => {
        paint();
        try { localStorage.setItem(KEY, JSON.stringify(cfg)); }
        catch { alert('Ảnh quá lớn, chỉ giữ được đến khi tải lại trang.'); }
    };

    info.title = 'Đổi nền chat';
    info.addEventListener('click', () => panel.hidden = !panel.hidden);
    document.addEventListener('click', e => {
        if (!panel.contains(e.target) && !info.contains(e.target)) panel.hidden = true;
    });
    color.oninput = () => { cfg = { color: color.value }; save(); };
    panel.querySelector('button').onclick = () => { cfg = {}; color.value = '#eaf3ff'; save(); };
    file.onchange = () => {
        const f = file.files[0];
        file.value = '';
        if (!f) return;
        const img = new Image(), url = URL.createObjectURL(f);
        img.onload = () => {
            // thu nhỏ ảnh trước khi lưu cho nhẹ
            const r = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
            c.width = img.width * r; c.height = img.height * r;
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            cfg = { img: c.toDataURL('image/jpeg', .8) };
            save();
        };
        img.onerror = () => alert('Không đọc được ảnh này.');
        img.src = url;
    };
    paint();
})();

// Đổi tên + ảnh đại diện trợ lý ở khung chat chính, nằm trong nút ⓘ (chỉ thêm, không đổi logic cũ)
(() => {
    const head = document.querySelector('.chat .ch'), box = document.getElementById('msgs');
    const panel = head?.querySelector('.bgp'), info = head?.querySelector('.ib:not(.mob)');
    if (!panel || !box) return;
    const title = head.querySelector(':scope > div > b'), headAv = head.querySelector(':scope > .av');
    const DEF_NAME = title.textContent, KEY = 'h247ai:' + (document.body.dataset.name || 'Bạn');
    let cfg = {};
    try { cfg = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }

    panel.insertAdjacentHTML('afterbegin', `
        <b>Trợ lý AI</b>
        <input type="text" data-ai-name maxlength="30" placeholder="Nhập tên trợ lý..." aria-label="Tên trợ lý"
               style="padding:8px 12px;border:1px solid var(--b);border-radius:10px;background:transparent;color:inherit;font:inherit">
        <label>Đổi ảnh đại diện<input type="file" accept="image/*" data-ai-file hidden></label>
        <button type="button" data-ai-reset>Tên &amp; ảnh mặc định</button>
        <hr style="width:100%;border:0;border-top:1px solid var(--b)">`);
    const nameInput = panel.querySelector('[data-ai-name]'), file = panel.querySelector('[data-ai-file]');
    nameInput.value = cfg.name || '';
    if (info) info.title = 'Tùy chỉnh trợ lý và nền chat';

    // gắn ảnh vào 1 ô avatar; chỉ sửa khi khác để khỏi vẽ lại
    const setAv = el => {
        const want = cfg.img || '';
        if ((el.dataset.img || '') === want) return;
        el.dataset.img = want;
        if (!want) { el.textContent = '🤖'; return; }
        const img = document.createElement('img');
        img.src = want; img.alt = '';
        el.replaceChildren(img);
    };
    const paint = () => {
        title.textContent = cfg.name || DEF_NAME;
        setAv(headAv);
        box.querySelectorAll('.row:not(.u) > .av').forEach(setAv);
    };
    const save = () => {
        paint();
        try { localStorage.setItem(KEY, JSON.stringify(cfg)); }
        catch { alert('Không lưu được, chỉ giữ đến khi tải lại trang.'); }
    };

    nameInput.oninput = () => { cfg.name = nameInput.value.trim(); save(); };
    panel.querySelector('[data-ai-reset]').onclick = () => { cfg = {}; nameInput.value = ''; save(); };
    file.onchange = () => {
        const f = file.files[0];
        file.value = '';
        if (!f) return;
        const img = new Image(), url = URL.createObjectURL(f);
        img.onload = () => {
            // cắt vuông ở giữa và thu nhỏ còn 128px
            const s = Math.min(img.width, img.height), c = document.createElement('canvas');
            c.width = c.height = 128;
            c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 128, 128);
            URL.revokeObjectURL(url);
            cfg.img = c.toDataURL('image/png');
            save();
        };
        img.onerror = () => alert('Không đọc được ảnh này.');
        img.src = url;
    };

    // tin nhắn mới cũng dùng ảnh đã chọn
    new MutationObserver(() => box.querySelectorAll('.row:not(.u) > .av').forEach(setAv))
        .observe(box, { childList: true });

    // báo cho AI biết tên mới (đặt đầu context để không bị server cắt bớt)
    const oldFetch = window.fetch.bind(window);
    window.fetch = (url, opt) => {
        if (cfg.name && url === '/api/chat' && opt?.body instanceof FormData) {
            try {
                const tenTroLy = `Người dùng đặt tên cho bạn là "${cfg.name}". Khi xưng tên hãy dùng tên này thay cho "Health247 AI".`;
                opt.body.set('context', JSON.stringify({ tenTroLy, ...JSON.parse(opt.body.get('context') || '{}') }));
            } catch { }
        }
        return oldFetch(url, opt);
    };
    paint();
})();
// Phần dưới khung chat dùng chung nền với khung tin nhắn (chỉ thêm)
(() => {
    const chat = document.querySelector('.chat'), box = document.getElementById('msgs');
    if (!chat || !box) return;
    document.head.insertAdjacentHTML('beforeend', `<style>
        .chat.nen > .msgs { background: transparent !important; }
        .chat.nen > .ch { background: var(--c); }
        .chat.nen > .chips button:not(:hover), .chat.nen > .inp .box { background: var(--c); }
    </style>`);
    const sync = () => {
        // ở trang khác (hồ sơ, chỉ số...) thì không phủ nền
        const bg = chat.classList.contains('pgv') ? '' : box.style.background;
        chat.classList.toggle('nen', !!bg);
        chat.style.background = bg;
    };
    new MutationObserver(sync).observe(box, { attributes: true, attributeFilter: ['style'] });
    new MutationObserver(sync).observe(chat, { attributes: true, attributeFilter: ['class'] });
    sync();
})();