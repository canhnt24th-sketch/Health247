// Màn hình chào khi cuộc trò chuyện chưa có tin nhắn của người dùng
(() => {
    const chat = document.querySelector('.chat'), box = document.getElementById('msgs');
    if (!chat || !box || !window.h247Cur) return;
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const I = {
        heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
        bmi: 'M5 4h14v16H5zM9 9a4 4 0 0 1 6 0l-3 2z',
        pulse: 'M3 12h4l3-7 4 14 3-7h4',
        drop: 'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',
        food: 'M12 8c-6-4-10 3-6 10 2 4 4 2 6 2s4 2 6-2c4-7 0-14-6-10zM12 8c0-3 1-4 3-5',
        run: 'M14 4h.01M9 21l3-6-3-3 2-5 4 4 4 1M7 10l4-3M12 15l4 2v4',
        moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',
        shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
        pill: 'M10 20a4.2 4.2 0 0 1-6-6l10-10a4.2 4.2 0 0 1 6 6zM9 9l6 6'
    };
    const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
    let page = 0, last = '';

    // [icon, màu, dòng hiển thị, câu gửi cho AI] — câu gửi không kèm số để AI không ghi thêm chỉ số trùng
    function tips(d) {
        const w = d.bmi >= 25 ? 'giảm cân lành mạnh' : d.bmi && d.bmi < 18.5 ? 'tăng cân lành mạnh' : 'cân bằng dinh dưỡng';
        const bp = d.high ? 'Kiểm soát huyết áp đang cao' : d.bp ? 'Duy trì huyết áp ổn định' : 'Cách đo huyết áp đúng tại nhà';
        const all = [
            ['food', 'g', 'Gợi ý chế độ ăn ' + w + (d.bmi ? ` (BMI ${d.bmiText})` : ''), 'Gợi ý chế độ ăn ' + w],
            ['run', 'b', 'Lên kế hoạch vận động phù hợp với thể trạng'],
            ['heart', 'r', bp + (d.bp ? ` (${d.bp} mmHg)` : ''), bp],
            ['moon', 'p', 'Cải thiện chất lượng giấc ngủ'],
            ['shield', 'g', 'Đánh giá nguy cơ sức khỏe dựa trên chỉ số hiện tại'],
            ['pill', 'b', 'Hướng dẫn dùng Paracetamol 500mg an toàn'],
            ['drop', 'b', 'Mỗi ngày nên uống bao nhiêu nước?'],
            ['pulse', 'r', 'Nhịp tim bao nhiêu là bình thường?'],
            ['shield', 'p', 'Nên khám sức khỏe định kỳ những gì?']
        ];
        return [...all, ...all].slice(page * 3 % all.length, page * 3 % all.length + 6);
    }

    function html() {
        const d = window.h247Cur(), name = document.body.dataset.name || 'bạn';
        const has = d.items.some(x => x.value);
        const bot = document.querySelector('.chat .ch > div > b')?.textContent || 'trợ lý Health247';
        return `<div class="wl-hero"><img src="/images/home-robot.svg" alt="">
<div><h2>Xin chào, ${esc(name)}! 👋</h2><p class="wl-lead">Mình là ${esc(bot)}, luôn sẵn sàng hỗ trợ bạn.</p>
<p>${has ? 'Đây là các chỉ số mới nhất của bạn và một số gợi ý để tham khảo.' : 'Bạn chưa có chỉ số nào. Hãy gửi huyết áp, cân nặng hoặc kết quả xét nghiệm để mình phân tích.'}</p></div></div>
<section class="wl-card"><h3>${ic('pulse')}Tổng quan sức khỏe của bạn</h3><div class="wl-stats">${d.items.map(x => `<div class="wl-stat"><span class="wl-ic ${x.color}">${ic(x.icon)}</span><div><small>${x.label}</small><b>${x.value || '–'}</b> <small>${x.value ? x.unit : ''}</small><em class="${x.status[1]}">${x.status[0]}</em></div></div>`).join('')}</div></section>
<div class="wl-head"><h3>Gợi ý dành riêng cho bạn hôm nay</h3><button type="button" data-more>↻ Tạo gợi ý mới</button></div>
<div class="wl-tips">${tips(d).map(t => `<button type="button" data-ask="${esc(t[3] || t[2])}"><span class="wl-ic ${t[1]}">${ic(t[0])}</span><span>${esc(t[2])}</span><i>›</i></button>`).join('')}</div>
<button type="button" class="wl-new" data-new>＋ Chat mới</button>`;
    }

    function sync() {
        // ẩn câu chào cũ, kể cả trong các cuộc trò chuyện đã lưu
        box.querySelectorAll(':scope > .row:not(.u)').forEach(r => r.classList.toggle('wl-greet',
            !!r.querySelector('.body')?.textContent.trim().startsWith('Xin chào! Bạn có thể gửi chỉ số')));
        const empty = !box.querySelector('.row.u, #ty') && box.querySelectorAll('.row').length < 2;
        let el = box.querySelector(':scope > .wl');
        chat.classList.toggle('wlon', empty);
        if (!empty) { el?.remove(); return; }
        const h = html();
        if (el && h === last) return;
        if (!el) { el = document.createElement('div'); el.className = 'wl'; box.prepend(el); }
        el.innerHTML = last = h;
        box.scrollTop = 0;
        setTimeout(() => box.scrollTop = 0, 80);
    }

    box.addEventListener('click', e => {
        const b = e.target.closest('.wl button');
        if (!b) return;
        e.stopPropagation();
        const txt = document.getElementById('txt');
        if (b.hasAttribute('data-more')) { page++; sync(); }
        else if (b.hasAttribute('data-new')) txt.focus();
        else { txt.value = b.dataset.ask; document.getElementById('send').click(); }
    }, true);

    new MutationObserver(sync).observe(box, { childList: true });
    new MutationObserver(sync).observe(chat, { attributes: true, attributeFilter: ['class'] });
    const title = document.querySelector('.chat .ch > div > b');
    if (title) new MutationObserver(sync).observe(title, { childList: true });
    sync();
})();

// Menu chọn chế độ AI (thay giao diện <select> mặc định, vẫn giữ giá trị trong select gốc)
(() => {
    const sel = document.querySelector('.chat .ch > select.sel');
    if (!sel) return;
    const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    const info = [
        ['b', 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11zM6 12h3l2-3 2 5 2-2h3', 'Đánh giá, phân tích chỉ số và đưa ra khuyến nghị'],
        ['g', 'M12 8c-6-4-10 3-6 10 2 4 4 2 6 2s4 2 6-2c4-7 0-14-6-10zM12 8c0-3 1-4 3-5', 'Tư vấn chế độ ăn, dinh dưỡng phù hợp'],
        ['p', 'M14 4h.01M9 21l3-6-3-3 2-5 4 4 4 1M7 10l4-3M12 15l4 2v4', 'Lên kế hoạch tập luyện, cải thiện thể lực']
    ];
    const wrap = document.createElement('div');
    wrap.className = 'aim';
    wrap.innerHTML = `<button type="button" class="aim-btn" aria-haspopup="listbox" aria-expanded="false"><span aria-hidden="true">🤖</span><span class="aim-cur"></span>${svg('M6 9l6 6 6-6')}</button>
<div class="aim-list" role="listbox" aria-label="Chế độ trợ lý AI" hidden>${[...sel.options].map((o, i) => `<button type="button" role="option" data-i="${i}"><span class="aim-ic ${info[i][0]}">${svg(info[i][1])}</span><span class="aim-tx"><b>${o.text}</b><small>${info[i][2]}</small></span><span class="aim-ok">✓</span></button>`).join('')}</div>`;
    sel.after(wrap);
    sel.hidden = true;
    sel.style.display = 'none';
    const btn = wrap.querySelector('.aim-btn'), list = wrap.querySelector('.aim-list');
    const paint = () => {
        btn.querySelector('.aim-cur').textContent = sel.options[sel.selectedIndex].text;
        list.querySelectorAll('[data-i]').forEach(b => b.setAttribute('aria-selected', b.dataset.i == sel.selectedIndex));
    };
    const open = v => { list.hidden = !v; btn.setAttribute('aria-expanded', v); };
    btn.onclick = () => open(list.hidden);
    list.onclick = e => {
        const b = e.target.closest('[data-i]');
        if (!b) return;
        sel.selectedIndex = +b.dataset.i;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        paint(); open(false); btn.focus();
    };
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) open(false); }, true);
    wrap.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); btn.focus(); } });
    paint();
})();