(() => {
    const $ = s => document.querySelector(s), esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), sleep = ms => new Promise(r => setTimeout(r, ms));
    const P = { home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z', file: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5', plus: 'M12 5v14M5 12h14', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0', set: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6', out: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9', send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z', clip: 'M21 11l-9 9a5 5 0 0 1-7-7l9-9a3 3 0 0 1 4 4l-9 9a1 1 0 0 1-2-2l8-8', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3', share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4', dl: 'M12 3v12M7 10l5 5 5-5M4 21h16', del: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14', heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z', ref: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7', chev: 'M6 9l6 6 6-6', lt: 'M15 6l-6 6 6 6', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 8v.01', bmi: 'M5 4h14v16H5zM9 9h6', drop: 'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z', flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z', spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z', chk: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6', pen: 'M4 20l4-1L19 8l-3-3L5 16z' };
    const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
    document.querySelectorAll('i[data-i]').forEach(e => e.outerHTML = ic(e.dataset.i));
    const dd = n => String(n).padStart(2, '0'), now = () => new Date().toTimeString().slice(0, 5), day = o => { const d = new Date(Date.now() + (o || 0) * 864e5); return dd(d.getDate()) + '/' + dd(d.getMonth() + 1) + '/' + d.getFullYear() }, short = () => day().slice(0, 5), fmt = n => String(n).replace('.', ',');
    const bpSt = (s, d) => typeof s != 'number' ? ['Chưa có', 'n'] : s >= 140 || d >= 90 ? ['Cao', 'r'] : ['Bình thường', 'g'], bmiSt = b => !b ? ['Chưa có', 'n'] : b < 18.5 ? ['Thiếu cân', 'y'] : b < 25 ? ['Bình thường', 'g'] : b < 30 ? ['Thừa cân', 'y'] : ['Béo phì', 'r'];
    const toast = t => { const e = $('#toast'); e.textContent = t; e.className = 'show'; clearTimeout(toast.t); toast.t = setTimeout(() => e.className = '', 2000) };
    const AUTH = document.body.dataset.auth == '1';
    const RT = document.body.dataset.rtypes || 'Xét nghiệm,Chẩn đoán,Đơn thuốc,Khác', UAV = document.body.dataset.avatar ? '<img src="' + esc(document.body.dataset.avatar) + '" alt="">' : '🧑';
    function save() { if (!AUTH) return; clearTimeout(save.t); save.t = setTimeout(() => fetch('/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ C: C, S: S, nid: nid, X: X, xid: xid }) }).catch(() => { }), 600) }
    const fit = () => { const a = $('#app'), z = innerWidth < 500 ? 1 : Math.min(1, innerWidth / 1280); a.style.cssText = z < 1 ? `width:1280px;height:${innerHeight / z}px;transform:scale(${z});transform-origin:0 0` : '' };
    addEventListener('resize', fit); fit();
    /* ===== Dữ liệu demo giả lập ===== */
    const S = {
        h: 1.7, rec: [], tx: [], rm: [], me: {}, set: { th: '', ai: 'Ngắn gọn' }, lab: [{ d: '21/01', k: 'Đường huyết', v: 5.4, u: 'mmol/L' }, { d: '21/01', k: 'Cholesterol', v: 5.8, u: 'mmol/L' }],
        bp: [['15/01', 138, 86, 78], ['16/01', 134, 88, 80], ['17/01', 133, 87, 76], ['18/01', 137, 89, 82], ['19/01', 134, 88, 79], ['20/01', 137, 90, 84], ['21/01', 145, 92, 86]],
        bmi: [['15/01', 68.6], ['16/01', 68.4], ['17/01', 68.3], ['18/01', 68.2], ['19/01', 68.1], ['20/01', 68], ['21/01', 67.9]],
        adv: [['Theo dõi chỉ số', 'Theo dõi huyết áp tại nhà 2 lần/ngày (sáng và tối) trong 7 ngày.'], ['Dinh dưỡng', 'Giảm muối (< 5g/ngày), hạn chế đồ chiên rán, tăng rau xanh và trái cây.'], ['Vận động', 'Duy trì vận động tối thiểu 30 phút/ngày (đi bộ, đạp xe, yoga).'], ['Tái khám', 'Kiểm tra lại mỡ máu sau 1 – 3 tháng theo dõi lối sống.']].map(a => ({ c: a[0], t: a[1], s: 0, cr: '21/01/2026', du: '28/01/2026' }))
    };
    const bytes = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
    const chip = (n, s, t, r) => `<div class="file"><span class="th">${t}</span><div><b>${esc(n)}</b><small>${s} • ${t}</small></div>${r || ic('dl')}</div>`;
    const rw = (i, n, v, u, s) => `<tr><td>${ic(i)}${n}</td><td><b>${v}</b> ${u}</td><td><span class="bd ${s[1]}">${s[0]}</span></td></tr>`;
    const REP = [`<h4>${ic('chk')} Đã phân tích hồ sơ bệnh án của bạn</h4><p>Dựa trên kết quả bạn cung cấp, tôi đã trích xuất và phân tích các thông tin chính:</p><table class="tb">${rw('heart', 'Huyết áp', '145 / 92', 'mmHg', ['Cao', 'r'])}${rw('bmi', 'BMI', '23,5', '', ['Bình thường', 'g'])}${rw('drop', 'Đường huyết (Glucose)', '5,4', 'mmol/L', ['Bình thường', 'g'])}${rw('flask', 'Cholesterol toàn phần', '5,8', 'mmol/L', ['Hơi cao', 'y'])}</table>`,
    `<div class="mint"><h4>${ic('spark')} Nhận định tổng quát</h4><ul><li>Huyết áp đang ở mức cao (≥ 140/90 mmHg).</li><li>BMI trong ngưỡng bình thường (18,5 – 24,9).</li><li>Một số chỉ số mỡ máu (Cholesterol) hơi cao, cần theo dõi và điều chỉnh lối sống.</li></ul><p>Tôi đã tự động tạo các gợi ý hành động và cập nhật vào bảng theo dõi bên phải (“Lời khuyên”). Bạn có thể xem và đánh dấu hoàn thành tại đó.</p></div>`,
        `<p class="nt">Kết quả chỉ mang tính tham khảo (dữ liệu demo giả lập). Health247 AI không thay thế bác sĩ, không kê đơn hay yêu cầu đổi thuốc.</p>`];
    let C = [{ id: 1, t: 'Phân tích kết quả xét nghiệm', tm: '10:26', pin: 0, m: [{ r: 'u', h: 'Đây là kết quả khám sức khỏe của tôi hôm nay, hãy phân tích và cho tôi biết tình trạng hiện tại.' + chip('Ket_qua_xet_nghiem.pdf', '2.4 MB', 'PDF'), t: '10:24', x: '', f: 1 }, { r: 'a', h: REP.join(''), t: '10:26' }] },
    ...['Tư vấn kiểm soát huyết áp|Hôm qua', 'Đánh giá chỉ số sức khỏe|20/01', 'Chế độ ăn giảm cholesterol|19/01', 'Hỏi về đơn thuốc|18/01'].map((x, i) => ({ id: i + 2, t: x.split('|')[0], tm: x.split('|')[1], pin: 0, m: [{ r: 'a', h: '<p>Đây là cuộc trò chuyện mẫu (dữ liệu giả lập).</p>', t: '09:00' }] }))];
    let cur = 1, nid = 9, all = false, pend = null, X = {}, xid = 0, tb = 0, R = 7, mid = 0, ch = {};
    const conv = () => C.find(c => c.id == cur);
    /* ===== Lịch sử trò chuyện ===== */
    function hist() {
        const q = $('#q').value.toLowerCase(), l = C.filter(c => !q || (c.t + ' ' + c.m.map(m => m.h).join(' ').replace(/<[^>]*>/g, ' ')).toLowerCase().includes(q)), pins = l.filter(c => c.pin), rec = l.filter(c => !c.pin), shown = all || q ? rec : rec.slice(0, 4);
        const it = c => `<div class="hi ${c.id == cur ? 'on' : ''}" data-id="${c.id}">${ic('chat')}<span class="n">${esc(c.t)}</span><small>${c.tm}</small><button class="mn" data-mn="${c.id}">⋯</button></div>`;
        $('#hist').innerHTML = (pins.length ? '<div class="gl">Đã ghim</div>' + pins.map(it).join('') : '') + (rec.length ? '<div class="gl">Gần đây</div>' + shown.map(it).join('') : '') + (rec.length > 4 && !q ? `<div class="more" id="more">${all ? 'Thu gọn' : 'Xem tất cả (' + rec.length + ')'}</div>` : '') + (l.length ? '' : '<div class="gl">Không tìm thấy</div>'); save()
    }
    const title = () => $('#ctl').textContent = conv().t;
    function pick(id) { cur = id; hist(); title(); go('chat'); $('#app').classList.remove('pv') }
    function del(id) { C = C.filter(c => c.id != id); if (!C.length) newChat(); if (cur == id) cur = C[0].id; hist(); draw(); title() }
    function newChat() { C.unshift({ id: nid, t: 'Cuộc trò chuyện mới', tm: now(), pin: 0, auto: 1, m: [{ r: 'a', h: '<p>Xin chào! Bạn có thể gửi chỉ số (ví dụ: “huyết áp 145/92, nhịp tim 86 lần/phút”) hoặc tải kết quả xét nghiệm để mình phân tích.</p>', t: now() }] }); cur = nid++ }
    $('#hist').onclick = e => {
        const m = e.target.closest('[data-mn]'); if (m) { e.stopPropagation(); mid = +m.dataset.mn; const r = m.getBoundingClientRect(), c = C.find(x => x.id == mid), u = $('#mnu'); u.innerHTML = `<button data-a="pin">${c.pin ? 'Bỏ ghim' : 'Ghim'}</button><button data-a="ren">Đổi tên</button><button data-a="del">Xóa</button>`; u.style.cssText = `display:block;left:${r.left}px;top:${r.bottom + 4}px`; return }
        if (e.target.id == 'more') { all = !all; return hist() } const h = e.target.closest('.hi'); if (h && !e.target.isContentEditable) pick(+h.dataset.id)
    };
    $('#mnu').onclick = e => {
        const a = e.target.dataset.a, c = C.find(x => x.id == mid); if (!a) return; if (a == 'pin') { c.pin = c.pin ? 0 : 1; hist() } if (a == 'del') del(mid);
        if (a == 'ren') { const n = $(`.hi[data-id="${mid}"] .n`); n.contentEditable = true; n.focus(); getSelection().selectAllChildren(n); n.onblur = () => { c.t = n.textContent.trim() || c.t; hist(); title() }; n.onkeydown = k => { if (k.key == 'Enter') { k.preventDefault(); n.blur() } } }
    };
    document.addEventListener('click', () => $('#mnu').style.display = 'none');
    $('#nbtn').onclick = () => { newChat(); hist(); title(); go('chat') };
    $('#sbtn').onclick = () => { const q = $('#q'); q.hidden = !q.hidden; q.value = ''; hist(); if (!q.hidden) q.focus() }; $('#q').oninput = hist;
    $('#col').onclick = () => $('#app').classList.toggle('c');
    $('#ctl').onblur = () => { const c = conv(); c.t = $('#ctl').textContent.trim() || c.t; hist() }; $('#ctl').onkeydown = e => { if (e.key == 'Enter') { e.preventDefault(); e.target.blur() } };
    $('#del').onclick = () => del(cur);
    $('#shr').onclick = () => (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(() => toast('Đã sao chép liên kết'), () => toast('Không thể sao chép liên kết'));
    $('#dl').onclick = () => { const c = conv(), t = c.m.map(m => `[${m.t}] ${m.r == 'u' ? 'Bạn' : 'AI'}: ${m.h.replace(/<[^>]*>/g, ' ')}`).join('\n\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); a.download = c.t + '.txt'; a.click() };
    $('#tp').onclick = () => $('#app').classList.add('pv'); $('#tc').onclick = () => $('#app').classList.remove('pv');
    /* ===== Chat ===== */
    const msg = m => m.r == 'u' ? `<div class="row u"><div class="bub u"><div class="body">${m.h}</div><time>${m.t}</time></div><span class="av">${UAV}</span></div>` : `<div class="row"><span class="av">🤖</span><div class="bub"><div class="body">${m.h}</div><div class="acts"><button data-a="cp">Sao chép</button><button data-a="rg">Tạo lại</button><button data-a="up">👍</button><button data-a="dn">👎</button><time>${m.t}</time></div></div></div>`;
    const end = f => { const b = $('#msgs'); if (f || b.scrollHeight - b.scrollTop - b.clientHeight < 400) b.scrollTop = b.scrollHeight };
    function draw() { $('#msgs').innerHTML = conv().m.map(msg).join(''); end(1) }
    async function say(parts) {
        const c = conv(), box = $('#msgs'); box.insertAdjacentHTML('beforeend', '<div class="row" id="ty"><span class="av">🤖</span><div class="bub dots">Đang phân tích…</div></div>'); end(); parts = await parts; await sleep(0); const ty = $('#ty'); if (ty) ty.remove();
        const m = { r: 'a', h: '', t: now() }; c.m.push(m); let b = document.createElement('div'); if (cur == c.id) { box.insertAdjacentHTML('beforeend', msg(m)); b = box.lastElementChild.querySelector('.body') }
        for (const p of parts) { m.h += p; b.insertAdjacentHTML('beforeend', p); end(); await sleep(60) } c.tm = m.t; hist()
    }
    function ext(x) {
        const id = ++xid; X[id] = x; const li = x.k == 'lab' ? `<li>${esc(x.n)}: <b>${fmt(x.v)} ${esc(x.u)}</b></li><li>Ngày: <b>${day()}</b></li>` : x.k == 'bp' ? `<li>Huyết áp tâm thu: <b>${x.s}</b> mmHg</li><li>Huyết áp tâm trương: <b>${x.dia}</b> mmHg</li><li>Nhịp tim: <b>${x.hr ? x.hr + ' lần/phút' : 'chưa rõ'}</b></li><li>Ngày đo: <b>${day()}</b></li>` : `<li>Cân nặng: <b>${fmt(x.w)} kg</b></li><li>Chiều cao: <b>${fmt(x.h)} m</b></li><li>BMI: <b>${fmt(x.b)}</b> (${bmiSt(x.b)[0]})</li>`;
        return `<div class="ext" data-x="${id}"><b>Dữ liệu AI trích xuất – chờ bạn xác nhận</b><ul>${li}</ul><button class="ok" data-ok="${id}">Xác nhận và lưu</button><button data-no="${id}">Bỏ qua</button></div>`
    }
    const done = (id, h) => { const re = new RegExp(`<div class="ext" data-x="${id}">[\\s\\S]*?</div>`); C.forEach(c => c.m.forEach(m => m.h = m.h.replace(re, `<div class="ext"><b>${h}</b></div>`))); const e = $(`.ext[data-x="${id}"]`); if (e) e.outerHTML = `<div class="ext"><b>${h}</b></div>` };
    /* Phân tích từ số liệu THẬT (dùng khi chưa kết nối được AI) */
    function myReport() {
        const bp = S.bp[S.bp.length - 1], w = S.bmi[S.bmi.length - 1], h = +S.h || 0;
        const lab = {}; S.lab.forEach(l => lab[l.k] = l);   // lấy lần đo mới nhất của từng loại
        let rows = ''; const notes = [];
        if (bp) {
            const st = bpSt(+bp[1], +bp[2]);
            rows += rw('heart', 'Huyết áp', +bp[1] + ' / ' + +bp[2], 'mmHg', st);
            notes.push(st[1] == 'r' ? 'Huyết áp đang ở mức cao (≥ 140/90 mmHg), nên đo lại và trao đổi với bác sĩ.' : 'Huyết áp gần nhất dưới ngưỡng cao 140/90 mmHg.');
        }
        if (w && h) {
            const b = +(w[1] / (h * h)).toFixed(1), st = bmiSt(b);
            rows += rw('bmi', 'BMI', fmt(b), '', st);
            notes.push(`BMI ${fmt(b)}: ${st[0].toLowerCase()} (bình thường 18,5 – 24,9).`);
        }
        Object.values(lab).forEach(l => {
            const chol = l.k == 'Cholesterol', st = chol ? (+l.v >= 5.2 ? ['Hơi cao', 'y'] : ['Bình thường', 'g']) : ['Đã ghi', 'n'];
            rows += rw(chol ? 'flask' : 'drop', esc(l.k), fmt(l.v), esc(l.u || ''), st);
            if (chol && +l.v >= 10) notes.push(`Cholesterol ${fmt(l.v)} mmol/L cao bất thường: hãy kiểm tra lại số đã nhập; nếu đúng với phiếu xét nghiệm thì nên đi khám sớm.`);
            else if (chol && +l.v >= 5.2) notes.push('Cholesterol cao hơn mức 5,2 mmol/L, nên theo dõi và điều chỉnh lối sống.');
        });
        if (!rows) return ['<p>Bạn chưa lưu chỉ số nào. Hãy nhập ở mục “Chỉ số sức khỏe” hoặc gửi cho mình, ví dụ “huyết áp 120/80”.</p>'];
        return [`<h4>${ic('chk')} Phân tích chỉ số mới nhất của bạn</h4><table class="tb">${rows}</table>`,
        `<div class="mint"><h4>${ic('spark')} Nhận định</h4><ul>${notes.map(n => `<li>${n}</li>`).join('')}</ul></div>`,
            '<p class="nt">Chế độ cục bộ (chưa kết nối AI), chỉ mang tính tham khảo, không thay thế bác sĩ.</p>'];
    }

    async function local(t, f, say) {
        if (f) return say(['<p>Chưa kết nối được AI nên mình chưa đọc được tệp đính kèm. Bạn thử lại sau nhé.</p>']);
        if (/phân tích|chỉ số/i.test(t) && !/\d/.test(t)) return say(myReport());
        const bp = t.match(/(\d{2,3})\s*\/\s*(\d{2,3})/), hr = t.match(/(\d{2,3})\s*(?:lần|nhịp|bpm)/i), w = t.match(/(\d{2,3}(?:[.,]\d)?)\s*kg/i); let h = null, a = t.match(/\b(\d)\s*m\s*(\d{2})\b/i); if (a) h = +(a[1] + '.' + a[2]); else if ((a = t.match(/(\d{3})\s*cm/i))) h = a[1] / 100;
        const out = [];
        if (bp) out.push('<p>Mình nhận thấy đây là dữ liệu huyết áp. Vui lòng kiểm tra lại trước khi lưu:</p>', ext({ k: 'bp', s: +bp[1], dia: +bp[2], hr: hr ? +hr[1] : 0 }));
        if (w) { const hh = h || S.h, ww = +w[1].replace(',', '.'); out.push(`<p>Mình đã tính BMI từ số liệu bạn cung cấp${h ? '' : ' (dùng chiều cao đã lưu)'}:</p>`, ext({ k: 'bmi', w: ww, h: hh, b: +(ww / (hh * hh)).toFixed(1) })) }
        if (out.length) { out.push('<p class="nt">Dữ liệu chỉ được lưu vào bảng theo dõi sau khi bạn xác nhận.</p>'); return say(out) }
        if (/thuốc/i.test(t)) return say(['<p>Mình không thể kê đơn hoặc hướng dẫn tự ý thay đổi thuốc. Hãy hỏi bác sĩ hoặc dược sĩ; bạn có thể gửi đơn thuốc để mình giúp tóm tắt thông tin.</p>', REP[2]]);
        const k = /chế độ ăn|ăn uống|dinh dưỡng|muối|mỡ/i.test(t) ? ['Dinh dưỡng', 'Ưu tiên rau xanh, cá, ngũ cốc nguyên hạt; giảm muối và đồ chiên rán.'] : /vận động|tập|thể dục|đi bộ/i.test(t) ? ['Vận động', 'Đi bộ nhanh 30 phút/ngày, 5 ngày/tuần, tăng dần cường độ.'] : null;
        if (k) { const dup = S.adv.some(a => a.t == k[1]); if (!dup) { S.adv.push({ c: k[0], t: k[1], s: 0, cr: day(), du: day(7) }); tab() } return say([`<h4>${ic('spark')} Gợi ý ${k[0].toLowerCase()}</h4><p>${k[1]}</p>`, dup ? '<p>Gợi ý này đã có sẵn trong tab “Lời khuyên”.</p>' : '<p>Mình đã thêm gợi ý này vào tab “Lời khuyên” để bạn theo dõi tiến độ.</p>', REP[2]]) }
        return say(['<p>Mình chưa thấy dữ liệu sức khỏe trong tin nhắn. Bạn có thể gửi: “huyết áp 145/92, nhịp tim 86 lần/phút”, “nặng 68 kg, cao 1m70”, hoặc tải kết quả xét nghiệm (PDF/ảnh).</p>'])
    }
    async function send(t) {
        t = (t == null ? $('#txt').value : t).trim(); const f = pend; if (!t && !f) return; $('#txt').value = ''; pend = null; $('#fp').innerHTML = ''; const c = conv(); if (c.auto) { c.t = (t || f.n).slice(0, 34); c.auto = 0; title() }
        const m = { r: 'u', h: esc(t) + (f ? chip(f.n, f.s, f.t) : ''), t: now(), x: t, f: !!f, fl: f && f.fl }; c.m.push(m); c.tm = m.t; $('#msgs').insertAdjacentHTML('beforeend', msg(m)); end(1); hist(); await reply(t, !!f, f && f.fl)
    }
    $('#send').onclick = () => send(); $('#txt').onkeydown = e => { if (e.key == 'Enter' && !e.isComposing) send() };
    document.querySelectorAll('#chips button').forEach(b => b.onclick = () => send(b.textContent.trim()));
    $('#msgs').onclick = async e => {
        const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a;
        if (a == 'cp') { try { await navigator.clipboard.writeText(b.closest('.bub').querySelector('.body').innerText); toast('Đã sao chép') } catch (x) { toast('Không thể sao chép') } }
        if (a == 'up' || a == 'dn') { b.parentNode.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); toast('Cảm ơn bạn đã đánh giá') }
        if (a == 'rg') { const u = conv().m.filter(m => m.r == 'u').pop(), am = conv().m.filter(m => m.r == 'a').pop(); if (u) reply(u.x || '', u.f, u.fl, !!am && /AI đã cập nhật bảng bên phải/.test(am.h)) }
        if (b.dataset.ok) { const x = X[b.dataset.ok]; if (!x) return toast('Dữ liệu chờ xác nhận đã hết hạn, hãy gửi lại'); if (x.k == 'bp') S.bp.push([short(), x.s, x.dia, x.hr || '–']); else if (x.k == 'lab') S.lab.push({ d: short(), k: x.n, v: x.v, u: x.u }); else { S.h = x.h; S.bmi.push([short(), x.w]) } done(b.dataset.ok, '✓ Đã xác nhận và lưu vào bảng theo dõi'); tab() }
        if (b.dataset.undo) { const id = b.dataset.undo, u = UNDO[id]; if (!u) { done(id, '✓ AI đã cập nhật bảng bên phải (đã lưu, không thể hoàn tác sau khi tải lại trang)'); return toast('Không thể hoàn tác sau khi tải lại trang') } u.forEach(f => f()); delete UNDO[id]; done(id, '↩ Đã hoàn tác thay đổi của AI'); save(); tab() }
        if (b.dataset.no) done(b.dataset.no, 'Đã bỏ qua dữ liệu này.')
    };
    $('#clip').onclick = () => $('#file').click();
    $('#file').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const pdf = f.type == 'application/pdf'; if (!pdf && !f.type.startsWith('image/')) return toast('Chỉ hỗ trợ hình ảnh hoặc PDF'); if (f.size > 10485760) return toast('File vượt quá 10 MB'); pend = { n: f.name, s: bytes(f.size), t: pdf ? 'PDF' : 'IMG', fl: f }; $('#fp').innerHTML = chip(pend.n, pend.s, pend.t, '<button class="ib" id="rm">✕</button>') };
    $('#fp').onclick = e => { if (e.target.id == 'rm') { pend = null; $('#fp').innerHTML = '' } };
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; $('#mic').onclick = () => { if (!SR) return toast('Trình duyệt chưa hỗ trợ nhận diện giọng nói'); const r = new SR(); r.lang = 'vi-VN'; r.onresult = e => { $('#txt').value += e.results[0][0].transcript }; r.start() };
    /* ===== Bảng phân tích bên phải ===== */
    function line(id, lb, sets, min, max) { const el = $('#' + id); if (!window.Chart || !el) return; if (ch[id]) ch[id].destroy(); ch[id] = new Chart(el, { type: 'line', data: { labels: lb, datasets: sets.map(s => ({ label: s[0], data: s[1], borderColor: s[2], backgroundColor: s[2] + '1f', pointBackgroundColor: s[2], tension: .3, fill: true, pointRadius: 3, borderWidth: 2 })) }, options: { maintainAspectRatio: false, scales: { y: { min: min, max: max } }, plugins: { legend: { position: 'right', labels: { usePointStyle: true, boxWidth: 8 } } } } }) }
    const mrow = (i, n, v, u, s) => `<div class="mr">${ic(i)}<span>${n}</span><span><b>${v}</b> <small>${u}</small></span><span class="bd ${s[1]}">${s[0]}</span></div>`;
    const sel = () => `<select class="sel" id="rng">${[7, 30, 90].map(n => `<option value="${n}" ${n == R ? 'selected' : ''}>${n} ngày</option>`).join('')}</select>`;
    const bmiNow = () => S.bmi.length ? +(S.bmi[S.bmi.length - 1][1] / (S.h * S.h)).toFixed(1) : 0, lastBp = () => S.bp[S.bp.length - 1] || ['–', '–', '–', '–'];
    const ST = ['Chưa thực hiện', 'Đang thực hiện', 'Hoàn thành'];
    const V = [() => {
        const l = lastBp(), b = bmiNow(); return `<div class="card ov"><div><b>Chỉ số tổng quan</b><div class="ring" title="Điểm minh họa (demo)"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--b)" stroke-width="9"/><circle cx="60" cy="60" r="52" fill="none" stroke="var(--g)" stroke-width="9" stroke-linecap="round" stroke-dasharray="248 327" transform="rotate(-90 60 60)"/></svg><div class="rt"><span><b>76</b>/100</span><em>Khá</em></div></div></div><div>${mrow('heart', 'Huyết áp', l[1] + ' / ' + l[2], 'mmHg', bpSt(l[1], l[2]))}${mrow('bmi', 'BMI', fmt(b), '', bmiSt(b))}${chol()}</div></div>
<div class="card"><div class="sh"><b>Diễn biến huyết áp</b>${sel()}</div><div class="cv"><canvas id="c1"></canvas></div></div>
<div class="mintc"><div class="sh"><b>${ic('spark')} Gợi ý hành động từ AI</b><small class="nt">Cập nhật: ${now()}, ${day()}</small></div>${S.adv.slice(0, 4).map((a, i) => `<div class="ad ${a.s == 2 ? 'done' : ''}"><span class="nb">${i + 1}</span><span style="flex:1">${a.t}</span><input type="checkbox" data-c="${i}" ${a.s == 2 ? 'checked' : ''}></div>`).join('')}</div>`
    },
    () => {
        const b = bmiNow(), s = bmiSt(b), w = (S.bmi[S.bmi.length - 1] || [0, 0])[1]; return `<div class="st"><div class="card"><small>Cân nặng</small><b>${fmt(w)}</b>kg</div><div class="card"><small>Chiều cao</small><b>${fmt(S.h)}</b>m</div><div class="card"><small>BMI</small><b>${fmt(b)}</b><span class="bd ${s[1]}">${s[0]}</span></div></div>
<div class="card"><div class="sh"><b>BMI theo thời gian</b>${sel()}</div><div class="cv"><canvas id="c2"></canvas></div></div>
<div class="card"><b>Lịch sử thay đổi cân nặng</b><table class="tb">${S.bmi.slice().reverse().map(r => `<tr><td>${r[0]}</td><td><b>${fmt(r[1])}</b> kg</td><td>BMI ${fmt((r[1] / (S.h * S.h)).toFixed(1))}</td></tr>`).join('')}</table></div>`
    },
    () => {
        const l = lastBp(); return `<div class="st"><div class="card"><small>Tâm thu</small><b>${l[1]}</b>mmHg</div><div class="card"><small>Tâm trương</small><b>${l[2]}</b>mmHg</div><div class="card"><small>Nhịp tim</small><b>${l[3]}</b>lần/phút</div></div>
<div class="card"><div class="sh"><b>Diễn biến huyết áp</b>${sel()}</div><div class="cv"><canvas id="c3"></canvas></div></div>
<div class="card"><b>Lịch sử các lần đo</b><table class="tb">${S.bp.slice().reverse().map(r => { const t = bpSt(r[1], r[2]); return `<tr><td>${r[0]}</td><td><b>${r[1]}/${r[2]}</b> mmHg</td><td>${r[3]} lần/phút</td><td><span class="bd ${t[1]}">${t[0]}</span></td></tr>` }).join('')}</table></div>`
    },
    () => ['Dinh dưỡng', 'Vận động', 'Theo dõi chỉ số', 'Tái khám'].map(c => { const l = S.adv.map((a, i) => [a, i]).filter(x => x[0].c == c); return l.length ? `<div class="card"><div class="sh"><b>${c}</b></div>${l.map(x => { const a = x[0], i = x[1]; return `<div class="ad ${a.s == 2 ? 'done' : ''}"><input type="checkbox" data-c="${i}" ${a.s == 2 ? 'checked' : ''}><span style="flex:1">${a.t}<br><small class="nt">Tạo: ${a.cr} · Cần làm trước: ${a.du}</small></span><button class="bd ${['n', 'y', 'g'][a.s]}" data-s="${i}">${ST[a.s]}</button></div>` }).join('')}</div>` : '' }).join('')];
    function tab(i) {
        save(); if (i != null) tb = i; document.querySelectorAll('.tabs button').forEach((b, j) => b.classList.toggle('on', j == tb)); $('#pb').innerHTML = V[tb]() + '<small class="nt">Dữ liệu demo giả lập – chỉ có giá trị minh họa.</small>';
        if (tb != 1 && tb != 3) { const d = S.bp.slice(-R), s = [['Huyết áp tâm thu', d.map(r => r[1]), '#e5322d'], ['Huyết áp tâm trương', d.map(r => r[2]), '#2f6fe4']]; if (tb == 2) s.push(['Nhịp tim', d.map(r => +r[3] || null), '#16a05a']); line(tb ? 'c3' : 'c1', d.map(r => r[0]), s, 50, 170) }
        if (tb == 1) { const d = S.bmi.slice(-R); line('c2', d.map(r => r[0]), [['BMI', d.map(r => +(r[1] / (S.h * S.h)).toFixed(1)), '#16a05a']], 15, 35) }
    }
    document.querySelectorAll('.tabs button').forEach((b, i) => b.onclick = () => tab(i));
    $('#rf').onclick = () => { tab(); toast('Đã làm mới dữ liệu') };
    $('#pb').onchange = e => { const t = e.target; if (t.id == 'rng') { R = +t.value; tab() } else if (t.dataset.c != null) { S.adv[t.dataset.c].s = t.checked ? 2 : 0; tab() } };
    $('#pb').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { const a = S.adv[b.dataset.s]; a.s = (a.s + 1) % 3; tab() } };
    /* ===== AI thật, trang menu, form hồ sơ ===== */
    const SYS = `Bạn là Health247 AI, trợ lý sức khỏe cá nhân. Trả lời MỌI câu hỏi của người dùng bằng tiếng Việt (nếu cuối tin nhắn yêu cầu ngôn ngữ khác thì trả lời hoàn toàn, kể cả tiêu đề và bảng, bằng ngôn ngữ đó), rõ ràng, dùng Markdown (tiêu đề ##, bảng, danh sách) khi phù hợp. Tuân theo kieuTraLoi trong dữ liệu (Ngắn gọn hoặc Chi tiết). Luôn đối chiếu với DỮ LIỆU NGƯỜI DÙNG (hồ sơ cá nhân, hồ sơ bệnh án, chỉ số, lịch sử điều trị, nhắc lịch, lời khuyên) khi liên quan. Không chẩn đoán chắc chắn, không kê đơn, không yêu cầu đổi hay ngừng thuốc; chỉ dùng khoảng tham chiếu có trong tài liệu hoặc nguồn rõ ràng; với dấu hiệu nghiêm trọng hãy khuyên đi khám. Nếu đọc được chỉ số mới từ tài liệu hoặc tin nhắn, thêm ở CUỐI câu trả lời đúng một dòng <data>JSON</data> dạng {"m":[{"k":"bp","s":145,"d":92,"hr":86},{"k":"wt","w":68,"h":1.7},{"k":"lab","n":"Cholesterol","v":5.8,"u":"mmol/L"}],"a":[{"c":"Dinh dưỡng","t":"..."}]} (c là Dinh dưỡng, Vận động, Theo dõi chỉ số hoặc Tái khám). Không có thì bỏ dòng này.
Khi nói về chỉ số, CHỈ dùng số liệu trong DỮ LIỆU NGƯỜI DÙNG, lấy lần đo mới nhất (phần tử cuối mảng) và không tự bịa số.
THAO TÁC DỮ LIỆU Ở BẢNG BÊN PHẢI: bạn được tự thêm, sửa, xóa các mục ở bảng bên phải của người dùng (Lời khuyên, Huyết áp, Cân nặng, Xét nghiệm) khi và CHỈ KHI người dùng yêu cầu rõ ràng, ví dụ "thêm cho mình 1 lời khuyên", "xóa lời khuyên số 2", "đánh dấu lời khuyên 1 là hoàn thành", "sửa lần đo huyết áp cuối thành 120/80". Để thực hiện, thêm ở CUỐI câu trả lời đúng một dòng <data>{"ops":[...]}</data>; ứng dụng sẽ tự áp dụng ngay các thao tác trong ops, không cần người dùng xác nhận (nếu cần cả "m" và "a" thì đặt chung trong cùng một dòng <data>).
Cú pháp mỗi thao tác, trong đó i là số thứ tự "stt" của mục trong DỮ LIỆU NGƯỜI DÙNG (bắt đầu từ 1):
- Lời khuyên: {"op":"add","on":"adv","c":"Dinh dưỡng","t":"nội dung"}; {"op":"update","on":"adv","i":2,"t":"nội dung mới","c":"Vận động","st":2}; {"op":"delete","on":"adv","i":2}. st là 0 (Chưa thực hiện), 1 (Đang thực hiện) hoặc 2 (Hoàn thành); khi sửa chỉ gửi các trường cần đổi.
- Huyết áp: {"op":"add","on":"bp","s":120,"d":80,"hr":70}; {"op":"update","on":"bp","i":3,"s":118,"d":78}; {"op":"delete","on":"bp","i":3}.
- Cân nặng: {"op":"add","on":"bmi","w":68,"h":1.7}; {"op":"update","on":"bmi","i":2,"w":67}; {"op":"delete","on":"bmi","i":2}.
- Xét nghiệm: {"op":"add","on":"lab","n":"Cholesterol","v":5.8,"u":"mmol/L"}; {"op":"update","on":"lab","i":1,"v":5.4}; {"op":"delete","on":"lab","i":1}.
Xóa nhiều mục: gửi từng thao tác delete theo stt hiện tại trong dữ liệu (không tự dịch số thứ tự), hoặc {"op":"delete","on":"adv","all":true} để xóa hết một loại. Khi người dùng nhờ thêm lời khuyên mà không nêu nội dung, hãy tự soạn 1 lời khuyên phù hợp với dữ liệu của họ và KHÔNG trùng với lời khuyên đã có. Nếu yêu cầu mơ hồ (không rõ mục nào) thì hỏi lại, đừng đoán.
QUY TẮC: chỉ nói "đã thêm/sửa/xóa" khi bạn thật sự gửi dòng <data> chứa thao tác đó. Không dùng bảng Markdown để giả vờ đã ghi dữ liệu; sau thao tác chỉ cần 1-2 câu xác nhận ngắn. Không thao tác khi người dùng chỉ hỏi thông tin.`;
    const today = () => new Date().toISOString().slice(0, 10), NT = '<p class="nt">Thông tin chỉ mang tính tham khảo, không thay thế bác sĩ.</p>';
    const ctx = () => JSON.stringify({ kieuTraLoi: S.set.ai || 'Ngắn gọn', hoSoCaNhan: (({ cccd, phone, email, addr, ...r }) => r)(S.me), hoSoBenhAn: S.rec, chiSo: { huyetAp: S.bp.map((r, i) => ({ stt: i + 1, ngay: r[0], tamThu: r[1], tamTruong: r[2], nhipTim: r[3] })), canNang: S.bmi.map((r, i) => ({ stt: i + 1, ngay: r[0], kg: r[1] })), chieuCaoM: S.h, xetNghiem: S.lab.map((l, i) => ({ stt: i + 1, ngay: l.d, ten: l.k, giaTri: l.v, donVi: l.u })) }, lichSuDieuTri: S.tx, nhacLich: S.rm, loiKhuyen: S.adv.map((a, i) => ({ stt: i + 1, loai: a.c, noiDung: a.t, trangThai: ST[a.s] })) });
    const chol = () => { const x = S.lab.filter(l => l.k == 'Cholesterol').pop(); return x ? mrow('flask', 'Cholesterol', fmt(x.v), x.u, x.v >= 5.2 ? ['Hơi cao', 'y'] : ['Bình thường', 'g']) : '' };
    const md = s => {
        let o = '', ul = 0, tb = 0; const inl = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/&lt;br\s*\/?&gt;/gi, '<br>'); t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
        for (const r of s.split('\n')) {
            const l = r.trim();
            if (/^\|.*\|$/.test(l)) { if (/^\|[\s:|-]+\|$/.test(l)) continue; const c = l.slice(1, -1).split('|').map(x => inl(x.trim())), h = tb ? 'td' : 'th'; if (!tb) { o += '<table class="tb">'; tb = 1 } o += '<tr>' + c.map(x => `<${h}>${x}</${h}>`).join('') + '</tr>'; continue }
            if (tb) { o += '</table>'; tb = 0 }
            if (/^([-*]|\d+\.) /.test(l)) { if (!ul) { o += '<ul>'; ul = 1 } o += '<li>' + inl(l.replace(/^([-*]|\d+\.) /, '')) + '</li>'; continue }
            if (ul) { o += '</ul>'; ul = 0 }
            if (/^#{1,4} /.test(l)) o += '<h4>' + inl(l.replace(/^#+ /, '')) + '</h4>'; else if (l) o += '<p>' + inl(l) + '</p>'
        }
        return o + (tb ? '</table>' : '') + (ul ? '</ul>' : '')
    };
    async function pdfText(f) { const L = window.pdfjsLib; if (!L) throw new Error('pdf'); L.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; const d = await L.getDocument({ data: await f.arrayBuffer() }).promise; let t = ''; for (let i = 1; i <= Math.min(d.numPages, 15); i++) { const p = await (await d.getPage(i)).getTextContent(); t += p.items.map(x => x.str).join(' ') + '\n' } return t }
    async function ask(t, fl) {
        if (fl && !(fl instanceof Blob)) fl = null; const c = conv(), q = t || 'Hãy đọc và phân tích tài liệu đính kèm.',
            his = c.m.slice(-9, -1).map(m => ({ role: m.r == 'u' ? 'user' : 'assistant', content: ((m.x != null ? m.x : m.h.replace(/<[^>]*>/g, ' ')) || '.').slice(0, 1500) }));
        if (AUTH) {
            let text = q, img = fl;
            if (fl && fl.type == 'application/pdf') {
                const s = (await pdfText(fl)).trim();
                if (!s) throw new Error('PDF này là bản quét, không đọc được chữ. Hãy gửi ảnh chụp.');
                text += '\n\n[Nội dung PDF "' + fl.name + '"]\n' + s.slice(0, 12000); img = null;
            }
            const fd = new FormData(); fd.append('message', text); fd.append('context', ctx()); fd.append('history', JSON.stringify(his)); if (img) fd.append('file', img);
            const r = await fetch('/api/chat', { method: 'POST', body: fd });
            if (!r.ok) throw new Error(await r.text() || 'Lỗi ' + r.status);
            return (await r.json()).text
        }
        const sm = await claude.use('sample'); if (!sm) throw new Error('ai'); let u = q, im = [];
        if (fl) { if (fl.type == 'application/pdf') u += '\n\n[Nội dung PDF "' + fl.name + '"]\n' + (await pdfText(fl)).slice(0, 20000); else if ((await sm.limits()).images) im = [fl] }
        const r = await sm([{ role: 'user', content: SYS + '\n\nDỮ LIỆU NGƯỜI DÙNG (JSON):\n' + ctx() }, { role: 'assistant', content: 'Đã nhận dữ liệu.' }].concat(his, [{ role: 'user', content: u }]), { images: im, cache: false }); return r.text
    }
    /* ===== AI tự thêm / sửa / xóa dữ liệu ở bảng bên phải (có nút Hoàn tác) ===== */
    const UNDO = {}, ADVC = ['Dinh dưỡng', 'Vận động', 'Theo dõi chỉ số', 'Tái khám'], OTAB = { lab: 0, bmi: 1, bp: 2, adv: 3 }, ONM = { adv: 'lời khuyên', bp: 'lần đo huyết áp', bmi: 'lần đo cân nặng', lab: 'kết quả xét nghiệm' };
    const CRUD = /(thêm|xóa|xoá|bỏ|sửa|cập nhật|đổi|chỉnh|đánh dấu).{0,40}(lời khuyên|gợi ý|huyết áp|cân nặng|bmi|xét nghiệm|cholesterol)|(lời khuyên|gợi ý|huyết áp|cân nặng|xét nghiệm).{0,40}(thêm|xóa|xoá|sửa|cập nhật|đánh dấu)/i;
    const nm = v => { v = typeof v == 'string' ? v.replace(',', '.').trim() : v; return v === '' || v == null ? NaN : +v }, inr = (v, a, b) => Number.isFinite(v) && v >= a && v <= b, clip = (t, n) => String(t == null ? '' : t).replace(/<[^>]*>/g, '').trim().slice(0, n);
    function applyOps(ops) {
        const L = { adv: S.adv, bp: S.bp, bmi: S.bmi, lab: S.lab }, base = {}, log = [], undo = [], skip = [], tabs = [];
        Object.keys(L).forEach(k => base[k] = L[k].slice());   // số thứ tự (stt) của AI luôn tính theo danh sách ban đầu
        const tgt = (on, o) => { const i = Math.floor(nm(o.i)); return i >= 1 && i <= base[on].length ? base[on][i - 1] : null };
        const nameOf = (on, x) => on == 'adv' ? 'lời khuyên “' + esc(clip(x.t, 60)) + '”' : on == 'bp' ? 'huyết áp ' + x[1] + '/' + x[2] + ' mmHg (' + esc(String(x[0])) + ')' : on == 'bmi' ? 'cân nặng ' + fmt(x[1]) + ' kg (' + esc(String(x[0])) + ')' : 'xét nghiệm ' + esc(String(x.k)) + ' ' + fmt(x.v) + ' ' + esc(String(x.u || '')) + ' (' + esc(String(x.d)) + ')';
        const put = (on, x) => { L[on].push(x); undo.push(() => { const i = L[on].indexOf(x); if (i >= 0) L[on].splice(i, 1) }); log.push('<b>Thêm</b> ' + nameOf(on, x)); tabs.push(OTAB[on]) };
        const rm = (on, x) => { const i = L[on].indexOf(x); if (i < 0) return false; L[on].splice(i, 1); undo.push(() => L[on].splice(Math.min(i, L[on].length), 0, x)); return true };
        const setH = h => { const h0 = S.h; S.h = h; undo.push(() => { S.h = h0 }) };
        (Array.isArray(ops) ? ops : []).slice(0, 20).forEach(o => {
            if (!o || typeof o != 'object') return;
            const op = String(o.op || '').toLowerCase(), on = String(o.on || '').toLowerCase();
            if (!L[on] || !['add', 'update', 'delete'].includes(op)) return skip.push('thao tác không hợp lệ');
            if (op == 'add') {
                if (on == 'adv') {
                    const t = clip(o.t, 300); if (!t) return skip.push('lời khuyên không có nội dung');
                    if (S.adv.some(a => String(a.t).trim().toLowerCase() == t.toLowerCase())) return skip.push('lời khuyên “' + esc(t.slice(0, 60)) + '” đã có sẵn');
                    put('adv', { c: ADVC.includes(o.c) ? o.c : 'Theo dõi chỉ số', t: t, s: 0, cr: day(), du: day(7) })
                } else if (on == 'bp') {
                    const s_ = nm(o.s), d = nm(o.d), hr = nm(o.hr); if (!inr(s_, 50, 260) || !inr(d, 30, 160) || s_ <= d) return skip.push('số đo huyết áp không hợp lệ');
                    put('bp', [short(), s_, d, inr(hr, 20, 250) ? hr : '–'])
                } else if (on == 'bmi') {
                    const w = nm(o.w), h = nm(o.h); if (!inr(w, 20, 300)) return skip.push('cân nặng không hợp lệ');
                    if (inr(h, .5, 2.5)) setH(h); put('bmi', [short(), w])
                } else {
                    const n = clip(o.n, 40), v = nm(o.v); if (!n || !Number.isFinite(v)) return skip.push('kết quả xét nghiệm không hợp lệ');
                    put('lab', { d: short(), k: n, v: v, u: clip(o.u, 20) })
                }
                return
            }
            if (op == 'update') {
                const x = tgt(on, o); if (!x || !L[on].includes(x)) return skip.push('không tìm thấy ' + ONM[on] + ' số ' + esc(String(o.i)));
                if (on == 'adv') {
                    const old = { c: x.c, t: x.t, s: x.s }, t = clip(o.t, 300), st = nm(o.st); let c = 0;
                    if (t) { x.t = t; c = 1 } if (ADVC.includes(o.c)) { x.c = o.c; c = 1 } if ([0, 1, 2].includes(st)) { x.s = st; c = 1 }
                    if (!c) return skip.push('không có nội dung nào để sửa'); undo.push(() => Object.assign(x, old))
                } else if (on == 'bp') {
                    const old = x.slice(), s_ = nm(o.s), d = nm(o.d), hr = nm(o.hr), ns = Number.isFinite(s_) ? s_ : x[1], nd = Number.isFinite(d) ? d : x[2];
                    if (!Number.isFinite(s_) && !Number.isFinite(d) && !Number.isFinite(hr)) return skip.push('không có nội dung nào để sửa');
                    if (!inr(ns, 50, 260) || !inr(nd, 30, 160) || ns <= nd) return skip.push('số đo huyết áp không hợp lệ');
                    x[1] = ns; x[2] = nd; if (inr(hr, 20, 250)) x[3] = hr; undo.push(() => x.splice(0, x.length, ...old))
                } else if (on == 'bmi') {
                    const old = x.slice(), w = nm(o.w), h = nm(o.h); if (!inr(w, 20, 300) && !inr(h, .5, 2.5)) return skip.push('không có nội dung nào để sửa');
                    if (inr(w, 20, 300)) { x[1] = w; undo.push(() => x.splice(0, x.length, ...old)) } if (inr(h, .5, 2.5)) setH(h)
                } else {
                    const old = Object.assign({}, x), n = clip(o.n, 40), v = nm(o.v), u = clip(o.u, 20); let c = 0;
                    if (n) { x.k = n; c = 1 } if (Number.isFinite(v)) { x.v = v; c = 1 } if (u) { x.u = u; c = 1 }
                    if (!c) return skip.push('không có nội dung nào để sửa'); undo.push(() => Object.assign(x, old))
                }
                log.push('<b>Sửa</b> ' + nameOf(on, x) + (on == 'adv' ? ' – ' + ST[x.s] : '')); tabs.push(OTAB[on]); return
            }
            if (o.all === true) { const xs = L[on].slice(); if (!xs.length) return skip.push('không có ' + ONM[on] + ' nào để xóa'); xs.forEach(x => rm(on, x)); log.push('<b>Xóa</b> toàn bộ ' + xs.length + ' ' + ONM[on]); tabs.push(OTAB[on]); return }
            const x = tgt(on, o); if (!x) return skip.push('không tìm thấy ' + ONM[on] + ' số ' + esc(String(o.i)));
            const t = nameOf(on, x); if (rm(on, x)) { log.push('<b>Xóa</b> ' + t); tabs.push(OTAB[on]) } else skip.push(ONM[on] + ' số ' + esc(String(o.i)) + ' đã được xóa trước đó')
        });
        let h = '';
        if (log.length) { const id = ++xid; UNDO[id] = undo.reverse(); h = `<div class="ext" data-x="${id}"><b>AI đã cập nhật bảng bên phải</b><ul>${log.map(x => '<li>' + x + '</li>').join('')}</ul><button data-undo="${id}">Hoàn tác</button></div>` }
        if (skip.length) h += '<p class="nt">Chưa thực hiện: ' + [...new Set(skip)].join('; ') + '.</p>';
        if (log.length) { save(); tab(tabs[0]); toast('AI đã cập nhật bảng bên phải') }
        return h
    }
    function parse(r, q, noOps) {
        const mm = r.match(/<data>([\s\S]*?)<\/data>/); let d = {}; try { d = JSON.parse(mm[1]) } catch (x) { }
        const parts = r.replace(/<data>[\s\S]*?(<\/data>|$)/, '').trim().split(/\n\s*\n/).filter(Boolean).map(md), m = d.m || [], a = d.a || [];
        m.forEach(x => { if (x.k == 'bp') parts.push(ext({ k: 'bp', s: +x.s, dia: +x.d, hr: +x.hr || 0 })); else if (x.k == 'wt') { const h = +x.h || S.h; parts.push(ext({ k: 'bmi', w: +x.w, h: h, b: +(x.w / (h * h)).toFixed(1) })) } else if (x.k == 'lab') parts.push(ext({ k: 'lab', n: String(x.n), v: +x.v, u: String(x.u || '') })) });
        let ops = (Array.isArray(d.ops) ? d.ops : []).concat((Array.isArray(a) ? a : []).filter(x => x && x.t).map(x => ({ op: 'add', on: 'adv', c: x.c, t: x.t })));
        if (noOps && ops.length) { parts.push('<p class="nt">Thao tác này đã được thực hiện ở lần trả lời trước nên mình không áp dụng lại.</p>'); ops = [] }
        if (ops.length) { let h; try { h = applyOps(ops) } catch (e) { h = '<p class="nt">Không thực hiện được thao tác trên bảng bên phải.</p>' } if (h) parts.push(h) }
        else if (!m.length && CRUD.test(q || '')) parts.push('<p class="nt">Lưu ý: chưa có thay đổi nào được ghi vào bảng bên phải. Bạn thử nói rõ hơn, ví dụ “xóa lời khuyên số 2” hoặc “thêm lời khuyên về giấc ngủ”.</p>');
        if (m.length) parts.push('<p class="nt">Chỉ số AI đọc được chỉ lưu vào bảng theo dõi sau khi bạn xác nhận.</p>');
        parts.push(NT); return parts
    }
    function reply(t, f, fl, noOps) { return say(ask(t, fl).then(r => parse(r, t, noOps)).catch(e => { toast(e.message || 'Chưa kết nối được AI'); return local(t, f, x => x) })) }
    const F = {
        rec: { t: 'Hồ sơ bệnh án', file: 1, f: [['title', 'Tiêu đề', 'text'], ['date', 'Ngày khám', 'date'], ['hosp', 'Cơ sở y tế', 'text'], ['type', 'Loại hồ sơ', 'select', RT], ['note', 'Ghi chú', 'area']], ln: r => `<b>${esc(r.title)}</b> · ${esc(r.type || '')} · ${r.date || ''}<br><small class="nt">${esc(r.hosp || '')}${r.note ? ' · ' + esc(r.note) : ''}${r.fn ? ' · 📎 ' + esc(r.fn) + (r.txt ? ' (AI đã đọc nội dung)' : '') : ''}</small>` },
        tx: { t: 'Lịch sử điều trị', f: [['date', 'Ngày', 'date'], ['title', 'Chẩn đoán / đợt điều trị', 'text'], ['doc', 'Bác sĩ / cơ sở điều trị', 'text'], ['note', 'Thuốc, phác đồ, kết quả', 'area']], ln: r => `<b>${esc(r.title)}</b> · ${r.date || ''}<br><small class="nt">${esc(r.doc || '')}${r.note ? ' · ' + esc(r.note) : ''}</small>` },
        rm: { t: 'Nhắc lịch', chk: 1, f: [['date', 'Ngày', 'date'], ['time', 'Giờ', 'time'], ['title', 'Nội dung nhắc (tái khám, uống thuốc, đo huyết áp...)', 'text']], ln: r => `<b>${esc(r.title)}</b><br><small class="nt">${r.date || ''} ${r.time || ''}</small>` }
    };
    const fm = (k, f, v, file) => `<form class="fm" data-k="${k}">${f.map(x => `<label>${x[1]}${x[2] == 'area' ? `<textarea name="${x[0]}">${esc(v[x[0]] || '')}</textarea>` : x[2] == 'select' ? `<select name="${x[0]}">${x[3].split(',').map(o => `<option ${v[x[0]] == o ? 'selected' : ''}>${o}</option>`).join('')}</select>` : `<input name="${x[0]}" type="${x[2]}" value="${esc(v[x[0]] || (x[2] == 'date' && k != 'me' ? today() : ''))}" ${x[0] == 'title' ? 'required' : ''}>`}</label>`).join('')}${file ? '<label>Đính kèm hồ sơ (PDF hoặc ảnh, tối đa 10 MB)<input type="file" name="file" accept="image/*,.pdf"></label>' : ''}<button class="go">Lưu</button></form>`;
    const sec = k => { const c = F[k], L = S[k]; return `<h3>${c.t}</h3>${fm(k, c.f, {}, c.file)}<div>${L.length ? L.slice().reverse().map(r => `<div class="li ${r.done ? 'done' : ''}">${c.chk ? `<input type="checkbox" data-d="${k}:${r.id}" ${r.done ? 'checked' : ''}>` : ''}<span style="flex:1">${c.ln(r)}</span><button data-x="${k}:${r.id}" title="Xóa">${ic('del')}</button></div>`).join('') : '<p class="nt">Chưa có mục nào. Hãy thêm mục đầu tiên bằng form phía trên.</p>'}</div>` };
    const metList = () => { const L = [].concat(S.bp.map(r => [r[0], 'Huyết áp', r[1] + '/' + r[2] + ' mmHg' + (r[3] != '–' ? ', ' + r[3] + ' lần/phút' : '')]), S.bmi.map(r => [r[0], 'Cân nặng', fmt(r[1]) + ' kg']), S.lab.map(r => [r.d, esc(r.k), fmt(r.v) + ' ' + esc(r.u)])); return `<table class="tb"><tr><th>Ngày</th><th>Chỉ số</th><th>Giá trị</th></tr>${L.reverse().slice(0, 40).map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>` };
    const PG = {
        home: () => { const l = lastBp(); return `<h3>Trang chủ</h3><p class="nt">AI đọc toàn bộ dữ liệu bên dưới để trả lời câu hỏi của bạn.</p><div class="st">${[['rec', 'Hồ sơ bệnh án'], ['tx', 'Điều trị'], ['rm', 'Nhắc lịch']].map(x => `<div class="card" data-go="${x[0]}" style="cursor:pointer"><b>${S[x[0]].length}</b>${x[1]}</div>`).join('')}</div><div class="card" style="margin:12px 0">Huyết áp gần nhất: <b>${l[1]}/${l[2]} mmHg</b> · BMI <b>${fmt(bmiNow())}</b></div><button class="go" data-go="chat">Trò chuyện với AI</button>` },
        met: () => `<h3>Chỉ số sức khỏe</h3><form class="fm" data-k="met"><label>Loại chỉ số<select name="k"><option value="bp">Huyết áp</option><option value="wt">Cân nặng (kg)</option><option value="ht">Chiều cao (cm)</option><option>Đường huyết</option><option>Cholesterol</option></select></label><label>Giá trị (tâm thu / kg / cm / mmol/L)<input name="v" type="number" step="any" required></label><label>Tâm trương (chỉ huyết áp)<input name="v2" type="number"></label><label>Nhịp tim (chỉ huyết áp)<input name="hr" type="number"></label><button class="go">Lưu chỉ số</button></form>${metList()}`,
        me: () => `<h3>Cá nhân hóa</h3><p class="nt">Thông tin này giúp AI trả lời đúng với bạn.</p>${fm('me', [['name', 'Tên hiển thị', 'text'], ['dob', 'Ngày sinh', 'date'], ['sex', 'Giới tính', 'select', 'Nam,Nữ,Khác'], ['hist', 'Tiền sử bệnh, dị ứng', 'area'], ['meds', 'Thuốc đang dùng', 'area']], S.me, 0)}`
    };
    /* =====================================================================
       HỒ SƠ BỆNH ÁN – GIAO DIỆN MỚI
       Dán nguyên khối này vào wwwroot/js/app.js, ngay PHÍA TRÊN dòng:  let CV='chat';
       (dùng lại S, sec(), bmiNow(), lastBp(), save(), toast()... có sẵn nên phải đặt sau chúng)
       ===================================================================== */
    Object.assign(P, { phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', mail: 'M3 6h18v12H3zM3 7l9 7 9-7', pin: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', id: 'M3 5h18v14H3zM7 10h4M7 14h4M14 9h4M14 13h4', ruler: 'M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2', img: 'M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4M9 9v.01', save: 'M5 3h12l4 4v14H5zM8 3v6h8V3M8 21v-7h8v7', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' });
    let PT = 0; // tab đang mở: 0..4
    const PFT = [['user', 'Thông tin cá nhân'], ['heart', 'Tiền sử bệnh'], ['chart', 'Thông tin sức khỏe'], ['file', 'Hồ sơ điều trị'], ['clip', 'Tài liệu đính kèm']],
        BLOOD = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const age = d => { const b = new Date(d), n = new Date(); if (!d || isNaN(b)) return '–'; let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--; return a < 0 ? '–' : a };
    const lab = k => { const x = S.lab.filter(l => l.k == k).pop(); return x ? fmt(x.v) + ' <small>' + esc(x.u || '') + '</small>' : '–' };
    // 1 ô nhập có icon: (icon, nhãn, name, giá trị, cột, thuộc tính html thêm)
    const pfi = (i, lb, nm, v, c, x) => `<label class="pfl ${c}">${lb}${x && x.includes('required') ? '<em class="rq">*</em>' : ''}<span class="pfi">${ic(i)}<input name="${nm}" value="${esc(String(v == null ? '' : v))}" ${x || ''}></span></label>`;

    function PF() {
        const m = S.me || {}, bd = document.body.dataset, av = bd.avatar, h = +(S.h * 100).toFixed(1) || '', w = S.bmi.length ? S.bmi[S.bmi.length - 1][1] : '',
            b = bmiNow(), bs = bmiSt(b), l = lastBp(), bp = bpSt(l[1], l[2]);
        const avb = AUTH ? `<label class="pfb pri">${ic('img')}Chọn ảnh<small>JPG, PNG, WebP · tối đa 2 MB</small><input type="file" id="pfile" accept="image/jpeg,image/png,image/webp" hidden></label>${av ? `<button type="button" class="pfb" id="pfdel">${ic('del')}Xóa ảnh</button>` : ''}` : '<p class="nt">Đăng nhập để đổi ảnh đại diện.</p>';
        return `<div class="hs" data-p="${PT}">
<div class="hh2"><span class="ib2">${ic('file')}</span><div><h2>Hồ sơ bệnh án</h2><p>Quản lý thông tin cá nhân, tiền sử bệnh và hồ sơ khám chữa bệnh</p></div></div>
<div class="pft">${PFT.map((t, i) => `<button type="button" data-pt="${i}" class="${i == PT ? 'on' : ''}">${ic(t[0])}${t[1]}</button>`).join('')}</div>

<form class="pff" data-k="pf">
<div class="tp tp0 pfc"><h3>${ic('user')} Thông tin cá nhân</h3><div class="pfg">
 <div>
  <b class="pfh">${ic('img')} Ảnh đại diện (4:6)</b>
  <div class="pfav"><div class="pfp">${av ? `<img src="${esc(av)}" alt="Ảnh đại diện">` : ic('user')}</div><div class="pfab">${avb}</div></div>
  <p class="nt pfcap">${ic('chk')} Ảnh hiển thị theo tỉ lệ 4:6 (Rộng : Cao = 2 : 3)</p>
  <div class="pfq"><b class="pfh">${ic('heart')} Thông tin nhanh</b>
   <div class="r"><span>${ic('cal')} Tuổi</span><b id="qa">${m.dob ? age(m.dob) + ' tuổi' : '–'}</b></div>
   <div class="r"><span>${ic('bmi')} BMI</span><b id="qb">${b ? fmt(b) : '–'}</b></div>
   <div class="r"><span>${ic('drop')} Nhóm máu</span><b id="qc">${esc(m.blood || '–')}</b></div></div>
 </div>
 <div class="pfr3">
  ${pfi('user', 'Họ và tên', 'name', m.name || bd.name, 'c6', 'required')}
  ${pfi('cal', 'Ngày sinh', 'dob', m.dob, 'c3', 'required type="date"')}
  <div class="pfl c3">Giới tính<em class="rq">*</em><div class="pfrd">${['Nam', 'Nữ', 'Khác'].map(x => `<label><input type="radio" name="sex" value="${x}" ${m.sex == x ? 'checked' : ''} required> ${x}</label>`).join('')}</div></div>
  ${pfi('id', 'Số CCCD/CMND', 'cccd', m.cccd, 'c6', 'inputmode="numeric" pattern="\\d{9}|\\d{12}" title="9 hoặc 12 chữ số"')}
  ${pfi('phone', 'Số điện thoại', 'phone', m.phone, 'c6', 'required type="tel" inputmode="tel" pattern="[0-9+ ]{9,15}" title="Số điện thoại không hợp lệ"')}
  ${pfi('mail', 'Email', 'email', m.email, 'c6', 'type="email"')}
  ${pfi('pin', 'Địa chỉ thường trú', 'addr', m.addr, 'c6')}
  ${pfi('ruler', 'Chiều cao (cm)', 'cm', h, 'c4', 'type="number" min="50" max="250" step="0.1"')}
  ${pfi('bmi', 'Cân nặng (kg)', 'kg', w, 'c4', 'type="number" min="10" max="300" step="0.1"')}
  <label class="pfl c4">Nhóm máu<span class="pfi">${ic('drop')}<select name="blood"><option value="">Chọn</option>${BLOOD.map(x => `<option ${m.blood == x ? 'selected' : ''}>${x}</option>`).join('')}</select></span></label>
  ${pfi('flask', 'Bệnh lý nền (nếu có)', 'chronic', m.chronic, 'c12', 'placeholder="Không có"')}
  <label class="pfl c12">Ghi chú khác<span class="pfi ta">${ic('pen')}<textarea name="note" placeholder="Nhập ghi chú bổ sung...">${esc(m.note || '')}</textarea></span></label>
 </div></div></div>

<div class="tp tp1 pfc"><h3>${ic('heart')} Tiền sử bệnh</h3><div class="pfr3">
 <label class="pfl c12">Tiền sử bệnh, dị ứng<span class="pfi ta">${ic('heart')}<textarea name="hist" rows="5">${esc(m.hist || '')}</textarea></span></label>
 <label class="pfl c12">Thuốc đang dùng<span class="pfi ta">${ic('flask')}<textarea name="meds" rows="4">${esc(m.meds || '')}</textarea></span></label>
</div></div>

<div class="tp tp2 pfc"><h3>${ic('chart')} Thông tin sức khỏe</h3><div class="st pfs">
 <div class="card"><small>Cân nặng</small><b>${w ? fmt(w) : '–'}</b>kg</div>
 <div class="card"><small>Chiều cao</small><b>${h ? fmt(h) : '–'}</b>cm</div>
 <div class="card"><small>BMI</small><b>${b ? fmt(b) : '–'}</b><span class="bd ${bs[1]}">${bs[0]}</span></div>
 <div class="card"><small>Huyết áp gần nhất</small><b>${l[1]}/${l[2]}</b>mmHg <span class="bd ${bp[1]}">${bp[0]}</span></div>
 <div class="card"><small>Đường huyết</small><b>${lab('Đường huyết')}</b></div>
 <div class="card"><small>Cholesterol</small><b>${lab('Cholesterol')}</b></div></div>
 <p class="nt" style="margin:10px 0">Cân nặng, chiều cao sửa ở tab Thông tin cá nhân. Huyết áp, đường huyết, cholesterol nhập ở mục Chỉ số sức khỏe.</p>
 <button type="button" class="go" data-go="met">Nhập chỉ số mới</button></div>

<div class="pfbar"><button type="button" class="pfb" id="pfrs">${ic('ref')} Làm mới</button><span class="sp"></span><button class="go">${ic('save')} Lưu thông tin</button><button type="button" class="pfb" id="pfpv">${ic('eye')} Xem trước</button></div>
</form>

<div class="tp tp3 tpx">${sec('tx')}</div>
<div class="tp tp4 tpx">${sec('rec')}</div>
<dialog id="pfdlg" class="pfd"></dialog>
</div>`}

    /* --- Lưu ảnh đại diện: dùng lại /Account/UpdateProfile và /Account/RemoveAvatar có sẵn --- */
    async function avPost(url, fd) {
        const t = $('[name=__RequestVerificationToken]'); if (!AUTH || !t) return toast('Cần đăng nhập để đổi ảnh');
        fd.append('__RequestVerificationToken', t.value); fd.append('name', document.body.dataset.name || '');
        try { const r = await fetch(url, { method: 'POST', body: fd }); if (!r.ok) throw 0; toast('Đã cập nhật ảnh đại diện'); setTimeout(() => location.reload(), 700) } catch (x) { toast('Không cập nhật được ảnh') }
    }
    function pfPreview() {
        const d = Object.fromEntries(new FormData($('.pff'))), dl = $('#pfdlg'),
            R = [['Họ và tên', d.name], ['Ngày sinh', (d.dob || '').split('-').reverse().join('/')], ['Giới tính', d.sex], ['CCCD/CMND', d.cccd], ['Số điện thoại', d.phone], ['Email', d.email], ['Địa chỉ thường trú', d.addr], ['Chiều cao', d.cm && d.cm + ' cm'], ['Cân nặng', d.kg && d.kg + ' kg'], ['Nhóm máu', d.blood], ['Bệnh lý nền', d.chronic], ['Tiền sử bệnh, dị ứng', d.hist], ['Thuốc đang dùng', d.meds], ['Ghi chú khác', d.note]];
        dl.innerHTML = `<h3>Xem trước hồ sơ</h3><table class="tb">${R.map(r => `<tr><td>${r[0]}</td><td>${esc(String(r[1] || '–'))}</td></tr>`).join('')}</table><button type="button" class="go">Đóng</button>`; dl.showModal()
    }
    const pfq = () => {
        const f = $('.pff'); if (!f) return; const d = Object.fromEntries(new FormData(f)), h = (+d.cm || 0) / 100, w = +d.kg || 0, b = h && w ? +(w / (h * h)).toFixed(1) : 0;
        $('#qa').textContent = d.dob ? age(d.dob) + ' tuổi' : '–'; $('#qb').textContent = b ? fmt(b) : '–'; $('#qc').textContent = d.blood || '–'
    };
    $('#pg').addEventListener('input', pfq);
    $('#pg').addEventListener('click', e => {
        const t = e.target.closest('[data-pt]');
        if (t) { PT = +t.dataset.pt; $('.hs').dataset.p = PT; document.querySelectorAll('[data-pt]').forEach(x => x.classList.toggle('on', x.dataset.pt == PT)); return }
        if (e.target.closest('#pfrs')) go('rec');                                  // Làm mới: nạp lại dữ liệu đã lưu
        else if (e.target.closest('#pfdel')) avPost('/Account/RemoveAvatar', new FormData());
        else if (e.target.closest('#pfpv')) pfPreview();
        else if (e.target.closest('#pfdlg button')) $('#pfdlg').close()
    });
    $('#pg').addEventListener('change', e => {
        if (e.target.id != 'pfile') return; const f = e.target.files[0]; e.target.value = ''; if (!f) return;
        if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return toast('Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP'); if (f.size > 2e6) return toast('Ảnh tối đa 2 MB');
        const fd = new FormData(); fd.append('avatar', f); avPost('/Account/UpdateProfile', fd)
    });

    /* =====================================================================
      CHỈ SỐ SỨC KHỎE – GIAO DIỆN MỚI
      Dán nguyên khối này vào wwwroot/js/app.js, ngay PHÍA TRÊN dòng:  let CV='chat';
      (đặt SAU khối "HỒ SƠ BỆNH ÁN – GIAO DIỆN MỚI"; dùng lại S, save(), tab(), go(), send()... có sẵn)
      Dữ liệu cũ giữ nguyên: huyết áp → S.bp, cân nặng → S.bmi, chiều cao → S.h,
      đường huyết / cholesterol / SpO2 / nhiệt độ → S.lab; giờ đo + ghi chú → S.me.mlog
      ===================================================================== */
    Object.assign(P, { pulse: 'M3 12h4l2-6 4 12 2-6h6', lung: 'M9 4v9c0 3-1 6-4 6 0 0-1-6 1-11 1-3 3-4 3-4zM15 4v9c0 3 1 6 4 6 0 0 1-6-1-11-1-3-3-4-3-4zM12 3v8', calc: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01', therm: 'M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0zM12 9v7', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2' });
    let MT = 0, MR = 7, MQ = '', MALL = 0;   // tab đang mở, số ngày xem biểu đồ, từ khóa tìm lịch sử, xem tất cả lịch sử
    const MTL = [['pen', 'Nhập chỉ số mới'], ['cal', 'Lịch sử chỉ số'], ['chart', 'Biểu đồ theo dõi'], ['spark', 'Đánh giá AI']];
    const mnum = v => v == null || v === '' ? NaN : +String(v).replace(',', '.');
    const mlab = k => S.lab.filter(l => l.k == k), mlast = k => { const a = mlab(k); return a.length ? a[a.length - 1] : null };
    const mlog = () => Array.isArray((S.me || {}).mlog) ? S.me.mlog : [];
    // Ngưỡng tham khảo cho từng chỉ số: [nhãn, màu r|y|g|n]
    const MS = {
        hr: h => !(h > 0) ? ['Chưa có', 'n'] : h < 60 ? ['Chậm', 'y'] : h > 100 ? ['Nhanh', 'y'] : ['Bình thường', 'g'],
        glu: v => v == null ? ['Chưa có', 'n'] : v < 3.9 ? ['Thấp', 'y'] : v < 6.1 ? ['Bình thường', 'g'] : v < 7 ? ['Hơi cao', 'y'] : ['Cao', 'r'],
        chol: v => v == null ? ['Chưa có', 'n'] : v >= 6.2 ? ['Cao', 'r'] : v >= 5.2 ? ['Hơi cao', 'y'] : ['Bình thường', 'g'],
        spo2: v => v == null ? ['Chưa có', 'n'] : v >= 95 ? ['Bình thường', 'g'] : v >= 90 ? ['Thấp', 'y'] : ['Rất thấp', 'r'],
        tmp: v => v == null ? ['Chưa có', 'n'] : v < 36 ? ['Thấp', 'y'] : v < 37.5 ? ['Bình thường', 'g'] : v <= 38 ? ['Sốt nhẹ', 'y'] : ['Sốt', 'r']
    };
    const mkSt = { 'Đường huyết': MS.glu, 'Cholesterol': MS.chol, 'SpO2': MS.spo2, 'Nhiệt độ': MS.tmp }, mkIc = { 'Đường huyết': 'drop', 'Cholesterol': 'flask', 'SpO2': 'lung', 'Nhiệt độ': 'therm' };
    // Giá trị mới nhất của mọi chỉ số
    function mcur() { const l = lastBp(); return { s: l[1], d: l[2], hr: +l[3] || 0, b: bmiNow(), glu: mlast('Đường huyết'), chol: mlast('Cholesterol'), spo: mlast('SpO2'), tmp: mlast('Nhiệt độ') } }
    // Trang Nhật ký cá nhân (diary.js)
    PG.nk = () => { Promise.resolve().then(() => window.h247Diary(S.set || (S.set = {}), save)); return '<div id="nk"></div>'; };
    // Trang Tiêu chí đánh giá (criteria.js)
    PG.tc = () => { const c = mcur(); return window.h247Criteria(c, mscore(c), mrows(c)); };
    // Dữ liệu cho màn hình chào (welcome.js)
    window.h247Cur = () => {
        const c = mcur(), s = typeof c.s == 'number', v = c.spo ? c.spo.v : null, t = n => String(n).replace('.', ',');
        return {
            bmi: c.b, bmiText: t(c.b), bp: s ? c.s + '/' + c.d : '', high: bpSt(c.s, c.d)[1] == 'r',
            items: [
                { label: 'Huyết áp', icon: 'heart', color: 'r', value: s ? c.s + ' / ' + c.d : '', unit: 'mmHg', status: bpSt(c.s, c.d) },
                { label: 'BMI', icon: 'bmi', color: 'b', value: c.b ? t(c.b) : '', unit: '', status: bmiSt(c.b) },
                { label: 'Nhịp tim', icon: 'pulse', color: 'r', value: c.hr || '', unit: 'nhịp/phút', status: MS.hr(c.hr) },
                { label: 'SpO₂', icon: 'drop', color: 'b', value: v == null ? '' : t(v), unit: '%', status: MS.spo2(v) }
            ]
        };
    };
    // Điểm minh họa (giống vòng tròn 76/100 cũ nhưng tính theo chỉ số đang có)
    // [khóa, trạng thái, điểm trừ khi vàng, điểm trừ khi đỏ] - dùng chung cho điểm tổng quan và trang Tiêu chí
    const mrows = c => [
        ['bp', bpSt(c.s, c.d), 8, 16], ['hr', MS.hr(c.hr), 6, 10], ['bmi', bmiSt(c.b), 6, 12],
        ['glu', MS.glu(c.glu && c.glu.v), 6, 12], ['chol', MS.chol(c.chol && c.chol.v), 8, 14],
        ['spo2', MS.spo2(c.spo && c.spo.v), 10, 16], ['tmp', MS.tmp(c.tmp && c.tmp.v), 6, 12]
    ];
    function mscore(c) {
        if (!(S.bp.length || S.bmi.length || S.lab.length)) return { v: null, l: 'Chưa có', k: 'n' };
        const pn = (st, r, y) => st[1] == 'r' ? r : st[1] == 'y' ? y : 0,
            p = mrows(c).reduce((s, [, st, y, r]) => s + pn(st, r, y), 0),
            v = Math.max(0, 100 - p); return { v: v, l: v >= 85 ? 'Tốt' : v >= 70 ? 'Khá' : v >= 55 ? 'Trung bình' : 'Cần chú ý', k: v >= 85 ? 'g' : v >= 70 ? 'b' : v >= 55 ? 'y' : 'r' }
    }
    // Nhận định nhanh theo ngưỡng tham khảo → [[màu, nội dung], ...]
    function mAssess(c) {
        const o = [], a = (k, t) => o.push([k, t]), bs = bpSt(c.s, c.d), bm = bmiSt(c.b), hs = MS.hr(c.hr), gs = MS.glu(c.glu && c.glu.v), cs = MS.chol(c.chol && c.chol.v), ss = MS.spo2(c.spo && c.spo.v), ts = MS.tmp(c.tmp && c.tmp.v);
        if (bs[1] == 'r') a('r', 'Huyết áp đang ở mức cao (≥ 140/90 mmHg).'); else if (bs[1] == 'g') a('g', 'Huyết áp trong ngưỡng bình thường (< 140/90 mmHg).');
        if (bm[1] == 'g') a('g', 'BMI trong ngưỡng bình thường (18,5 – 24,9).'); else if (c.b) a(bm[1], c.b < 18.5 ? 'BMI thấp (< 18,5), nên bổ sung dinh dưỡng và theo dõi cân nặng.' : c.b < 30 ? 'BMI ở mức thừa cân (25 – 29,9), nên điều chỉnh ăn uống và vận động.' : 'BMI ở mức béo phì (≥ 30), nên tham khảo ý kiến bác sĩ.');
        if (hs[0] == 'Chậm') a('y', 'Nhịp tim chậm (< 60 lần/phút), nên theo dõi thêm.'); else if (hs[0] == 'Nhanh') a('y', 'Nhịp tim nhanh (> 100 lần/phút), nên nghỉ ngơi và đo lại.');
        if (gs[0] == 'Thấp') a('y', 'Đường huyết thấp (< 3,9 mmol/L), nên đo lại và hỏi ý kiến bác sĩ.'); else if (gs[0] == 'Hơi cao') a('y', 'Đường huyết hơi cao (6,1 – 6,9 mmol/L), nên đo lại lúc đói và theo dõi.'); else if (gs[0] == 'Cao') a('r', 'Đường huyết cao (≥ 7,0 mmol/L), nên đi khám để được tư vấn.');
        if (cs[0] == 'Hơi cao') a('y', 'Cholesterol hơi cao, nên theo dõi và điều chỉnh chế độ ăn.'); else if (cs[0] == 'Cao') a('r', 'Cholesterol cao (≥ 6,2 mmol/L), nên đi khám để được tư vấn.');
        if (ss[0] == 'Thấp') a('y', 'SpO₂ hơi thấp (< 95%), nên nghỉ ngơi và đo lại.'); else if (ss[0] == 'Rất thấp') a('r', 'SpO₂ rất thấp (< 90%), nên đi khám ngay, nhất là khi khó thở.');
        if (ts[0] == 'Thấp') a('y', 'Nhiệt độ cơ thể thấp (< 36 °C), nên giữ ấm và đo lại.'); else if (ts[0] == 'Sốt nhẹ') a('y', 'Sốt nhẹ (37,5 – 38 °C), nên nghỉ ngơi, uống đủ nước và theo dõi.'); else if (ts[0] == 'Sốt') a('r', 'Sốt (> 38 °C), nên theo dõi sát và đi khám nếu kéo dài.');
        if (bs[1] == 'r') a('n', 'Nên đo lại huyết áp sau 5 – 10 phút khi nghỉ ngơi, tránh căng thẳng.');
        return o.length ? o : [['n', 'Chưa có dữ liệu. Hãy nhập chỉ số đầu tiên ở tab “Nhập chỉ số mới”.']]
    }

    /* ---- Gom lịch sử theo ngày đo (lấy từ S.bp, S.bmi, S.lab nên dữ liệu cũ vẫn hiện đủ) ---- */
    const mkey = d => { const m = /^(\d{1,2})\/(\d{1,2})/.exec(d || ''), n = new Date(); if (!m) return -1; const v = +m[2] * 100 + +m[1]; return v > (n.getMonth() + 1) * 100 + n.getDate() ? v - 1200 : v };
    function mGroups() {
        const g = {}, o = [], G = d => { d = String(d || '–'); return g[d] || (g[d] = { d: d, bp: [], w: [], lab: [] }, o.push(g[d]), g[d]) };
        S.bp.forEach(r => G(r[0]).bp.push(r)); S.bmi.forEach(r => G(r[0]).w.push(r)); S.lab.forEach(l => G(l.d).lab.push(l));
        const lg = mlog(); o.forEach(x => { const m = lg.filter(z => z.d == x.d); x.t = m.length ? m[m.length - 1].t : ''; x.n = m.map(z => z.n).filter(Boolean).join(' · ') });
        return o.sort((a, b) => mkey(a.d) - mkey(b.d))
    }
    const mchip = (i, n, v, st) => ({ h: `<span class="mch ${st[1]}">${ic(i)}<span>${n}: <b>${v}</b></span></span>`, p: n + ' ' + v });
    function mHist() {
        const q = MQ.trim().toLowerCase(), td = short(),
            L = mGroups().reverse().map(x => {
                const ch = [];
                x.bp.forEach(r => { ch.push(mchip('heart', 'Huyết áp', r[1] + '/' + r[2] + ' mmHg', bpSt(r[1], r[2]))); if (+r[3]) ch.push(mchip('pulse', 'Nhịp tim', r[3] + ' lần/phút', MS.hr(+r[3]))) });
                x.w.forEach(r => { const b = +(r[1] / (S.h * S.h)).toFixed(1); ch.push(mchip('bmi', 'Cân nặng', fmt(r[1]) + ' kg', ['', 'n'])); ch.push(mchip('calc', 'BMI', fmt(b), bmiSt(b))) });
                x.lab.forEach(l => { const k = String(l.k), f = mkSt[k]; ch.push(mchip(mkIc[k] || 'flask', k == 'SpO2' ? 'SpO₂' : esc(k), fmt(l.v) + ' ' + esc(String(l.u || '')), f ? f(+l.v) : ['', 'n'])) });
                const t = x.d == td ? 'Cập nhật chỉ số hôm nay' : x.bp.length && !x.w.length && !x.lab.length ? 'Kiểm tra huyết áp' : x.w.length && !x.bp.length && !x.lab.length ? 'Đo BMI và cân nặng' : 'Chỉ số ngày ' + x.d;
                return { x: x, t: t, ch: ch, s: (t + ' ' + x.d + ' ' + x.t + ' ' + x.n + ' ' + ch.map(c => c.p).join(' ')).toLowerCase() }
            }),
            F = L.filter(i => !q || i.s.includes(q)), sh = MALL || q ? F : F.slice(0, 6);
        return (sh.length ? sh.map(i => `<div class="mhi"><span class="mhic">${ic('cal')}</span><div class="mhb"><div class="mht"><b>${esc(i.t)}</b><span>${esc(i.x.d)}${i.x.t ? ' · ' + esc(i.x.t) : ''}</span></div><div class="mhch">${i.ch.map(c => c.h).join('')}</div>${i.x.n ? `<p class="nt mhn">${ic('pen')}<span>${esc(i.x.n)}</span></p>` : ''}</div></div>`).join('') : `<p class="nt">${q ? 'Không tìm thấy kết quả phù hợp.' : 'Chưa có chỉ số nào. Hãy nhập chỉ số đầu tiên ở tab “Nhập chỉ số mới”.'}</p>`)
            + (F.length > 6 && !q ? `<button type="button" class="mmore" id="mtall">${MALL ? 'Thu gọn' : 'Xem tất cả (' + F.length + ')'}</button>` : '')
    }

    /* ---- Biểu đồ ---- */
    const mdy = rows => { const m = new Map(); rows.forEach(r => m.set(r[0], r)); return [...m.values()].slice(-MR) };   // mỗi ngày lấy lần đo cuối
    const mlc = (id, t, k, col) => [id, t, () => { const d = mdy(mlab(k).map(l => [l.d, +l.v])); return d.length ? { lb: d.map(r => r[0]), sets: [[t.split(' (')[0], d.map(r => r[1]), col]] } : null }];
    const MCH = [
        ['mc1', 'Huyết áp &amp; nhịp tim', () => { const d = mdy(S.bp); return d.length ? { lb: d.map(r => r[0]), sets: [['Tâm thu', d.map(r => r[1]), '#e5322d'], ['Tâm trương', d.map(r => r[2]), '#2f6fe4'], ['Nhịp tim', d.map(r => +r[3] || null), '#16a05a']], sc: { suggestedMin: 40, suggestedMax: 170 } } : null }],
        ['mc2', 'Cân nặng (kg)', () => { const d = mdy(S.bmi); return d.length ? { lb: d.map(r => r[0]), sets: [['Cân nặng', d.map(r => +r[1]), '#2f6fe4']] } : null }],
        ['mc3', 'BMI', () => { const d = mdy(S.bmi); return d.length ? { lb: d.map(r => r[0]), sets: [['BMI', d.map(r => +(r[1] / (S.h * S.h)).toFixed(1)), '#16a05a']] } : null }],
        mlc('mc4', 'Đường huyết (mmol/L)', 'Đường huyết', '#e08a1f'), mlc('mc5', 'Cholesterol (mmol/L)', 'Cholesterol', '#8b5cf6'), mlc('mc6', 'SpO₂ (%)', 'SpO2', '#0ea5b7'), mlc('mc7', 'Nhiệt độ (°C)', 'Nhiệt độ', '#e5322d')];
    function mline(id, lb, sets, sc, leg) {
        const el = $('#' + id); if (!window.Chart || !el) return; if (ch[id]) ch[id].destroy();
        ch[id] = new Chart(el, { type: 'line', data: { labels: lb, datasets: sets.map(s => ({ label: s[0], data: s[1], borderColor: s[2], backgroundColor: s[2] + '1f', pointBackgroundColor: s[2], tension: .3, fill: sets.length == 1, pointRadius: 3, borderWidth: 2, spanGaps: true })) }, options: { maintainAspectRatio: false, scales: { y: sc || {} }, plugins: { legend: { display: !!leg, position: leg || 'bottom', labels: { usePointStyle: true, boxWidth: 8, boxHeight: 6 } } } } })
    }
    function mCharts() { MCH.forEach(x => { const o = x[2](); if (o && $('#' + x[0])) mline(x[0], o.lb, o.sets, o.sc, o.sets.length > 1 ? 'bottom' : '') }) }

    /* ---- Bảng bên phải ---- */
    const mrw = (i, n, v, u, st) => `<div class="mrw"><span class="mri ${st[1]}">${ic(i)}</span><span class="mrn">${n}</span><span class="mrv"><b>${v}</b> <small>${u}</small></span><span class="mb ${st[1]}">${st[0]}</span></div>`;
    const mrg = () => `<select class="msel" id="mtrg">${[7, 30, 90].map(n => `<option value="${n}" ${n == MR ? 'selected' : ''}>${n} ngày</option>`).join('')}</select>`;
    function mtPanel() {
        const p = $('#mpn'); if (!p) return; const c = mcur(), sc = mscore(c), gs = mGroups(), lg = gs[gs.length - 1], td = !!lg && lg.d == short(),
            ok = typeof c.s == 'number', dash = sc.v == null ? 0 : (sc.v / 100 * 326.7).toFixed(1), as = mAssess(c).slice(0, 5);
        p.innerHTML = `<div class="mcd"><div class="msh"><span class="msi">${ic('spark')}</span><b>${td ? 'Tổng quan chỉ số hôm nay' : 'Tổng quan chỉ số gần nhất'}</b></div>
<div class="mov"><div class="mrg k-${sc.k}" title="Điểm minh họa (demo)"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--b)" stroke-width="10"/><circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-dasharray="${dash} 327" transform="rotate(-90 60 60)"/></svg><div class="mrt"><span><b>${sc.v == null ? '–' : sc.v}</b>${sc.v == null ? '' : '/100'}</span><em>${sc.l}</em></div></div>
<div>${mrw('heart', 'Huyết áp', ok ? c.s + ' / ' + c.d : '–', 'mmHg', bpSt(c.s, c.d))}${mrw('pulse', 'Nhịp tim', c.hr || '–', 'lần/phút', MS.hr(c.hr))}${mrw('calc', 'BMI', c.b ? fmt(c.b) : '–', '', bmiSt(c.b))}${mrw('flask', 'Cholesterol', c.chol ? fmt(c.chol.v) : '–', c.chol ? esc(String(c.chol.u || '')) : 'mmol/L', MS.chol(c.chol && c.chol.v))}</div></div>
${lg && !td ? `<small class="nt">Lần cập nhật gần nhất: ${esc(lg.d)}${lg.t ? ' · ' + esc(lg.t) : ''}</small>` : ''}</div>
<div class="mcd"><div class="msh"><span class="msi">${ic('chart')}</span><b>Xu hướng chỉ số</b><span class="mif" title="Mỗi ngày lấy lần đo cuối cùng">${ic('info')}</span>${mrg()}</div><div class="mcv">${S.bp.length ? '<canvas id="mtc"></canvas>' : '<p class="nt mcn">Chưa có dữ liệu huyết áp</p>'}</div></div>
<div class="mcd mai"><div class="msh"><span class="msi">${ic('spark')}</span><b>Nhận định nhanh từ AI</b></div><div class="mab"><ul>${as.map(a => `<li class="${a[0]}">${ic('chk')}<span>${a[1]}</span></li>`).join('')}</ul><span class="mtbot big">🤖</span></div><small class="nt">Nhận định tự động theo ngưỡng tham khảo, không thay thế bác sĩ.</small></div>`;
        const d = mdy(S.bp); if (d.length) mline('mtc', d.map(r => r[0]), [['Tâm thu', d.map(r => r[1]), '#e5322d'], ['Tâm trương', d.map(r => r[2]), '#2f6fe4']], { suggestedMin: 50, suggestedMax: 170 }, 'right')
    }

    /* ---- Các tab ở khung giữa ---- */
    function MTF() {
        const c = mcur(), ph = v => typeof v == 'number' && v > 0 ? esc(fmt(v)) : '', pl = k => { const x = mlast(k); return x ? esc(fmt(x.v)) : '' },
            fx = (nm, p, x) => `<input class="mfx" name="${nm}" type="number" step="any" inputmode="decimal" placeholder="${p}" ${x || ''}>`,
            cd = (i, lb, rq, b, cl) => `<div class="mfc ${cl || ''}"><span class="mfi">${ic(i)}</span><div class="mfb"><b class="mfl">${lb}${rq ? '<em class="rq">*</em>' : ''}</b><div class="mfr">${b}</div></div></div>`,
            w = S.bmi.length ? S.bmi[S.bmi.length - 1][1] : '', h = +(S.h * 100).toFixed(1) || '';
        return `<form class="mtf" data-k="mt"><div class="mfm"><div class="mfh">${ic('heart')}<h3>Cập nhật chỉ số sức khỏe</h3><span class="sp"></span><span class="mpl">${ic('cal')}Ngày đo: <b>${day()}</b></span><span class="mpl t">${ic('clock')}<b>${now()}</b></span></div>
<div class="mfg">
${cd('heart', 'Huyết áp', 1, fx('s', ph(c.s), 'required min="50" max="260" aria-label="Huyết áp tâm thu"') + '<i>/</i>' + fx('d', ph(c.d), 'required min="30" max="160" aria-label="Huyết áp tâm trương"') + '<span class="mfu">mmHg</span>')}
${cd('pulse', 'Nhịp tim', 1, fx('hr', ph(c.hr), 'required min="30" max="220" aria-label="Nhịp tim"') + '<span class="mfu">lần/phút</span>')}
${cd('bmi', 'Cân nặng', 1, fx('kg', ph(+w), 'required min="10" max="300" aria-label="Cân nặng"') + '<span class="mfu">kg</span>')}
${cd('ruler', 'Chiều cao', 1, fx('cm', '', 'required min="50" max="250" aria-label="Chiều cao" value="' + h + '"') + '<span class="mfu">cm</span>')}
${cd('calc', 'BMI <small>(tự động)</small>', 0, '<div class="mbv"><span id="mbmi">–</span><span class="mb n" id="mbst">Chưa có</span></div>')}
${cd('drop', 'Đường huyết (Glucose)', 0, fx('glu', pl('Đường huyết'), 'min="1" max="40" aria-label="Đường huyết"') + '<span class="mfu">mmol/L</span>')}
${cd('flask', 'Cholesterol toàn phần', 0, fx('chol', pl('Cholesterol'), 'min="1" max="20" aria-label="Cholesterol"') + '<span class="mfu">mmol/L</span>')}
${cd('lung', 'SpO₂ (độ bão hòa oxy)', 0, fx('spo2', pl('SpO2'), 'min="50" max="100" aria-label="SpO2"') + '<span class="mfu">%</span>')}
${cd('therm', 'Nhiệt độ cơ thể', 0, fx('tmp', pl('Nhiệt độ'), 'min="30" max="45" aria-label="Nhiệt độ cơ thể"') + '<span class="mfu">°C</span>')}
${cd('pen', 'Ghi chú <small>(tùy chọn)</small>', 0, '<textarea class="mfta" name="note" maxlength="300" rows="2" placeholder="Ví dụ: Đo buổi sáng, trước khi ăn."></textarea>')}
</div></div>
<div class="mbar"><button type="button" class="mbo" id="mtrs">${ic('ref')}Làm mới</button><span class="sp"></span><button class="mbp">${ic('save')}Lưu chỉ số</button></div></form>`
    }
    const MTHIS = () => `<div class="mhw"><div class="mfh">${ic('cal')}<h3>Lịch sử chỉ số</h3><span class="sp"></span><button type="button" class="mtic" id="mtnew" title="Nhập chỉ số mới">${ic('plus')}</button></div><div class="mhs">${ic('search')}<input id="mtq" placeholder="Tìm theo ngày, chỉ số hoặc ghi chú..." value="${esc(MQ)}"></div><div id="mhl">${mHist()}</div></div>`;
    const MTCH = () => `<div class="mhw"><div class="mfh">${ic('chart')}<h3>Biểu đồ theo dõi</h3><span class="sp"></span><select class="msel" id="mtrg2">${[7, 30, 90].map(n => `<option value="${n}" ${n == MR ? 'selected' : ''}>${n} ngày</option>`).join('')}</select></div><div class="mcg">${MCH.map(x => `<div class="mcd"><b class="mct">${x[1]}</b><div class="mcv">${x[2]() ? `<canvas id="${x[0]}"></canvas>` : '<p class="nt mcn">Chưa có dữ liệu</p>'}</div></div>`).join('')}</div></div>`;
    function MTAI() {
        const c = mcur(), V = (v, u) => v === '' || v == null ? '–' : `<b>${v}</b> <small>${u}</small>`,
            R = [['Huyết áp', typeof c.s == 'number' ? c.s + ' / ' + c.d : '', 'mmHg', bpSt(c.s, c.d), '< 140 / 90'], ['Nhịp tim', c.hr || '', 'lần/phút', MS.hr(c.hr), '60 – 100'], ['BMI', c.b ? fmt(c.b) : '', '', bmiSt(c.b), '18,5 – 24,9'],
            ['Đường huyết', c.glu ? fmt(c.glu.v) : '', 'mmol/L', MS.glu(c.glu && c.glu.v), '3,9 – 6,0'], ['Cholesterol', c.chol ? fmt(c.chol.v) : '', 'mmol/L', MS.chol(c.chol && c.chol.v), '< 5,2'], ['SpO₂', c.spo ? fmt(c.spo.v) : '', '%', MS.spo2(c.spo && c.spo.v), '≥ 95'], ['Nhiệt độ', c.tmp ? fmt(c.tmp.v) : '', '°C', MS.tmp(c.tmp && c.tmp.v), '36,0 – 37,4']];
        return `<div class="mhw"><div class="mfh">${ic('spark')}<h3>Đánh giá AI</h3></div>
<div class="mcd mai"><ul class="mal">${mAssess(c).map(a => `<li class="${a[0]}">${ic('chk')}<span>${a[1]}</span></li>`).join('')}</ul></div>
<table class="tb mtb"><tr><th>Chỉ số</th><th>Giá trị</th><th>Đánh giá</th><th>Ngưỡng</th></tr>${R.map(r => `<tr><td>${r[0]}</td><td>${V(r[1], r[2])}</td><td><span class="mb ${r[3][1]}">${r[3][0]}</span></td><td>${r[4]}</td></tr>`).join('')}</table>
<p class="nt">Ngưỡng chỉ mang tính tham khảo, không thay thế bác sĩ.</p>
<button type="button" class="mbp" id="mtai" style="margin-top:12px">${ic('spark')}Hỏi AI phân tích chi tiết</button></div>`
    }
    function MTH() {
        const bd = document.body.dataset, un = S.rm.filter(r => !r.done).length;
        return `<div class="mt" data-m="${MT}"><div class="mth"><span class="mtbot">🤖</span><div class="mtti"><h2>Chỉ số sức khỏe</h2><p>Cập nhật, theo dõi và phân tích các chỉ số sức khỏe của bạn</p></div><button type="button" class="mtib" data-go="rm" title="Nhắc lịch">${ic('bell')}${un ? '<i class="mtdot"></i>' : ''}</button><span class="mtu"><span class="av">${UAV}</span><b>${esc(bd.name || 'Khách')}</b></span></div>
<div class="mtt">${MTL.map((t, i) => `<button type="button" data-mtt="${i}" class="${i == MT ? 'on' : ''}">${ic(t[0])}${t[1]}</button>`).join('')}</div>
<div class="mtp mtp0">${MTF()}</div><div class="mtp mtp1">${MTHIS()}</div><div class="mtp mtp2">${MTCH()}</div><div class="mtp mtp3">${MTAI()}</div></div>`
    }

    /* ---- Gắn vào trang: PG.met thay cho trang Chỉ số cũ; bảng bên phải #mpn tự hiện khi đang ở trang này ---- */
    $('.panel').insertAdjacentHTML('beforeend', '<div id="mpn"></div>');
    const mPost = () => { mtPanel(); if (MT == 2) mCharts(); mbmi() };
    PG.met = () => { Promise.resolve().then(mPost); return MTH() };
    function mbmi() {
        const f = $('.mtf'); if (!f) return; const kg = mnum(f.elements.kg.value || f.elements.kg.placeholder), h = mnum(f.elements.cm.value) / 100, b = kg > 0 && h > 0 ? +(kg / (h * h)).toFixed(1) : 0, st = bmiSt(b);
        $('#mbmi').textContent = b ? fmt(b) : '–'; const e = $('#mbst'); e.textContent = st[0]; e.className = 'mb ' + st[1]
    }
    function mtab(i) { MT = i; const m = $('.mt'); if (!m) return; m.dataset.m = i; m.querySelectorAll('[data-mtt]').forEach(b => b.classList.toggle('on', b.dataset.mtt == i)); if (i == 2) mCharts() }
    function mrange(v) { MR = +v; mtPanel(); const s = $('#mtrg2'); if (s) s.value = MR; if (MT == 2 && $('.mt')) mCharts() }
    $('#pg').addEventListener('click', e => {
        const t = e.target.closest('[data-mtt]'); if (t) return mtab(+t.dataset.mtt);
        if (e.target.closest('#mtnew')) return mtab(0);
        if (e.target.closest('#mtrs')) { const f = $('.mtf'); f.reset(); mbmi(); return toast('Đã làm mới biểu mẫu') }
        if (e.target.closest('#mtall')) { MALL = MALL ? 0 : 1; $('#mhl').innerHTML = mHist(); return }
        if (e.target.closest('#mtai')) { go('chat'); send('Hãy đánh giá chi tiết các chỉ số sức khỏe gần nhất của tôi và cho lời khuyên phù hợp.') }
    });
    $('#pg').addEventListener('input', e => { if (e.target.id == 'mtq') { MQ = e.target.value; $('#mhl').innerHTML = mHist(); return } if (e.target.closest('.mtf')) mbmi() });
    $('#pg').addEventListener('change', e => { if (e.target.id == 'mtrg2') mrange(e.target.value) });
    $('#mpn').addEventListener('change', e => { if (e.target.id == 'mtrg') mrange(e.target.value) });
    // Lưu: bắt ở giai đoạn capture để không đi vào trình xử lý submit chung ở dưới
    $('#pg').addEventListener('submit', e => {
        const f = e.target; if (!f.classList || !f.classList.contains('mtf')) return; e.preventDefault(); e.stopPropagation();
        const d = Object.fromEntries(new FormData(f)), n = k => mnum(d[k]), s = n('s'), dia = n('d'), hr = n('hr'), kg = n('kg'), cm = n('cm'), t = short();
        if (!(s > 0 && dia > 0 && hr > 0 && kg > 0 && cm > 0)) return toast('Vui lòng nhập đủ các mục có dấu *');
        if (s <= dia) return toast('Huyết áp tâm thu phải lớn hơn tâm trương');
        const w = S.bmi.length ? S.bmi[S.bmi.length - 1] : null, pl = (k, v, u) => { if (isNaN(v)) return; const x = mlast(k); if (x && x.d == t && +x.v == v) return; S.lab.push({ d: t, k: k, v: v, u: u }) };
        S.bp.push([t, s, dia, hr]);
        if (!w || w[0] != t || +w[1] != kg) S.bmi.push([t, kg]);
        S.h = +(cm / 100).toFixed(3);
        pl('Đường huyết', n('glu'), 'mmol/L'); pl('Cholesterol', n('chol'), 'mmol/L'); pl('SpO2', n('spo2'), '%'); pl('Nhiệt độ', n('tmp'), '°C');
        S.me = S.me || {}; S.me.mlog = mlog().concat([{ d: t, t: now(), n: String(d.note || '').trim().slice(0, 300) }]).slice(-100);
        save(); tab(); toast('Đã lưu chỉ số'); go(CV)
    }, true);

    /* ===== LỊCH SỬ KHÁM ===== */
    // Dữ liệu gốc vẫn ở S.tx {id,date,title,doc,note}; thông tin thêm lưu ở S.me.visit[id]
    const VK = ['Khám định kỳ', 'Khám chuyên khoa', 'Cấp cứu', 'Điều trị'];
    let VF = '', VH = '', VO = 1, VID = 0;
    const vx = id => ((S.me || {}).visit || {})[id] || {};
    const vd = d => d ? d.split('-').reverse().join('/') : '';
    const vplace = x => x.geo || [x.hosp, x.addr].filter(Boolean).join(', ');
    function VS() {
        const all = S.tx.map(r => Object.assign({}, vx(r.id), r));
        const hs = [...new Set(all.map(v => v.hosp).filter(Boolean))];
        const list = all.filter(v => (!VF || v.kind == VF) && (!VH || v.hosp == VH)).sort((a, b) => VO * String(b.date || '').localeCompare(a.date || ''));
        const v = list.find(x => x.id == VID) || list[0]; VID = v ? v.id : 0;
        return `<div class="vs"><div class="vs-head"><div><h2>Lịch sử khám</h2><p class="nt">Các lần khám, chẩn đoán, điều trị và đơn thuốc của bạn</p></div><button class="go" data-vadd>+ Thêm lần khám</button></div>
<div class="vs-tabs">${['', ...VK].map(k => `<button class="${k == VF ? 'on' : ''}" data-vf="${k}">${k || 'Tất cả lần khám'}</button>`).join('')}</div>
<div class="vs-grid"><div class="vs-box">
<div class="vs-filter"><select id="vsh"><option value="">Tất cả cơ sở y tế</option>${hs.map(h => `<option ${h == VH ? 'selected' : ''}>${esc(h)}</option>`).join('')}</select><select id="vso"><option value="1">Mới nhất</option><option value="-1" ${VO < 0 ? 'selected' : ''}>Cũ nhất</option></select></div>
${list.map(x => `<button class="vs-item ${x.id == VID ? 'on' : ''}" data-vid="${x.id}"><b>${esc(x.title)}</b><span>${esc(x.hosp || 'Chưa ghi cơ sở')}</span><small>${vd(x.date)}</small>${x.kind ? `<em>${esc(x.kind)}</em>` : ''}</button>`).join('') || '<p class="nt">Chưa có lần khám nào.</p>'}
</div>${v ? vDetail(v) + vMap(v) : '<div class="vs-box"><p class="nt">Bấm “Thêm lần khám” để bắt đầu.</p></div>'}</div>
<dialog id="vsdlg" class="vs-dlg"></dialog></div>`;
    }
    function vDetail(v) {
        const card = (t, b, c) => `<section class="vs-card ${c || ''}"><h4>${t}</h4>${b}</section>`;
        const rows = a => `<dl>${a.map(r => `<dt>${r[0]}</dt><dd>${r[1] ? esc(String(r[1])) : '–'}</dd>`).join('')}</dl>`;
        const ul = t => t ? `<ul>${t.split('\n').filter(s => s.trim()).map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : '<p class="nt">Chưa ghi.</p>';
        const rx = String(v.rx || '').split('\n').filter(s => s.trim()).map(s => s.split('|'));
        const docs = S.rec.filter(r => v.date && r.date == v.date);
        const bp = /^(\d+)\s*\/\s*(\d+)$/.exec(v.bp || ''), bs = bp ? bpSt(+bp[1], +bp[2]) : null;
        return `<div class="vs-box vs-main">
<div class="vs-head"><div><h3>${esc(v.title)}</h3><p>${esc(v.hosp || '')}</p><small class="nt">Ngày khám: ${vd(v.date)} ${esc(v.time || '')}</small></div><span><button class="vs-btn" data-vedit="${v.id}">Sửa</button> <button class="vs-btn red" data-vdel="${v.id}">Xóa</button></span></div>
<div class="vs-two">
${card('Thông tin khám', rows([['Bác sĩ khám', v.doc], ['Chuyên khoa', v.spec], ['Hình thức', v.kind]]))}
${card('Chỉ số tại thời điểm khám', rows([['Huyết áp', v.bp && v.bp + ' mmHg' + (bs ? ' (' + bs[0] + ')' : '')], ['Nhịp tim', v.hr && v.hr + ' lần/phút'], ['Cân nặng', v.kg && v.kg + ' kg']]))}
${card('Chẩn đoán của bác sĩ', ul(v.diag), 'blue')}
${card('Hướng điều trị', ul(v.note), 'mint')}
</div>
${card('Đơn thuốc', rx.length ? `<table class="tb"><tr><th>Tên thuốc</th><th>Liều dùng</th><th>Cách dùng</th><th>Thời gian</th></tr>${rx.map(r => `<tr>${[0, 1, 2, 3].map(i => `<td>${esc((r[i] || '').trim())}</td>`).join('')}</tr>`).join('')}</table>` : '<p class="nt">Chưa ghi đơn thuốc.</p>')}
${card('Tài liệu cùng ngày (từ Hồ sơ bệnh án)', docs.map(d => `<p><b>${esc(d.title)}</b> <small class="nt">${esc(d.fn || '')}</small></p>`).join('') || '<p class="nt">Không có tài liệu.</p>')}
</div>`;
    }
    function vMap(v) {
        const q = encodeURIComponent(vplace(v)), tel = String(v.phone || '').replace(/[^\d+]/g, '');
        return `<div class="vs-box"><h4>Vị trí cơ sở y tế</h4>${q ? `<iframe class="vs-map" title="Bản đồ" loading="lazy" src="https://www.google.com/maps?q=${q}&z=16&hl=vi&output=embed"></iframe>` : '<p class="nt">Bấm “Sửa” để thêm tên và địa chỉ cơ sở y tế.</p>'}
<p><b>${esc(v.hosp || '')}</b></p><p>${esc(v.addr || '')}</p><p>${esc(v.phone || '')}</p><p class="nt">${esc(v.hours || '')}</p>
${q ? `<div class="vs-act"><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">Chỉ đường</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Xem trên Google Maps</a>${tel ? `<a href="tel:${tel}">Gọi điện</a>` : ''}</div>` : ''}</div>`;
    }

    /* ===== BẢNG NHẬP ĐƠN THUỐC (vẫn lưu dạng "Tên | Liều | Cách dùng | Thời gian", mỗi dòng 1 thuốc) ===== */
    const RXH = ['Tên thuốc', 'Liều dùng', 'Cách dùng', 'Thời gian'], RXP = ['Tên + hàm lượng', '1 viên', 'Sau ăn sáng', '7 ngày'];
    const rxRow = c => `<tr>${RXH.map((h, i) => `<td><input aria-label="${h}" placeholder="${RXP[i]}" value="${esc((c[i] || '').trim())}"></td>`).join('')}<td><button type="button" class="vs-btn red" data-rxdel title="Xóa dòng">✕</button></td></tr>`;
    function vRx(text) {
        const rows = String(text || '').split('\n').filter(s => s.trim()).map(s => s.split('|'));
        return `<div class="full vs-rx"><b>Đơn thuốc</b><table><thead><tr>${RXH.map(h => `<th>${h}</th>`).join('')}<th></th></tr></thead><tbody>${(rows.length ? rows : [[]]).map(rxRow).join('')}</tbody></table><button type="button" class="vs-btn" data-rxadd>+ Thêm thuốc</button><textarea name="rx" hidden>${esc(text || '')}</textarea></div>`;
    }
    const rxSync = box => box.querySelector('[name=rx]').value = [...box.querySelectorAll('tbody tr')].map(tr => [...tr.querySelectorAll('input')].map(i => i.value.replace(/\|/g, '/').trim())).filter(c => c.some(Boolean)).map(c => c.join(' | ')).join('\n');
    $('#pg').addEventListener('input', e => { const box = e.target.closest('.vs-rx'); if (box) rxSync(box) });
    $('#pg').addEventListener('click', e => {
        const b = e.target.closest('[data-rxadd],[data-rxdel]'); if (!b) return;
        const box = b.closest('.vs-rx'), body = box.querySelector('tbody');
        if (b.dataset.rxadd != null) { body.insertAdjacentHTML('beforeend', rxRow([])); body.lastElementChild.querySelector('input').focus() }
        else { b.closest('tr').remove(); if (!body.children.length) body.innerHTML = rxRow([]) }
        rxSync(box);
    });

    function vForm(id) {
        const r = S.tx.find(x => x.id == id), v = r ? Object.assign({}, vx(id), r) : { date: today() };
        const i = (n, l, t, x) => `<label>${l}<input name="${n}" type="${t || 'text'}" value="${esc(String(v[n] || ''))}" ${x || ''}></label>`;
        const a = (n, l, p) => `<label class="full">${l}<textarea name="${n}" rows="3" placeholder="${p || ''}">${esc(v[n] || '')}</textarea></label>`;
        const d = $('#vsdlg');
        d.innerHTML = `<form data-k="vs"><h3>${r ? 'Sửa lần khám' : 'Thêm lần khám'}</h3><input type="hidden" name="id" value="${r ? r.id : ''}"><div class="vs-form">
${i('title', 'Tên lần khám', 'text', 'required')}<label>Hình thức<select name="kind">${VK.map(k => `<option ${k == v.kind ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
${i('date', 'Ngày khám', 'date', 'required')}${i('time', 'Giờ', 'time')}${i('doc', 'Bác sĩ khám')}${i('spec', 'Chuyên khoa')}
${i('hosp', 'Tên cơ sở y tế', 'text', 'required')}${i('addr', 'Địa chỉ')}${i('geo', 'Tọa độ (không bắt buộc)', 'text', 'placeholder="vĩ độ, kinh độ"')}${i('phone', 'Số điện thoại', 'tel')}${i('hours', 'Giờ làm việc')}
${i('bp', 'Huyết áp', 'text', 'placeholder="120/80"')}${i('hr', 'Nhịp tim', 'number')}${i('kg', 'Cân nặng (kg)', 'number', 'step="0.1"')}
${a('diag', 'Chẩn đoán', 'Mỗi dòng một ý')}${a('note', 'Hướng điều trị', 'Mỗi dòng một ý')}${vRx(v.rx)}
</div><button class="go">Lưu</button> <button type="button" class="vs-btn" data-vclose>Đóng</button></form>`;
        d.showModal();
    }
    $('#pg').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || !e.target.closest('.vs')) return;
        const s = b.dataset;
        if (s.vclose != null) return $('#vsdlg').close();
        if (s.vadd != null) return vForm();
        if (s.vedit) return vForm(s.vedit);
        if (s.vdel) { if (!confirm('Xóa lần khám này?')) return; S.tx = S.tx.filter(r => r.id != s.vdel); if (S.me.visit) delete S.me.visit[s.vdel]; save(); return go('tx') }
        if (s.vf != null) { VF = s.vf; return go('tx') }
        if (s.vid) { VID = s.vid; go('tx') }
    });
    $('#pg').addEventListener('change', e => { const t = e.target; if (t.id == 'vsh') { VH = t.value; go('tx') } if (t.id == 'vso') { VO = +t.value; go('tx') } });

    /* ===== LƯU CÁC FORM (khôi phục phần đã mất + lần khám) ===== */
    $('#pg').onsubmit = async e => {
        e.preventDefault(); const f = e.target, k = f.dataset.k, d = Object.fromEntries(new FormData(f));
        if (k == 'vs') {
            const { id, title, date, doc, note, ...more } = d, nidv = id ? +id : Date.now();
            const base = { id: nidv, title, date, doc, note }, at = S.tx.findIndex(r => r.id == nidv);
            if (at < 0) S.tx.push(base); else S.tx[at] = base;
            S.me = S.me || {}; S.me.visit = Object.assign({}, S.me.visit, { [nidv]: more });
            VID = nidv; VF = ''; VH = '';
        }
        else if (k == 'met') { const v = +d.v; if (d.k == 'bp') S.bp.push([short(), v, +d.v2 || 0, +d.hr || '–']); else if (d.k == 'wt') S.bmi.push([short(), v]); else if (d.k == 'ht') S.h = v > 3 ? v / 100 : v; else S.lab.push({ d: short(), k: d.k, v: v, u: 'mmol/L' }); tab() }
        else if (k == 'me') S.me = Object.assign(S.me || {}, d);
        else if (k == 'pf') { const cm = +d.cm, kg = +d.kg; delete d.cm; delete d.kg; S.me = Object.assign(S.me || {}, d); if (cm > 0) S.h = +(cm / 100).toFixed(3); const last = S.bmi.length ? +S.bmi[S.bmi.length - 1][1] : 0; if (kg > 0 && kg != last) S.bmi.push([short(), kg]); tab() }
        else if (F[k]) { const fl = d.file; delete d.file; const r = Object.assign({ id: Date.now() }, d); if (fl && fl.size) { if (fl.size > 10485760 || !(fl.type == 'application/pdf' || fl.type.startsWith('image/'))) return toast('Chỉ nhận PDF hoặc ảnh, tối đa 10 MB'); r.fn = fl.name; if (fl.type == 'application/pdf') { try { r.txt = (await pdfText(fl)).slice(0, 6000) } catch (x) { } } } S[k].push(r) }
        else return;
        save(); toast('Đã lưu'); go(CV);
    };

    /* ===== NHẮC LỊCH ===== */
    // Dữ liệu gốc vẫn ở S.rm {id,date,time,title,done}; thông tin thêm lưu ở S.me.remind[id]
    const NK = ['Uống thuốc', 'Tái khám', 'Đo chỉ số', 'Xét nghiệm', 'Khác'], NR = { once: 'Một lần', day: 'Hàng ngày', week: 'Hàng tuần', month: 'Hàng tháng' };
    const NI = { 'Uống thuốc': 'flask', 'Tái khám': 'cal', 'Đo chỉ số': 'heart', 'Xét nghiệm': 'drop', 'Khác': 'bell' };
    let NT_ = 'all', NE = 0, NA = 0;   // tab lọc, id đang sửa, xem tất cả
    const nx = id => Object.assign({ kind: 'Khác', level: 'Trung bình', rep: 'once', end: '', web: '' }, ((S.me || {}).remind || {})[id]);
    const niso = d => d.getFullYear() + '-' + dd(d.getMonth() + 1) + '-' + dd(d.getDate());
    // Lần nhắc kế tiếp tính từ mốc "from"; null nếu đã hết
    function nnext(r, from) {
        if (!r.date) return null;
        const [y, m, d] = r.date.split('-').map(Number), [h, mi] = (r.time || '08:00').split(':').map(Number), x = nx(r.id);
        for (let i = 0; i < 4000; i++) {
            let t;
            if (x.rep == 'month') t = new Date(y, m - 1 + i, Math.min(d, new Date(y, m + i, 0).getDate()), h, mi);
            else t = new Date(y, m - 1, d + i * (x.rep == 'week' ? 7 : 1), h, mi);
            if (x.end && niso(t) > x.end) return null;
            if (t >= from || x.rep == 'once') return t;
        }
        return null;
    }
    function nleft(t) {
        if (!t) return 'Đã kết thúc';
        const p = Math.ceil((t - Date.now()) / 6e4);
        if (p < 0) return 'Đã quá giờ';
        if (p < 1440) return `Còn ${p >= 60 ? Math.floor(p / 60) + ' giờ ' : ''}${p % 60} phút`;
        const n = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
        return n == 1 ? 'Ngày mai' : `Còn ${n} ngày`;
    }
    function nList() {
        const now_ = new Date(), f = r => NT_ == 'all' || (NT_ == 'other' ? !['Uống thuốc', 'Tái khám'].includes(nx(r.id).kind) : nx(r.id).kind == NT_);
        const l = S.rm.filter(f).map(r => ({ r, t: nnext(r, now_) })).sort((a, b) => (!!a.r.done - !!b.r.done) || ((a.t || 8e15) - (b.t || 8e15)));
        return (l.slice(0, NA ? l.length : 5).map(({ r, t }) => { const x = nx(r.id); return `<div class="nl-item ${r.done ? 'done' : ''}"><span class="nl-ic">${ic(NI[x.kind] || 'bell')}</span><div class="nl-info"><b>${esc(r.title)}</b><small>${NR[x.rep]}${x.rep == 'once' ? ' · ' + vd(r.date) : ''} · ${esc(r.time || '08:00')}${x.level == 'Cao' ? ' · <span class="hi">Quan trọng</span>' : ''}</small></div><span class="nl-left">${r.done ? 'Đã xong' : nleft(t)}</span><button data-ndone="${r.id}" title="Đánh dấu xong / mở lại">✓</button><button data-nedit="${r.id}" title="Sửa">${ic('pen')}</button><button data-ndel="${r.id}" title="Xóa">${ic('del')}</button></div>` }).join('') || '<p class="nt">Chưa có lịch nhắc nào.</p>') + (l.length > 5 ? `<button class="nl-more" data-nall>${NA ? 'Thu gọn' : 'Xem tất cả (' + l.length + ')'}</button>` : '');
    }
    function NL() {
        const r = S.rm.find(a => a.id == NE), v = r ? Object.assign(nx(r.id), r) : Object.assign(nx(0), { kind: NT_ == 'Tái khám' ? 'Tái khám' : 'Uống thuốc', date: niso(new Date()), time: '08:00', web: 'on' });
        const sel = (n, o) => `<select name="${n}">${o.map(([k, t]) => `<option value="${k}" ${v[n] == k ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
        const tabs = [['all', 'Danh sách nhắc lịch'], ['Uống thuốc', 'Nhắc uống thuốc'], ['Tái khám', 'Nhắc tái khám'], ['other', 'Nhắc khác']];
        return `<div class="nl"><div><h2>Nhắc lịch</h2><p class="nt">Quản lý và thiết lập các lịch nhắc quan trọng về sức khỏe</p></div>
<div class="nl-tabs"><button class="new" data-nnew>+ Tạo nhắc mới</button>${tabs.map(([k, t]) => `<button class="${NT_ == k ? 'on' : ''}" data-ntab="${k}">${t}</button>`).join('')}</div>
<div class="nl-grid"><form class="nl-box nl-form" data-k="nl"><h3 class="full">${r ? 'Sửa nhắc lịch' : 'Tạo nhắc lịch'}</h3>
<label class="full">Tiêu đề nhắc lịch *<input name="title" required maxlength="100" value="${esc(v.title || '')}" placeholder="Ví dụ: Uống thuốc, Tái khám, Đo huyết áp..."></label>
<label>Loại nhắc lịch *${sel('kind', NK.map(k => [k, k]))}</label><label>Mức độ quan trọng${sel('level', ['Thấp', 'Trung bình', 'Cao'].map(k => [k, k]))}</label>
<label>Ngày bắt đầu *<input type="date" name="date" required value="${esc(v.date || '')}"></label><label>Giờ nhắc *<input type="time" name="time" required value="${esc(v.time || '')}"></label>
<label>Tần suất lặp lại${sel('rep', Object.entries(NR))}</label><label>Ngày kết thúc (để trống: không giới hạn)<input type="date" name="end" value="${esc(v.end || '')}"></label>
<label class="full nl-sw">Gửi thông báo trên trình duyệt<input type="checkbox" name="web" ${v.web ? 'checked' : ''}></label>
<label class="full nl-sw off">Gửi thông báo qua email (chưa hỗ trợ)<input type="checkbox" disabled></label>
<button type="button" class="nl-reset" data-nnew>Đặt lại</button><button class="go">Lưu nhắc lịch</button></form>
<div class="nl-box"><h3>Lịch nhắc sắp tới</h3><div id="nll">${nList()}</div></div></div></div>`;
    }
    $('#pg').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || !b.closest('.nl')) return;
        const s = b.dataset;
        if (s.nnew != null) { NE = 0; return go('rm') }
        if (s.ntab) { NT_ = s.ntab; NA = 0; return go('rm') }
        if (s.nall != null) { NA = !NA; $('#nll').innerHTML = nList(); return }
        if (s.nedit) { NE = s.nedit; return go('rm') }
        if (s.ndone) { const r = S.rm.find(a => a.id == s.ndone); r.done = !r.done; save(); $('#nll').innerHTML = nList() }
        if (s.ndel && confirm('Xóa nhắc lịch này?')) { S.rm = S.rm.filter(a => a.id != s.ndel); if (S.me.remind) delete S.me.remind[s.ndel]; if (NE == s.ndel) NE = 0; save(); go('rm') }
    });
    $('#pg').addEventListener('submit', e => {
        if (e.target.dataset.k != 'nl') return; e.preventDefault();
        const { title, date, time, ...more } = Object.fromEntries(new FormData(e.target));
        if (more.end && more.end < date) return toast('Ngày kết thúc phải sau ngày bắt đầu');
        if (more.web && window.Notification && Notification.permission == 'default') Notification.requestPermission();
        const old = S.rm.find(a => a.id == NE), id = old ? old.id : Date.now();
        if (old) Object.assign(old, { title, date, time }); else S.rm.push({ id, title, date, time, done: false });
        S.me = S.me || {}; S.me.remind = Object.assign({}, S.me.remind, { [id]: more });
        NE = 0; NT_ = 'all'; save(); toast('Đã lưu nhắc lịch'); go('rm');
    });
    // Kiểm tra giờ nhắc mỗi 20 giây (chỉ chạy khi đang mở trang web)
    const nfired = new Set();
    setInterval(() => {
        const n = Date.now();
        S.rm.forEach(r => {
            if (r.done || !nx(r.id).web) return;
            const t = nnext(r, new Date(n - 6e4)), k = r.id + '@' + +t;
            if (!t || t > n || n - t > 6e4 || nfired.has(k)) return;
            nfired.add(k); toast('⏰ ' + r.title);
            if (window.Notification && Notification.permission == 'granted') new Notification('Health247 nhắc bạn', { body: r.title + ' · ' + (r.time || '') });
        });
        if ($('#nll')) $('#nll').innerHTML = nList();
    }, 20000);

    /* ===== TRANG CHỦ – GIAO DIỆN MỚI (chỉ đọc dữ liệu, không đổi logic) ===== */
    Object.assign(P, { folder: 'M3 6h6l2 2h10v11H3z', steth: 'M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', pill: 'M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7', cloud: 'M7 18a5 5 0 0 1-1-10 6 6 0 0 1 12 1 4 4 0 0 1 0 9M12 20v-8M9 15l3-3 3 3', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z' });
    let HT = 'bp';   // biểu đồ đang xem: bp | bmi | wt
    function hpChart() {
        const d = mdy(HT == 'bp' ? S.bp : S.bmi), box = $('#hpbox'); if (!box) return;
        if (!d.length) { box.innerHTML = '<p class="nt">Chưa có dữ liệu. Hãy ghi nhận chỉ số đầu tiên.</p>'; return }
        if (!$('#hpc')) box.innerHTML = '<canvas id="hpc"></canvas>';
        const sets = HT == 'bp' ? [['Huyết áp tối đa', d.map(r => r[1]), '#1d6fe8'], ['Huyết áp tối thiểu', d.map(r => r[2]), '#1fa855']]
            : HT == 'wt' ? [['Cân nặng (kg)', d.map(r => +r[1]), '#1d6fe8']] : [['BMI', d.map(r => +(r[1] / (S.h * S.h)).toFixed(1)), '#1fa855']];
        mline('hpc', d.map(r => r[0]), sets, HT == 'bp' ? { suggestedMin: 60, suggestedMax: 140 } : {}, 'right');
    }
    PG.home = () => {
        const l = lastBp(), name = (S.me || {}).name || document.body.dataset.name || 'bạn';
        const stat = (go_, i, v, lb, c) => `<button type="button" class="hp-stat" data-go="${go_}"><span class="hp-ic ${c}">${ic(i)}</span><span><b>${v}</b><small>${lb}</small></span></button>`;
        const quick = [['met', 'pulse', 'Ghi nhận chỉ số'], ['visit', 'file', 'Thêm hồ sơ khám'], ['recheck', 'cal', 'Đặt lịch tái khám'], ['med', 'pill', 'Nhắc uống thuốc'], ['file', 'cloud', 'Tải tài liệu (PDF/Ảnh)'], ['rep', 'chart', 'Xem báo cáo']];
        Promise.resolve().then(hpChart);
        return `<div class="hp"><header><h2>Trang chủ</h2><p>Tổng quan sức khỏe và các hoạt động của bạn hôm nay.</p></header>
<section class="hp-hero"><h3>Xin chào, ${esc(name)}! 👋</h3><p>Cùng <b>Health247</b> theo dõi, phân tích và chăm sóc sức khỏe mỗi ngày.</p></section>
<div class="hp-stats">${stat('rec', 'folder', S.rec.length, 'Hồ sơ bệnh án', '')}${stat('tx', 'steth', S.tx.length, 'Điều trị', 'g')}${stat('rm', 'cal', S.rm.length, 'Nhắc lịch', '')}${stat('met', 'heart', l[1] + '/' + l[2], 'Huyết áp gần nhất', 'g')}</div>
<section class="hp-cta"><div><h3>Trò chuyện với AI</h3><p>Hỏi đáp sức khỏe, phân tích chỉ số, tư vấn lối sống. Câu trả lời chỉ để tham khảo.</p><button type="button" data-go="chat">${ic('chat')}Bắt đầu trò chuyện</button></div></section>
<h4>${ic('bolt')} Tính năng nhanh</h4><div class="hp-quick">${quick.map(q => `<button type="button" data-hp="${q[0]}">${ic(q[1])}<span>${q[2]}</span></button>`).join('')}</div>
<section class="hp-card"><div class="hp-head"><h4>${ic('chart')} Xu hướng sức khỏe</h4><div class="hp-seg">${[['bp', 'Huyết áp'], ['bmi', 'BMI'], ['wt', 'Cân nặng']].map(x => `<button type="button" data-hp="${x[0]}" class="${HT == x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div></div><div class="hp-chart" id="hpbox"></div></section></div>`;
    };
    $('#pg').addEventListener('click', e => {
        const b = e.target.closest('[data-hp]'); if (!b) return; const a = b.dataset.hp;
        if (a == 'bp' || a == 'bmi' || a == 'wt') { HT = a; b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x == b)); return hpChart() }
        if (a == 'met' || a == 'rep') { MT = a == 'met' ? 0 : 2; return go('met') }
        if (a == 'visit') { go('tx'); return vForm() }
        if (a == 'recheck' || a == 'med') { NT_ = a == 'med' ? 'Uống thuốc' : 'Tái khám'; NE = 0; return go('rm') }
        if (a == 'file') { go('chat'); $('#file').click() }
    });

    let CV = 'chat'; //let cv chat 
    function go(v) { CV = v; document.querySelectorAll('.side nav a,.bot a').forEach(a => a.classList.toggle('on', a.dataset.v == (v == 'me' ? 'set' : v))); $('.chat').classList.toggle('pgv', v != 'chat'); $('#app').classList.toggle('wide', v == 'rec' || v == 'tx' || v == 'rm' || v == 'set' || v == 'nk' || v == 'tc'); if (v == 'chat') return draw(); $('#pg').innerHTML = v == 'rec' ? PF() : v == 'tx' ? VS() : v == 'rm' ? NL() : F[v] ? sec(v) : PG[v](); $('#app').classList.remove('pv') }
    document.querySelectorAll('.side nav a,.bot a').forEach(a => { if (a.dataset.v) a.onclick = () => go(a.dataset.v) });
    if (AUTH) {
        const d = document.body.dataset;

        $('.bot').insertAdjacentHTML(
            'afterbegin',
            '<a href="/Account/Profile" class="usr">' +
            '<span class="av">' + UAV + '</span>' +
            '<span class="tx">' + esc(d.name || '') + '</span>' +
            '</a>'
        );
    }
    $('#pg').onclick = e => {
        const b = e.target.closest('[data-x]'), c = e.target.dataset.d, n = e.target.closest('[data-go]');
        if (b) { const p = b.dataset.x.split(':'); S[p[0]] = S[p[0]].filter(r => r.id != p[1]); save(); go(CV) }
        else if (c) { const p = c.split(':'); S[p[0]].find(r => r.id == p[1]).done = e.target.checked; save(); go(CV) }
        else if (n) go(n.dataset.go)
    };
    const th = () => { const s = S.set || {}, r = document.documentElement; if (s.th) r.dataset.theme = s.th; else r.removeAttribute('data-theme'); r.style.setProperty('--g', s.color || '#1769e8') }; { const s = S.set || {}, r = document.documentElement; if (s.th) r.dataset.theme = s.th; else r.removeAttribute('data-theme'); r.style.setProperty('--g', s.color || '#1769e8') }; { const t = S.set && S.set.th; if (t) document.documentElement.dataset.theme = t; else document.documentElement.removeAttribute('data-theme') };
    const SM = () => { const lo = `${ic('out')}<span><b>Đăng xuất</b></span>${ic('chev')}`; return `<div class="sm"><div class="li" data-go="me">${ic('user')}<span><b>Cá nhân hóa</b><br><small class="nt">Thông tin giúp AI trả lời đúng với bạn</small></span>${ic('chev')}</div>${AUTH ? `<a class="li" href="/Account/Profile">${ic('set')}<span><b>Tài khoản</b><br><small class="nt">Ảnh đại diện, tên hiển thị, đổi mật khẩu</small></span>${ic('chev')}</a>` : ''}${AUTH ? `<a class="li out2" href="/Account/Logout">${lo}</a>` : `<div class="li out2" id="lo">${lo}</div>`}</div>` };
    document.head.insertAdjacentHTML('beforeend', `<style>
/* ===== Trang Cài đặt ===== */
.cai{display:grid;grid-template-columns:230px minmax(0,1fr);gap:14px;align-items:start}
.cai-h{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 18px;border-radius:16px;background:color-mix(in srgb,var(--g) 10%,var(--c))}
.cai-h img{height:90px}
.cai-n,.cai-c{background:var(--c);border:1px solid var(--b);border-radius:16px}
.cai-n{display:grid;gap:4px;padding:8px}
.cai-n button{display:flex;gap:10px;align-items:center;padding:10px;border:0;border-radius:10px;background:none;color:var(--t);font:inherit;text-align:left;cursor:pointer}
.cai-n small{display:block;color:var(--m)}
.cai-n .ic{width:22px;height:22px;flex:none}
.cai-n button:hover,.cai-n button.on{background:color-mix(in srgb,var(--g) 12%,transparent)}
.cai-n button.on{color:var(--g)}
.cai-m{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.cai-c{padding:16px}
.cai-c[hidden]{display:none}
.cai-c .nt{margin:2px 0 12px}
.cai-c select{display:block;width:100%;margin-top:6px}
.cai-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.cai-seg input{position:absolute;opacity:0}
.cai-seg span{display:block;padding:14px 4px;text-align:center;border:1px solid var(--b);border-radius:10px;cursor:pointer}
.cai-seg input:checked+span{border:2px solid var(--g);color:var(--g);font-weight:600}
.cai-seg input:focus-visible+span{outline:2px solid var(--g);outline-offset:2px}
.cai-col{display:flex;flex-wrap:wrap;gap:12px}
.cai-col input{appearance:none;width:32px;height:32px;margin:0;border-radius:50%;background:var(--sw);cursor:pointer}
.cai-col input:checked{box-shadow:0 0 0 3px var(--c),0 0 0 5px var(--sw)}
.cai-c .cai-del{background:#e5322d}
@media (max-width:800px){.cai{grid-template-columns:1fr}.cai-n{display:flex;overflow-x:auto}.cai-n button{white-space:nowrap}.cai-n small,.cai-h img{display:none}}
</style>`);
    PG.set = () => {
        const th = S.set.th || '', cl = S.set.color || '#1769e8', ai = S.set.ai || 'Ngắn gọn';
        const tabs = [['all', 'set', 'Tổng quan', 'Tất cả tùy chọn'], ['ui', 'home', 'Giao diện', 'Sáng tối, màu chủ đạo'], ['ai', 'chat', 'Trợ lý AI', 'Kiểu trả lời'], ['acc', 'user', 'Tài khoản', 'Cá nhân hóa, đăng xuất'], ['data', 'file', 'Dữ liệu', 'Xóa dữ liệu cá nhân']];
        const card = (g, t, d, body) => `<section class="cai-c" data-g="${g}"><h4>${t}</h4><p class="nt">${d}</p>${body}</section>`;
        return `<div class="cai"><header class="cai-h"><div><h3>Cài đặt</h3><p class="nt">Tùy chỉnh trải nghiệm, trợ lý AI và dữ liệu cá nhân của bạn.</p></div><img src="/images/home-robot.svg" alt=""></header>
<nav class="cai-n">${tabs.map((x, i) => `<button type="button" data-tab="${x[0]}" class="${i ? '' : 'on'}">${ic(x[1])}<span><b>${x[2]}</b><small>${x[3]}</small></span></button>`).join('')}
<button type="button" data-go="rm">${ic('bell')}<span><b>Nhắc lịch</b><small>Lịch nhắc sức khỏe</small></span></button></nav>
<div class="cai-m">
${card('ui', 'Giao diện', 'Chọn chế độ hiển thị.', `<div class="cai-seg">${[['light', 'Sáng'], ['dark', 'Tối'], ['', 'Theo hệ thống']].map(x => `<label><input type="radio" name="th" value="${x[0]}" ${th == x[0] ? 'checked' : ''}><span>${x[1]}</span></label>`).join('')}</div>`)}
${card('ui', 'Màu chủ đạo', 'Áp dụng cho nút và điểm nhấn.', `<div class="cai-col">${[['#1769e8', 'Xanh dương'], ['#10a971', 'Xanh lá'], ['#6d4aff', 'Tím'], ['#f08c1a', 'Cam'], ['#e5487a', 'Hồng']].map(x => `<input type="radio" name="color" value="${x[0]}" aria-label="${x[1]}" title="${x[1]}" style="--sw:${x[0]}" ${cl == x[0] ? 'checked' : ''}>`).join('')}</div>`)}
${card('ai', 'Trợ lý AI', 'Chọn độ dài câu trả lời.', `<label>Kiểu trả lời của AI<select id="ai">${['Ngắn gọn', 'Chi tiết'].map(x => `<option ${ai == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`)}
${card('acc', 'Tài khoản và cá nhân hóa', 'Quản lý thông tin của bạn.', SM())}
${card('data', 'Dữ liệu của tôi', 'Xóa chat, hồ sơ, chỉ số, điều trị và nhắc lịch của tài khoản này.', `<button class="go cai-del" id="rst">Xóa toàn bộ dữ liệu của tôi</button>`)}
</div></div>`;
    };
    $('#pg').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; document.querySelectorAll('#pg [data-tab]').forEach(x => x.classList.toggle('on', x == b)); document.querySelectorAll('#pg .cai-c').forEach(c => c.hidden = b.dataset.tab != 'all' && c.dataset.g != b.dataset.tab) });
    $('#pg').onchange = e => { const t = e.target; if (t.name == 'th') { S.set.th = t.value; th(); save() } if (t.name == 'color') { S.set.color = t.value; th(); save() } if (t.id == 'ai') { S.set.ai = t.value; save() } };
    /* ===== CÀI ĐẶT – GIAO DIỆN THEO MẪU ===== */
    Object.assign(P, {
        gear: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM10 2h4l.6 3 2 .9 2.6-1.700 2.8 2.800-1.700 2.600.9 2 3 .6v4l-3 .6-.9 2 1.700 2.600-2.800 2.800-2.600-1.700-2 .9-.6 3h-4l-.6-3-2-.9-2.600 1.700-2.800-2.800 1.700-2.600-.9-2-3-.6v-4l3-.6.9-2L2 7l2.800-2.800 2.600 1.700 2-.9z',
        sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',
        moon: 'M20 15A9 9 0 0 1 9 4a8.500 8.500 0 1 0 11 11z',
        mon: 'M3 4h18v12H3zM9 20h6M12 16v4',
        globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18',
        shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4',
        db: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0'
    });
    document.head.insertAdjacentHTML('beforeend', `<style>
#pg .sx{display:grid;grid-template-columns:290px minmax(0,1fr);gap:16px;align-items:start;font-size:17px;color:var(--t)}
#pg .sx h2{margin:0;font-size:28px}
#pg .sx h3{margin:0;font-size:26px;color:var(--t)}
#pg .sx h4{margin:0;font-size:19px;display:flex;align-items:center;gap:10px}
#pg .sx p{margin:3px 0;color:var(--m);font-size:15px}
.sx .ic{width:24px;height:24px;flex:none}
.sx-top{grid-column:1/-1;display:flex;gap:16px;align-items:center}
.sx-top>.ic{width:48px!important;height:48px!important;color:var(--g)}
.sx-nav,.sx-card{background:var(--c);border:1px solid var(--b);border-radius:18px;box-shadow:0 4px 16px #1c3c7810}
.sx-nav{display:grid;padding:8px}
.sx-nav button{display:flex;gap:14px;align-items:center;padding:14px;border:0;border-bottom:1px solid var(--b);border-radius:12px;background:none;color:var(--t);font:inherit;text-align:left;cursor:pointer}
.sx-nav button:last-child{border:0}
.sx-nav small{display:block;font-size:14px;color:var(--m)}
.sx-nav button:hover,.sx-nav button.on{background:color-mix(in srgb,var(--g) 13%,transparent)}
.sx-nav button.on b,.sx-nav button.on .ic{color:var(--g)}
.sx-main{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px}
.sx-main>*{grid-column:span 12;min-width:0}
.sx-main>[hidden]{display:none}
.sx-card{padding:18px}
.sx .s8{grid-column:span 8}.sx .s7{grid-column:span 7}.sx .s5{grid-column:span 5}.sx .s4{grid-column:span 4}
.sx-hero{display:flex;justify-content:space-between;align-items:center;min-height:120px;padding:0 24px;border-radius:18px;background:linear-gradient(100deg,color-mix(in srgb,var(--g) 7%,var(--c)),color-mix(in srgb,var(--g) 22%,var(--c)))}
.sx-hero img{height:140px}
.sx-look{display:flex;flex-wrap:wrap;gap:24px}
.sx-seg{display:flex;gap:10px;margin-top:12px}
.sx-seg label{position:relative;cursor:pointer}
.sx-seg input{position:absolute;opacity:0}
.sx-seg span{display:grid;justify-items:center;gap:6px;min-width:100px;padding:12px 10px;border:2px solid var(--b);border-radius:12px}
.sx-seg input:checked+span{border-color:var(--g);color:var(--g);background:color-mix(in srgb,var(--g) 8%,transparent)}
.sx-seg input:checked+span::after{content:'✓';position:absolute;top:-8px;right:-8px;width:22px;height:22px;border-radius:50%;background:var(--g);color:#fff;font-size:14px;text-align:center;line-height:22px}
.sx-seg input:focus-visible+span{outline:2px solid var(--g);outline-offset:2px}
.sx-col{display:flex;gap:10px;margin-top:22px}
.sx-col input{appearance:none;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:var(--sw);cursor:pointer}
.sx-col input:checked{box-shadow:0 0 0 3px var(--c),0 0 0 5px var(--sw)}
.sx-col input[type=color]{background:conic-gradient(red,#fc0,#0c6,#09f,#a3f,red)}
.sx-col input::-webkit-color-swatch-wrapper,.sx-col input::-webkit-color-swatch{opacity:0}
.sx select,.sx-fix{width:100%;box-sizing:border-box;margin-top:10px;padding:11px 14px;border:1px solid var(--b);border-radius:12px;background:var(--c);color:var(--t);font:inherit}
.sx-row{display:flex;gap:10px;align-items:center}
.sx-row select,.sx-row .sx-fix{flex:1}
.sx-play{width:46px;height:46px;margin-top:10px;border:0;border-radius:50%;background:color-mix(in srgb,var(--g) 14%,var(--c));color:var(--g);font-size:18px;cursor:pointer}
.sx-tools{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:12px}
.sx-tool{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1px solid var(--b);border-radius:14px}
.sx-tool>.ic{color:var(--g)}
.sx-tool div{flex:1}
.sx-line{display:flex;gap:12px;align-items:center;padding:12px 4px;border-bottom:1px solid var(--b)}
.sx-line:last-child{border:0}
.sx-line span{flex:1}
.sx-line .ic{color:var(--g)}
.sx-line small,.sx-tool small{color:var(--m);font-size:13px}
.sx-sw{appearance:none;flex:none;width:46px;height:26px;margin:0;border-radius:20px;background:#b8c1cf;cursor:pointer;position:relative}
.sx-sw::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s}
.sx-sw:checked{background:var(--g)}
.sx-sw:checked::after{left:23px}
.sx-sw:disabled{opacity:.5;cursor:not-allowed}
.sx-btn{margin:10px 10px 0 0;padding:11px 18px;border:1px solid var(--g);border-radius:12px;background:var(--c);color:var(--g);font:inherit;cursor:pointer}
.sx-btn.red{border-color:#e5322d;background:#e5322d;color:#fff}
@media (max-width:1200px){.sx .s8,.sx .s7,.sx .s5,.sx .s4{grid-column:span 12}}
@media (max-width:800px){#pg .sx{grid-template-columns:1fr}.sx-hero img{display:none}.sx-seg span{min-width:0}}
</style>`);

    PG.set = () => {
        const mode = S.set.th || '', cl = S.set.color || '#1769e8', ai = S.set.ai || 'Ngắn gọn';
        const nav = [['data-sec="all"', 'gear', 'Tổng quan', 'Giao diện, ngôn ngữ, hiển thị'], ['data-sec="ai"', 'spark', 'Trợ lý AI', 'Mô hình, giọng nói, công cụ AI'], ['data-go="me"', 'user', 'Cá nhân hóa', 'Thông tin cá nhân, sở thích'], ['data-sec="sec"', 'shield', 'Bảo mật & Quyền riêng tư', 'Tài khoản, mật khẩu'], ['data-soon', 'mon', 'Đồng bộ & Thiết bị', 'Đồng hồ, vòng đeo (chưa hỗ trợ)'], ['data-sec="data"', 'db', 'Dữ liệu & Sao lưu', 'Xuất, xóa dữ liệu'], ['data-sec="about"', 'info', 'Giới thiệu', 'Phiên bản, trợ giúp']];
        const card = (g, cls, icon, title, sub, body) => `<section class="sx-card ${cls}" data-g="${g}"><h4>${ic(icon)}${title}</h4><p>${sub}</p>${body}</section>`;
        const sw = (key, on, dis, label) => `<input type="checkbox" class="sx-sw" role="switch" aria-label="${label}" name="${key}" ${on ? 'checked' : ''} ${dis ? 'disabled' : ''}>`;
        const tool = (icon, title, sub, key) => `<div class="sx-tool">${ic(icon)}<div><b>${title}</b><br><small>${sub}</small></div>${sw(key, key && !S.set[key], !key, title)}</div>`;
        const line = (icon, title, note, on) => `<div class="sx-line">${ic(icon)}<span>${title} <small>(${note})</small></span>${sw('', on, true, title)}</div>`;
        const voices = window.speechSynthesis ? speechSynthesis.getVoices().filter(v => v.lang.startsWith('vi')) : [];
        return `<div class="sx">
<header class="sx-top">${ic('gear')}<div><h2>Cài đặt</h2><p>Tùy chỉnh trải nghiệm, mô hình AI, bảo mật và dữ liệu cá nhân của bạn.</p></div></header>
<nav class="sx-nav">${nav.map((x, i) => `<button type="button" ${x[0]} class="${i ? '' : 'on'}">${ic(x[1])}<span><b>${x[2]}</b><small>${x[3]}</small></span></button>`).join('')}</nav>
<div class="sx-main">
<div class="sx-hero" data-g="all"><div><h3>Tổng quan cài đặt</h3><p>Quản lý nhanh các tùy chọn quan trọng của Health247.</p></div><img src="/images/home-robot.svg" alt=""></div>
<section class="sx-card sx-look s8" data-g="all">
 <div><h4>${ic('moon')}Giao diện</h4><div class="sx-seg">${[['light', 'sun', 'Sáng'], ['dark', 'moon', 'Tối'], ['', 'mon', 'Theo hệ thống']].map(x => `<label><input type="radio" name="th" value="${x[0]}" ${mode == x[0] ? 'checked' : ''}><span>${ic(x[1])}${x[2]}</span></label>`).join('')}</div></div>
 <div><h4>Màu chủ đạo</h4><div class="sx-col">${['#1769e8', '#22c55e', '#5b3df5', '#f59331', '#ec4878'].map(c => `<input type="radio" name="color" value="${c}" aria-label="Màu ${c}" style="--sw:${c}" ${cl == c ? 'checked' : ''}>`).join('')}<input type="color" name="color" value="${cl}" title="Chọn màu khác"></div></div>
</section>
${card('all', 's4', 'globe', 'Ngôn ngữ', 'Hiện chỉ có tiếng Việt.', '<div class="sx-fix">🇻🇳 Tiếng Việt</div>')}
${card('all ai', 's7', 'spark', 'Trợ lý AI – Mô hình', 'Mô hình do máy chủ cấu hình.', `<div class="sx-fix">⚡ Groq</div><select id="ai" aria-label="Kiểu trả lời của AI">${['Ngắn gọn', 'Chi tiết'].map(x => `<option value="${x}" ${ai == x ? 'selected' : ''}>Kiểu trả lời: ${x}</option>`).join('')}</select>`)}
${card('all ai', 's5', 'mic', 'Giọng nói AI', 'Chọn giọng và nghe thử.', `<div class="sx-row"><select name="voice" aria-label="Giọng nói">${voices.length ? voices.map(v => `<option ${S.set.voice == v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option value="">Giọng tiếng Việt mặc định</option>'}</select><button type="button" class="sx-play" id="sxplay" aria-label="Nghe thử">▶</button></div>`)}
${card('all ai', '', 'spark', 'Công cụ AI nâng cao', 'Bật hoặc tắt các tính năng trong Health247.', `<div class="sx-tools">${tool('mic', 'AI Live Voice', 'Nhập câu hỏi bằng giọng nói', 'offMic')}${tool('img', 'Phân tích ảnh y tế', 'X-quang, kết quả xét nghiệm', 'offImg')}${tool('file', 'Đọc & tóm tắt PDF', 'Hồ sơ, toa thuốc, tài liệu', 'offPdf')}${tool('chart', 'Dự đoán nguy cơ', 'Chưa hỗ trợ', '')}</div>`)}
${card('all sec', '', 'shield', 'Bảo mật & Quyền riêng tư', 'Trạng thái bảo vệ dữ liệu.', line('shield', 'Xác thực hai lớp (2FA)', 'chưa hỗ trợ', false) + line('eye', 'Ẩn dữ liệu nhạy cảm trên màn hình chính', 'chưa hỗ trợ', false) + line('chat', 'Lưu lịch sử trò chuyện', AUTH ? 'luôn bật' : 'cần đăng nhập', AUTH))}
${card('sec', '', 'user', 'Tài khoản', 'Quản lý thông tin của bạn.', SM())}
${card('data', '', 'db', 'Dữ liệu & Sao lưu', 'Tải bản sao về máy, hoặc xóa chat, hồ sơ, chỉ số, điều trị và nhắc lịch.', '<button type="button" class="sx-btn" id="sxexp">Xuất dữ liệu (JSON)</button><button type="button" class="sx-btn red" id="rst">Xóa toàn bộ dữ liệu của tôi</button>')}
${card('about', '', 'info', 'Giới thiệu Health247', 'Trợ lý sức khỏe AI.', '<p>Thông tin từ AI chỉ để tham khảo, không thay thế bác sĩ.</p>')}
</div></div>`.replace(/data-g="(sec|data|about)"/g, 'data-g="$1" hidden');
    };

    $('#pg').onchange = e => {
        const t = e.target, n = t.name || '';
        if (n == 'th') { S.set.th = t.value; th() }
        else if (n == 'color') { S.set.color = t.value; th() }
        else if (t.id == 'ai') S.set.ai = t.value;
        else if (n == 'voice') S.set.voice = t.value;
        else if (n.startsWith('off')) S.set[n] = !t.checked;
        else return;
        save();
    };

    $('#pg').addEventListener('click', e => {
        const b = e.target.closest('[data-sec],[data-soon],#sxplay,#sxexp');
        if (!b) return;
        if (b.dataset.sec) {
            document.querySelectorAll('.sx-nav button').forEach(x => x.classList.toggle('on', x == b));
            document.querySelectorAll('.sx-main>*').forEach(c => c.hidden = !c.dataset.g.split(' ').includes(b.dataset.sec));
        } else if (b.dataset.soon != null) toast('Tính năng chưa được hỗ trợ');
        else if (b.id == 'sxplay') {
            if (!window.speechSynthesis) return toast('Trình duyệt chưa hỗ trợ đọc giọng nói');
            const u = new SpeechSynthesisUtterance('Xin chào, mình là trợ lý sức khỏe Health247.');
            u.lang = 'vi-VN';
            const v = speechSynthesis.getVoices().find(x => x.name == S.set.voice);
            if (v) u.voice = v;
            speechSynthesis.cancel(); speechSynthesis.speak(u);
        } else {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([JSON.stringify({ S: S, C: C }, null, 2)], { type: 'application/json' }));
            a.download = 'health247-du-lieu.json';
            a.click();
        }
    });

    // Công tắc công cụ AI: chặn trước khi tới logic cũ
    document.addEventListener('click', e => {
        if (S.set.offMic && e.target.closest('#mic')) { e.stopPropagation(); toast('Bạn đã tắt AI Live Voice trong Cài đặt') }
    }, true);
    document.addEventListener('change', e => {
        const f = e.target.id == 'file' && e.target.files[0];
        if (!f || !(f.type == 'application/pdf' ? S.set.offPdf : S.set.offImg)) return;
        e.stopPropagation(); e.target.value = '';
        toast('Bạn đã tắt công cụ này trong Cài đặt');
    }, true);

    /* ===== 50 NGÔN NGỮ KÈM QUỐC KỲ ===== */
    const LANGS = `vn:Tiếng Việt:tiếng Việt;gb:English:tiếng Anh;cn:简体中文:tiếng Trung giản thể;tw:繁體中文:tiếng Trung phồn thể;jp:日本語:tiếng Nhật;kr:한국어:tiếng Hàn;fr:Français:tiếng Pháp;de:Deutsch:tiếng Đức;es:Español:tiếng Tây Ban Nha;pt:Português:tiếng Bồ Đào Nha;it:Italiano:tiếng Ý;ru:Русский:tiếng Nga;sa:العربية:tiếng Ả Rập;in:हिन्दी:tiếng Hindi;bd:বাংলা:tiếng Bengal;pk:اردو:tiếng Urdu;id:Bahasa Indonesia:tiếng Indonesia;my:Bahasa Melayu:tiếng Mã Lai;th:ไทย:tiếng Thái;kh:ខ្មែរ:tiếng Khmer;la:ລາວ:tiếng Lào;mm:မြန်မာ:tiếng Miến Điện;ph:Filipino:tiếng Filipino;tr:Türkçe:tiếng Thổ Nhĩ Kỳ;ir:فارسی:tiếng Ba Tư;il:עברית:tiếng Do Thái;nl:Nederlands:tiếng Hà Lan;pl:Polski:tiếng Ba Lan;ua:Українська:tiếng Ukraina;cz:Čeština:tiếng Séc;sk:Slovenčina:tiếng Slovak;hu:Magyar:tiếng Hungary;ro:Română:tiếng Romania;bg:Български:tiếng Bulgaria;gr:Ελληνικά:tiếng Hy Lạp;se:Svenska:tiếng Thụy Điển;no:Norsk:tiếng Na Uy;dk:Dansk:tiếng Đan Mạch;fi:Suomi:tiếng Phần Lan;is:Íslenska:tiếng Iceland;rs:Српски:tiếng Serbia;hr:Hrvatski:tiếng Croatia;lt:Lietuvių:tiếng Litva;lv:Latviešu:tiếng Latvia;ee:Eesti:tiếng Estonia;ke:Kiswahili:tiếng Swahili;et:አማርኛ:tiếng Amhara;np:नेपाली:tiếng Nepal;lk:සිංහල:tiếng Sinhala;mn:Монгол:tiếng Mông Cổ`
        .split(';').map(x => x.split(':'));
    const langOf = c => LANGS.find(l => l[0] == c) || LANGS[0];
    const flag = l => `<img src="https://flagcdn.com/w40/${l[0]}.png" alt="" loading="lazy"><span>${l[1]}</span>`;

    document.head.insertAdjacentHTML('beforeend', `<style>
.sx-lang{position:relative;margin-top:10px}
.sx-lang summary,.sx-lang button{display:flex;align-items:center;gap:10px;cursor:pointer}
.sx-lang summary{padding:11px 14px;border:1px solid var(--b);border-radius:12px;list-style:none}
.sx-lang summary::after{content:'▾';margin-left:auto}
.sx-lang img{width:28px;height:19px;flex:none;object-fit:cover;border-radius:3px;box-shadow:0 0 0 1px #0002}
.sx-lang-box{position:absolute;z-index:20;left:0;right:0;margin-top:6px;padding:8px;background:var(--c);border:1px solid var(--b);border-radius:12px;box-shadow:0 10px 28px #0003}
.sx-lang input{width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid var(--b);border-radius:9px;background:var(--c);color:var(--t);font:inherit}
.sx-lang-list{max-height:280px;overflow:auto;margin-top:6px}
.sx-lang button{width:100%;padding:8px 10px;border:0;border-radius:8px;background:none;color:var(--t);font:inherit;text-align:left}
.sx-lang button:hover{background:color-mix(in srgb,var(--g) 13%,transparent)}
.sx-lang button[hidden]{display:none}
.sx-lang button small{margin-left:auto;color:var(--m);font-size:13px}
</style>`);

    const setGoc = PG.set;
    PG.set = () => setGoc()
        .replace('Hiện chỉ có tiếng Việt.', 'Ngôn ngữ AI dùng để trả lời.')
        .replace('<div class="sx-fix">🇻🇳 Tiếng Việt</div>', `<details class="sx-lang"><summary>${flag(langOf(S.set.lang))}</summary>
<div class="sx-lang-box"><input id="sxlq" placeholder="Tìm ngôn ngữ..." aria-label="Tìm ngôn ngữ">
<div class="sx-lang-list">${LANGS.map(l => `<button type="button" data-lang="${l[0]}">${flag(l)}<small>${l[2]}</small></button>`).join('')}</div></div></details>`);

    $('#pg').addEventListener('input', e => {
        if (e.target.id != 'sxlq') return;
        const q = e.target.value.trim().toLowerCase();
        document.querySelectorAll('[data-lang]').forEach(b => b.hidden = !b.textContent.toLowerCase().includes(q));
    });
    $('#pg').addEventListener('click', e => {
        const b = e.target.closest('[data-lang]');
        if (!b) return;
        S.set.lang = b.dataset.lang; save();
        const box = b.closest('details');
        box.querySelector('summary').innerHTML = flag(langOf(S.set.lang));
        box.open = false;
        toast('AI sẽ trả lời bằng ' + langOf(S.set.lang)[2]);
    });

    // Gửi kèm yêu cầu ngôn ngữ khi chat, không đổi logic chat cũ
    const fetchGoc = window.fetch;
    window.fetch = (url, opt) => {
        const c = S.set.lang;
        if (url === '/api/chat' && c && c != 'vn' && opt && opt.body instanceof FormData)
            opt.body.set('message', opt.body.get('message') + `\n\n(Hãy trả lời hoàn toàn bằng ${langOf(c)[2]}.)`);
        return fetchGoc(url, opt);
    };
    $('#pg').addEventListener('click', e => { const b = e.target; if (b.id != 'rst') return; if (!b.dataset.s) { b.dataset.s = 1; b.textContent = 'Bấm lần nữa để xác nhận xóa'; return } (AUTH ? fetch('/api/state', { method: 'DELETE' }) : Promise.resolve()).then(() => location.reload()) });
    $('#pg').addEventListener('click', e => { if (e.target.closest('#lo')) toast('Bản demo: chưa có đăng nhập thật') });
    (async () => { if (AUTH) { try { const r = await fetch('/api/state'), d = r.ok ? await r.json() : null; if (d && d.C && d.C.length) { C = d.C; Object.assign(S, d.S); nid = d.nid || nid; X = d.X || {}; xid = d.xid || 0; cur = C[0].id } else if (r.ok) { S.bp = []; S.bmi = []; S.lab = []; S.adv = []; C = []; newChat(); cur = C[0].id } } catch (e) { } } th(); hist(); title(); draw(); tab(0) })();
    /* ===== BỔ SUNG: điểm tổng quan chạy theo chỉ số ===== */
    const v0Cu = V[0], v1Cu = V[1], goCu = go, lineCu = line;
    V[0] = () => {
        const sc = mscore(mcur()), v = sc.v || 0;   // chưa có chỉ số thì 0
        return v0Cu()
            .replace('<b>76</b>/100', `<b>${v}</b>/100`)
            .replace('<em>Khá</em>', `<em>${sc.l}</em>`)
            .replace('stroke-dasharray="248 327"', `stroke-dasharray="${(v / 100 * 326.7).toFixed(1)} 327" opacity="${v ? 1 : 0}"`);
    };
    // Chưa nhập cân nặng: chiều cao cũng là 0, không lấy số mẫu 1,7 m
    V[1] = () => S.bmi.length ? v1Cu() : v1Cu().replace('<small>Chiều cao</small><b>1,7</b>', '<small>Chiều cao</small><b>0</b>');
    go = v => {
        goCu(v);
        if (S.bmi.length || S.h != 1.7) return;
        document.querySelectorAll('#pg input[name=cm]').forEach(e => e.value = '');
        const h = document.querySelector('#pg .pfs .card:nth-child(2) b'); if (h) h.textContent = '0';
    };
    // Chú thích biểu đồ nằm dưới để không bị cắt chữ
    line = (id, ...r) => { lineCu(id, ...r); const c = ch[id]; if (c) { c.options.plugins.legend.position = 'bottom'; c.update(); } };
    if (!AUTH) tab();
})();
/* ===== Ô "Loại hồ sơ" có biểu tượng =====
   Chỉ đổi phần nhìn: <select> cũ vẫn giữ giá trị và gửi form như trước */
(() => {
    const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
    const ICONS = {
        'Xét nghiệm': ['#1b7fe0', svg('<path fill="currentColor" stroke="none" d="M7.5 14h9l2.6 5.2a1 1 0 0 1-.9 1.500H5.800a1 1 0 0 1-.9-1.500z"/><path d="M8 3h8M9.5 3v6L4.600 18.800A1.500 1.500 0 0 0 6 21h12a1.500 1.500 0 0 0 1.400-2.200L14.500 9V3"/>')],
        'Chẩn đoán': ['#e5484d', svg('<path d="M12 20s-8.5-5-8.5-11A4.6 4.6 0 0 1 12 6.500 4.6 4.6 0 0 1 20.500 9c0 6-8.500 11-8.500 11z"/><path d="M3.500 12H8l2-3 3 6 2-3h5.500"/>')],
        'Đơn thuốc': ['#10a971', svg('<path d="M10 20a4.600 4.600 0 0 1-6-6l10-10a4.600 4.600 0 0 1 6 6z"/><path fill="currentColor" d="M9 9l6 6-5 5a4.600 4.600 0 0 1-6-6z"/>')]
    };
    const CAL = x => svg('<path d="M16 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v3M3 10h17M8 3v4M15 3v4M7 14h.01M11 14h.01M7 17.5h.01"/>' + x);
    Object.assign(ICONS, {
        'Một lần': ['#1d7bf2', CAL('<circle cx="17.5" cy="17.5" r="4.5"/><path d="M17.5 15.5v2l1.5 1"/>')],
        'Hàng ngày': ['#10a971', CAL('<circle cx="17.5" cy="17.5" r="2.5"/><path d="M17.5 12.5v.5M17.5 22v.5M12.5 17.5h.5M22 17.5h.5M14 14l.4.4M20.6 20.6l.4.4M14 21l.4-.4M20.6 14.4l.4-.4"/>')],
        'Hàng tuần': ['#7356e8', CAL('<path d="M13.5 13.5h8v8h-8zM15.5 17.5l1.5 1.5 2.5-3"/>')],
        'Hàng tháng': ['#f5761a', CAL('<circle cx="17.5" cy="17.5" r="5" fill="currentColor"/><path stroke="#fff" d="M17.5 15v2.5H20"/>')],
        'Thấp': ['#10a971', svg('<path d="M5 20v-5M12 20v-1M19 20v-1"/>')],
        'Trung bình': ['#f5761a', svg('<path d="M5 20v-5M12 20V10M19 20v-1"/>')],
        'Cao': ['#e5484d', svg('<path d="M5 20v-5M12 20V10M19 20V4"/>')],
        'Uống thuốc': ['#1d7bf2', svg('<path d="M10 20a4.6 4.6 0 0 1-6-6L14 4a4.6 4.6 0 0 1 6 6zM9 9l6 6"/>')],
        'Tái khám': ['#10a971', svg('<path d="M6 3v6a5 5 0 0 0 10 0V3M11 14v2a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>')],
        'Đo chỉ số': ['#e5484d', svg('<path d="M2 12h5l3-8 4 16 3-8h5"/>')]
    });
    const OTHER = ['#7375f5', svg('<path fill="currentColor" d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>')];

    const make = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };
    const icon = name => { const [color, pic] = ICONS[name] || OTHER, e = make('span', 'lh-ico', pic); e.style.color = color; return e; };
    const text = t => { const e = make('span', 'lh-txt'); e.textContent = t; return e; };

    const close = box => { box.lastChild.hidden = true; box.firstChild.setAttribute('aria-expanded', 'false'); };

    function dress(sel) {
        if (sel.dataset.lh) return;
        sel.dataset.lh = '1';
        sel.classList.add('lh-native');
        sel.tabIndex = -1;

        const box = make('div', 'lh-box'), btn = make('button', 'lh-btn'), list = make('div', 'lh-list');
        btn.type = 'button';
        btn.setAttribute('aria-haspopup', 'listbox');
        list.setAttribute('role', 'listbox');
        box.append(btn, list);
        close(box);
        sel.after(box);

        const show = () => {
            const now = sel.selectedOptions[0]?.text || '';
            btn.replaceChildren(icon(now), text(now), make('span', 'lh-arrow', svg('<path d="M6 9l6 6 6-6"/>')));
            [...list.children].forEach(o => o.setAttribute('aria-selected', o.dataset.v === sel.value));
        };

        [...sel.options].forEach(op => {
            const o = make('button', 'lh-opt');
            o.type = 'button';
            o.setAttribute('role', 'option');
            o.dataset.v = op.value;
            o.append(icon(op.text), text(op.text), make('span', 'lh-check', svg('<path d="M5 12l5 5 9-10"/>')));
            o.onclick = () => {
                sel.value = op.value;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
                show(); close(box); btn.focus();
            };
            list.append(o);
        });

        btn.onclick = () => {
            const open = list.hidden;
            list.hidden = !open;
            btn.setAttribute('aria-expanded', open);
            if (open) list.querySelector('[aria-selected="true"]')?.focus();
        };
        list.onclick = e => e.preventDefault();
        box.onkeydown = e => {
            if (e.key === 'Escape') { close(box); btn.focus(); }
            if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !list.hidden) {
                e.preventDefault();
                const all = [...list.children], i = all.indexOf(document.activeElement);
                all[(i + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length].focus();
            }
        };
        sel.form?.addEventListener('reset', () => setTimeout(show));
        show();
    }

    // Bấm ra ngoài thì đóng danh sách
    document.addEventListener('click', e => document.querySelectorAll('.lh-box').forEach(b => { if (!b.contains(e.target)) close(b); }));
    // Trang được vẽ lại bằng JS nên theo dõi để gắn lại
    const scan = () => document.querySelectorAll('form[data-k="rec"] select[name="type"], form[data-k="nl"] select').forEach(dress);
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    scan();
})();
/* ===== Menu tài khoản ở thanh bên ===== */
(() => {
    const usr = document.querySelector('.bot a.usr');
    if (!usr) return; // chỉ hiện khi đã đăng nhập

    const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    const CHEV = svg('M9 6l6 6-6 6');

    document.head.insertAdjacentHTML('beforeend', `<style>
.bot a.usr{display:flex;align-items:center;gap:10px}
.bot a.usr small{display:block;font-size:12px;opacity:.75;font-weight:400}
.bot a.usr .um-go{margin-left:auto;display:flex}
.um-go svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2}
.um{position:fixed;z-index:1000;width:280px;display:grid;gap:2px;padding:10px;border-radius:22px;background:#141b2e;color:#fff;box-shadow:0 12px 32px #0006}
.um[hidden]{display:none}
.um a,.um button{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;padding:11px 12px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer}
.um a:hover,.um button:hover,.um a:focus-visible,.um button:focus-visible{background:#ffffff1a}
.um svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.um span{flex:1}
.um hr{width:calc(100% - 20px);border:0;border-top:1px solid #ffffff26;margin:6px auto}
.um .um-av{flex:none;width:52px;height:52px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#2b3552;font-size:28px}
.um .um-av img{width:100%;height:100%;object-fit:cover}
.um-n b{display:block}
.um-n em{display:inline-block;margin-top:4px;padding:1px 12px;border-radius:20px;background:#3b63e0;font-size:12px;font-style:normal}
.um i{display:flex;padding:2px 12px;border-radius:20px;background:linear-gradient(90deg,#5b6cf0,#a35bf0)}
.um i svg{width:18px;height:18px}
</style>`);

    const av = usr.querySelector('.av').innerHTML;
    usr.querySelector('.tx').insertAdjacentHTML('beforeend', '<small>Tài khoản cá nhân</small>');
    usr.insertAdjacentHTML('beforeend', `<span class="tx um-go">${CHEV}</span>`);

    const menu = document.createElement('div');
    menu.className = 'um';
    menu.hidden = true;
    menu.innerHTML = `
<a href="/Account/Profile"><span class="um-av">${av}</span><span class="um-n"><b></b><em>Free</em></span>${CHEV}</a>
<hr>
<button type="button" data-um="up">${svg('M10 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4M17 5h4')}<span>Nâng cấp gói</span><i>${svg('M4 17L3 7l5 4 4-6 4 6 5-4-1 10zM5 20h14')}</i></button>
<button type="button" data-um="me">${svg('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 14c2 3 6 3 8 0M9 9h.01M15 9h.01')}<span>Cá nhân hóa</span></button>
<a href="/Account/Profile">${svg('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-8 15-8 16 0z')}<span>Hồ sơ</span></a>
<hr>
<button type="button" data-um="help">${svg('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 6l3 3M18 6l-3 3M6 18l3-3M18 18l-3-3')}<span>Trợ giúp</span>${CHEV}</button>
<a href="/Account/Logout">${svg('M10 4H5v16h5M15 8l4 4-4 4M19 12H9')}<span>Đăng xuất</span>${CHEV}</a>`;
    menu.querySelector('b').textContent = document.body.dataset.name || 'Tài khoản';
    document.body.append(menu);

    const close = () => { menu.hidden = true; usr.setAttribute('aria-expanded', 'false'); };
    const toast = m => {
        const t = document.querySelector('#toast');
        t.textContent = m; t.className = 'show';
        setTimeout(() => t.className = '', 2000);
    };

    usr.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        if (!menu.hidden) return close();
        menu.hidden = false;
        usr.setAttribute('aria-expanded', 'true');
        const r = usr.getBoundingClientRect(), w = menu.offsetWidth, side = r.right + 8 + w <= innerWidth;
        menu.style.left = (side ? r.right + 8 : Math.max(8, Math.min(r.left, innerWidth - w - 8))) + 'px';
        menu.style.bottom = Math.max(8, innerHeight - (side ? r.bottom : r.top - 8)) + 'px';
    });

    menu.addEventListener('click', e => {
        e.stopPropagation();
        const b = e.target.closest('[data-um]');
        if (!b) return;
        close();
        if (b.dataset.um === 'me') { // mở trang Cá nhân hóa bằng logic data-go có sẵn
            const t = document.createElement('i');
            t.dataset.go = 'me';
            document.querySelector('#pg').append(t);
            t.click();
            t.remove();
        } else toast('Tính năng đang được phát triển');
    });

    document.addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    addEventListener('resize', close);
})();
/* ===== DỊCH TOÀN BỘ GIAO DIỆN THEO NGÔN NGỮ ĐÃ CHỌN ===== */
(() => {
    const MAP = { vn: 'vi', gb: 'en', cn: 'zh-CN', tw: 'zh-TW', jp: 'ja', kr: 'ko', sa: 'ar', in: 'hi', bd: 'bn', pk: 'ur', my: 'ms', kh: 'km', la: 'lo', mm: 'my', ph: 'tl', ir: 'fa', il: 'iw', ua: 'uk', cz: 'cs', gr: 'el', se: 'sv', dk: 'da', rs: 'sr', ee: 'et', ke: 'sw', et: 'am', np: 'ne', lk: 'si' };

    // Chọn ngôn ngữ trong Cài đặt → ghi cookie rồi tải lại trang
    document.addEventListener('click', e => {
        const b = e.target.closest('[data-lang]');
        if (!b) return;
        const code = MAP[b.dataset.lang] || b.dataset.lang;
        document.cookie = code === 'vi'
            ? 'googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT'
            : `googtrans=/vi/${code};path=/`;
        setTimeout(() => location.reload(), 1200); // chờ lưu cài đặt xong
    });

    if (!/googtrans=\/vi\//.test(document.cookie)) return; // tiếng Việt: không tải Google Dịch

    document.documentElement.lang = 'vi';
    document.head.insertAdjacentHTML('beforeend', `<style>
body{top:0!important}
body>.skiptranslate,#goog-gt-tt,.goog-te-banner-frame{display:none!important}
.goog-text-highlight{background:none!important;box-shadow:none!important}
font{pointer-events:none;background:none!important;box-shadow:none!important}
</style>`);

    // Không dịch tin nhắn, lịch sử chat, tên người dùng và tên các ngôn ngữ
    const keep = () => {
        const giu = [...document.querySelectorAll('#ctl,.um-n b,.mtu b,.sx-lang,.brand b')];
        const ai = document.querySelector('.chat .ch > div > b'); // tên trợ lý bạn tự đặt
        if (ai && !ai.textContent.includes('Health247')) giu.push(ai);
        giu.forEach(el => { el.classList.add('notranslate'); el.setAttribute('translate', 'no'); });
    };
    keep();
    new MutationObserver(keep).observe(document.body, { childList: true, subtree: true });

    const name = document.querySelector('.bot .usr .tx')?.firstChild;
    if (name && name.nodeType === 3) {
        const s = document.createElement('span');
        s.className = 'notranslate';
        s.textContent = name.textContent;
        name.replaceWith(s);
    }

    document.body.insertAdjacentHTML('beforeend', '<div id="gt" hidden></div>');
    window.gtInit = () => new google.translate.TranslateElement({ pageLanguage: 'vi', autoDisplay: false }, 'gt');
    const sc = document.createElement('script');
    sc.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit';
    document.body.append(sc);
})();