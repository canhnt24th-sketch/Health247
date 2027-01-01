// Nhật ký cá nhân: lưu cục bộ trên trình duyệt (localStorage), mỗi tài khoản một khóa riêng, không gửi lên server
(() => {
    const CATS = [['Sức khỏe', '#e0781a', '❤️'], ['Triệu chứng', '#d6336c', '🩺'], ['Thuốc', '#e5322d', '💊'], ['Dinh dưỡng', '#159a4c', '🥗'], ['Vận động', '#1769e8', '🏃'], ['Giấc ngủ', '#5b47d6', '🌙'], ['Cảm xúc', '#0f9f86', '😊'], ['Thói quen', '#8a6d00', '🔁'], ['Khác', '#566174', '📝']];
    const TABS = [['Tất cả'], ['Sức khỏe', 0], ['Triệu chứng', 1], ['Thuốc & Điều trị', 2], ['Thói quen', 3, 4, 5, 7], ['Cảm xúc', 6], ['Khác', 8]];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const p2 = n => String(n).padStart(2, '0');
    const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const stamp = d => `${iso(d)}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
    const vn = s => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}, ${s.slice(11, 16)}`;
    let data = [], key = '', root, tab = 0, cat = null, day = '', q = '', list = false, old = false, month = new Date();
    const notes = () => data;

    function store() {
        if (!key) return true; // khách chưa đăng nhập: chỉ giữ trong phiên
        try { localStorage.setItem(key, JSON.stringify(data)); return true; }
        catch { alert('Không lưu được ghi chú: bộ nhớ trình duyệt đầy hoặc bị chặn.'); return false; }
    }

    function load(set, sync) {
        const uid = document.body.dataset.uid;
        key = uid ? 'h247nk:' + uid : '';
        if (key) {
            try { data = JSON.parse(localStorage.getItem(key)) || []; }
            catch { data = []; key = ''; alert('Không đọc được nhật ký đã lưu trên trình duyệt này.'); return; }
        }
        // chuyển ghi chú đã lưu trên server (bản trước) về máy rồi xóa trên server
        if (key && set.nk) {
            data.push(...set.nk.filter(o => !data.some(n => n.id === o.id)));
            if (store()) { delete set.nk; sync(); }
        }
    }
    const $ = s => root.querySelector(s);

    window.h247Diary = (s, sv) => {
        root = document.getElementById('nk');
        if (!root) return;
        load(s, sv);
        root.innerHTML = `<div class="nk-main">
<header class="nk-top"><div><h2>Nhật ký cá nhân</h2><p>Ghi lại sức khỏe, thói quen, cảm xúc và những điều quan trọng mỗi ngày.</p></div><input type="search" class="nk-q" placeholder="Tìm trong nhật ký... (Ctrl + K)" value="${esc(q)}" aria-label="Tìm trong nhật ký"></header>
<div class="nk-tabs"></div>
<div class="nk-bar"><button type="button" class="nk-add" data-nk="new">＋ Tạo ghi chú</button><button type="button" data-nk="view">▦ / ☰</button><select class="nk-sort" aria-label="Sắp xếp"><option value="">Mới nhất</option><option value="1" ${old ? 'selected' : ''}>Cũ nhất</option></select></div>
<div class="nk-list"></div></div><aside class="nk-side"></aside>`;
        $('.nk-q').oninput = e => { q = e.target.value; draw(); };
        $('.nk-sort').onchange = e => { e.stopPropagation(); old = !!e.target.value; draw(); };
        root.onclick = click;
        draw();
    };

    function body(n) {
        return n.b.split('\n').map((l, i) => {
            const m = l.match(/^-(x?) (.*)/);
            return m ? `<label><input type="checkbox" data-line="${i}" ${m[1] ? 'checked' : ''}> ${esc(m[2])}</label>` : `<div>${esc(l)}</div>`;
        }).join('');
    }

    function draw() {
        const all = notes(), k = q.trim().toLowerCase();
        $('.nk-tabs').innerHTML = TABS.map((t, i) => `<button type="button" data-nk="tab" data-v="${i}" class="${cat == null && tab == i ? 'on' : ''}">${t[0]}</button>`).join('');
        const shown = all.filter(n => (cat != null ? n.c == cat : !tab || TABS[tab].slice(1).includes(n.c)) && (!day || n.d.startsWith(day)) && (!k || (n.t + ' ' + n.b).toLowerCase().includes(k)))
            .sort((a, b) => (b.pin - a.pin) || (old ? a.d.localeCompare(b.d) : b.d.localeCompare(a.d)));
        $('.nk-list').className = 'nk-list' + (list ? ' rows' : '');
        $('.nk-list').innerHTML = shown.map(n => {
            const c = CATS[n.c] || CATS[8];
            return `<article style="--k:${c[1]}" data-id="${n.id}"><div class="nk-h"><span>${c[2]}</span><span><button type="button" data-nk="pin" title="Ghim" class="${n.pin ? 'on' : ''}">📌</button><button type="button" data-nk="edit" title="Sửa">✏️</button><button type="button" data-nk="del" title="Xóa">🗑️</button></span></div>
<h3>${esc(n.t)}</h3><div class="nk-b">${body(n)}</div><footer><time>${vn(n.d)}</time><em>${c[0]}</em></footer></article>`;
        }).join('') || `<p class="nk-empty">${all.length ? 'Không có ghi chú phù hợp. Hãy đổi bộ lọc hoặc từ khóa.' : 'Chưa có ghi chú nào. Bấm “Tạo ghi chú” để bắt đầu.'}</p>`;
        side(all);
    }

    function side(all) {
        const y = month.getFullYear(), m = month.getMonth(), first = (new Date(y, m, 1).getDay() + 6) % 7;
        const days = new Set(all.map(n => n.d.slice(0, 10))), today = iso(new Date());
        let cells = '';
        for (let i = 0; i < 42; i++) {
            const d = new Date(y, m, i - first + 1), s = iso(d);
            cells += `<button type="button" data-nk="day" data-v="${s}" class="${d.getMonth() != m ? 'out ' : ''}${s == today ? 'now ' : ''}${s == day ? 'on ' : ''}${days.has(s) ? 'dot' : ''}">${d.getDate()}</button>`;
        }
        const d = new Date();
        if (!days.has(iso(d))) d.setDate(d.getDate() - 1);
        let streak = 0;
        while (days.has(iso(d))) { streak++; d.setDate(d.getDate() - 1); }
        const boxes = all.flatMap(n => n.b.match(/^-x? /gm) || []), done = boxes.filter(x => x[1] == 'x').length;
        $('.nk-side').innerHTML = `<section><div class="nk-h"><button type="button" data-nk="month" data-v="-1" aria-label="Tháng trước">‹</button><b>Tháng ${p2(m + 1)}, ${y}</b><button type="button" data-nk="month" data-v="1" aria-label="Tháng sau">›</button></div>
<div class="nk-cal">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<small>${x}</small>`).join('')}${cells}</div></section>
<section><b>Thống kê nhật ký</b><div class="nk-stat"><div><b>${all.length}</b><small>Tổng ghi chú</small></div><div><b>${streak}</b><small>Ngày liên tiếp</small></div><div><b>${boxes.length ? Math.round(done * 100 / boxes.length) + '%' : '–'}</b><small>Việc đã làm</small></div></div></section>
<section><b>Thẻ nhanh</b><div class="nk-tags">${CATS.map((c, i) => `<button type="button" data-nk="cat" data-v="${i}" style="--k:${c[1]}" class="${cat == i ? 'on' : ''}">#${c[0]}</button>`).join('')}</div></section>`;
    }

    function click(e) {
        const id = +e.target.closest('article')?.dataset.id, n = notes().find(x => x.id === id);
        if (e.target.dataset.line != null && n) {
            const L = n.b.split('\n'), i = +e.target.dataset.line;
            L[i] = (e.target.checked ? '-x ' : '- ') + L[i].replace(/^-x? /, '');
            n.b = L.join('\n'); store(); return draw();
        }
        const b = e.target.closest('[data-nk]');
        if (!b) return;
        const a = b.dataset.nk, v = b.dataset.v;
        if (a == 'new') return form();
        if (a == 'edit') return form(n);
        if (a == 'pin') { n.pin = n.pin ? 0 : 1; store(); }
        if (a == 'del') {
            if (b.textContent != 'Xóa?') { b.textContent = 'Xóa?'; return; }
            data = data.filter(x => x !== n); store();
        }
        if (a == 'view') list = !list;
        if (a == 'tab') { tab = +v; cat = null; }
        if (a == 'cat') cat = cat == +v ? null : +v;
        if (a == 'day') day = day == v ? '' : v;
        if (a == 'month') month = new Date(month.getFullYear(), month.getMonth() + +v, 1);
        draw();
    }

    function form(n) {
        const dl = document.createElement('dialog');
        dl.className = 'nk-dlg';
        dl.innerHTML = `<h3>${n ? 'Sửa ghi chú' : 'Tạo ghi chú'}</h3>
<label>Tiêu đề<input name="t" maxlength="100" value="${esc(n?.t || '')}"></label>
<label>Loại<select name="c">${CATS.map((c, i) => `<option value="${i}" ${i == (n ? n.c : cat ?? 0) ? 'selected' : ''}>${c[0]}</option>`).join('')}</select></label>
<label>Thời gian<input name="d" type="datetime-local" value="${n?.d || stamp(new Date())}"></label>
<label>Nội dung (dòng bắt đầu bằng “- ” sẽ thành ô đánh dấu)<textarea name="b" rows="6" maxlength="2000">${esc(n?.b || '')}</textarea></label>
<div><button type="button" value="no">Hủy</button><button type="button" value="ok">Lưu ghi chú</button></div>`;
        document.body.append(dl);
        dl.onclose = () => dl.remove();
        dl.onclick = e => {
            const v = e.target.value;
            if (e.target.tagName != 'BUTTON') return;
            if (v == 'ok') {
                const f = k => dl.querySelector(`[name=${k}]`), t = f('t').value.trim();
                if (!t) return f('t').focus();
                const x = { t, c: +f('c').value, d: f('d').value || stamp(new Date()), b: f('b').value.trim() };
                if (n) Object.assign(n, x); else notes().push({ id: Date.now(), pin: 0, ...x });
                store(); draw();
            }
            dl.close();
        };
        dl.showModal();
    }

    document.addEventListener('keydown', e => {
        const i = document.querySelector('.nk-q');
        if (i && i.offsetParent && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() == 'k') { e.preventDefault(); i.focus(); }
    });
})();