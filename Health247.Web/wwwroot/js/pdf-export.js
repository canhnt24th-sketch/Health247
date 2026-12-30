// Xuất hồ sơ ra PDF kèm đánh giá AI (file riêng, không sửa logic cũ)
(() => {
    const pg = document.getElementById('pg');
    if (!pg) return;
    const CM = 28.3465;
    const LABEL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"/></svg>Xuất PDF`;
    document.head.insertAdjacentHTML('beforeend', `<style>
        .xpdf { margin-left: auto; display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; border: 0; border-radius: 999px; background: linear-gradient(135deg, #1769e8, #0ea5e9); color: #fff; font-weight: 600; cursor: pointer; box-shadow: 0 6px 16px #1769e855; transition: .2s }
        .xpdf:hover { transform: translateY(-2px) }
        .xpdf:disabled { opacity: .7; cursor: wait; transform: none }
        .xpdf svg { width: 20px; height: 20px }
    </style>`);

    // thư viện PDF + font Times New Roman lấy từ Windows của máy chạy web
    const script = src => new Promise((ok, fail) => {
        const s = document.createElement('script');
        s.src = src; s.onload = ok; s.onerror = () => fail(new Error('Không tải được thư viện PDF.'));
        document.head.append(s);
    });
    const font = async name => {
        const r = await fetch('/winfont/' + name);
        if (!r.ok) throw new Error('Không đọc được font Times New Roman (kiểm tra Program.cs).');
        const blob = await r.blob();
        return new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.readAsDataURL(blob); });
    };
    const load = async () => {
        if (!window.pdfMake) await script('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/pdfmake.min.js');
        const names = ['times.ttf', 'timesbd.ttf', 'timesi.ttf'];
        const data = await Promise.all(names.map(font));
        pdfMake.vfs = Object.fromEntries(names.map((n, i) => [n, data[i]]));
        pdfMake.fonts = { Times: { normal: names[0], bold: names[1], italics: names[2], bolditalics: names[1] } };
    };

    const askAI = async info => {
        const fd = new FormData();
        fd.append('message', 'Viết nhận xét cho hồ sơ sức khỏe này bằng văn bản thuần (không Markdown, không bảng, không dòng <data>). Gồm đúng 2 phần, tiêu đề ĐÁNH GIÁ và KẾT LUẬN, mỗi tiêu đề một dòng. Dùng ngưỡng: BMI người châu Á (WPRO), tăng huyết áp từ 140/90 mmHg, cholesterol toàn phần từ 5,2 mmol/L là hơi cao. Tối đa 350 từ, không chẩn đoán chắc chắn, không kê đơn.');
        fd.append('context', JSON.stringify(info));
        const r = await fetch('/api/chat', { method: 'POST', body: fd });
        if (!r.ok) throw new Error(await r.text() || 'AI lỗi ' + r.status);
        return (await r.json()).text.replace(/<data>[\s\S]*?(<\/data>|$)/g, '').replace(/[*#`]/g, '').trim();
    };

    const dmy = v => /^\d{4}-\d\d-\d\d$/.test(v || '') ? v.split('-').reverse().join('/') : v || '–';
    const h = text => ({ text, bold: true, margin: [0, 12, 0, 6] });
    const table = (head, rows) => rows.length ? {
        table: { headerRows: 1, widths: head.map(() => '*'), body: [head.map(text => ({ text, bold: true })), ...rows.map(r => r.map(c => String(c ?? '') || '–'))] }
    } : 'Chưa có dữ liệu.';

    const build = (S, ai) => {
        const m = S.me || {};
        return {
            pageSize: 'A4',
            // trái 3 – trên 2,5 – phải 2,5 – dưới 2 (cm)
            pageMargins: [3 * CM, 2.5 * CM, 2.5 * CM, 2 * CM],
            defaultStyle: { font: 'Times', fontSize: 13, lineHeight: 1.15 },
            footer: (page, total) => ({ text: `${page}/${total}`, alignment: 'center', margin: [0, 12, 0, 0] }),
            content: [
                { text: 'HỒ SƠ SỨC KHỎE CÁ NHÂN', bold: true, alignment: 'center' },
                { text: 'Ngày xuất: ' + new Date().toLocaleDateString('vi-VN'), italics: true, alignment: 'center' },
                h('I. THÔNG TIN CÁ NHÂN'),
                ...[['Họ và tên', m.name], ['Ngày sinh', dmy(m.dob)], ['Giới tính', m.sex], ['CCCD/CMND', m.cccd], ['Số điện thoại', m.phone], ['Email', m.email], ['Địa chỉ', m.addr],
                ['Chiều cao', m.cm && m.cm + ' cm'], ['Cân nặng', m.kg && m.kg + ' kg'], ['Nhóm máu', m.blood]].map(([k, v]) => `${k}: ${v || '–'}`),
                h('II. TIỀN SỬ BỆNH'),
                `Bệnh lý nền: ${m.chronic || '–'}`, `Tiền sử bệnh, dị ứng: ${m.hist || '–'}`, `Thuốc đang dùng: ${m.meds || '–'}`,
                h('III. CHỈ SỐ SỨC KHỎE'),
                'Huyết áp:', table(['Ngày', 'Huyết áp (mmHg)', 'Nhịp tim'], (S.bp || []).slice(-15).map(r => [r[0], `${r[1]}/${r[2]}`, r[3]])),
                'Cân nặng:', table(['Ngày', 'Cân nặng (kg)'], (S.bmi || []).slice(-15).map(r => [r[0], r[1]])),
                'Xét nghiệm:', table(['Ngày', 'Chỉ số', 'Giá trị'], (S.lab || []).map(l => [l.d, l.k, `${l.v} ${l.u || ''}`])),
                h('IV. LỊCH SỬ KHÁM VÀ HỒ SƠ ĐÍNH KÈM'),
                table(['Ngày', 'Nội dung', 'Bác sĩ', 'Ghi chú'], (S.tx || []).map(t => [dmy(t.date), t.title, t.doc, t.note])),
                { text: 'Tài liệu:', margin: [0, 6, 0, 0] },
                table(['Ngày', 'Tên hồ sơ', 'Nơi khám', 'Tệp'], (S.rec || []).map(r => [dmy(r.date), r.title, r.hosp, r.fn])),
                h('V. ĐÁNH GIÁ VÀ KẾT LUẬN TỪ AI'),
                ...ai.split(/\n+/).map(t => ({ text: t.trim(), alignment: 'justify', bold: /^(ĐÁNH GIÁ|KẾT LUẬN):?$/.test(t.trim()) })),
                { text: 'Nội dung do AI tạo, chỉ mang tính tham khảo, không thay thế chẩn đoán của bác sĩ.', italics: true, margin: [0, 8, 0, 0] },
                h('NGUỒN'),
                {
                    ol: [
                        'Dữ liệu cá nhân và chỉ số do người dùng nhập trên hệ thống Health247.',
                        'Phần đánh giá, kết luận: trợ lý AI Health247 (mô hình ngôn ngữ chạy qua Groq).',
                        'Ngưỡng BMI: WHO/IASO/IOTF (2000), The Asia-Pacific Perspective: Redefining Obesity and its Treatment.',
                        'Ngưỡng huyết áp: Bộ Y tế, Quyết định 3192/QĐ-BYT ngày 31/8/2010.',
                        'Ngưỡng cholesterol: NCEP Adult Treatment Panel III (2002).'
                    ]
                }
            ]
        };
    };

    const run = async btn => {
        btn.disabled = true; btn.textContent = 'Đang tạo PDF...';
        try {
            const r = await fetch('/api/state');
            const S = r.ok ? (await r.json())?.S : null;
            if (!S) throw new Error('Chưa có dữ liệu. Hãy đăng nhập và lưu hồ sơ trước.');
            await load();
            const m = S.me || {};
            // không gửi tên, CCCD, điện thoại, email, địa chỉ cho AI
            const ai = await askAI({
                kieuTraLoi: 'Chi tiết',
                hoSoCaNhan: { ngaySinh: m.dob, gioiTinh: m.sex, cm: m.cm, kg: m.kg, benhNen: m.chronic, tienSu: m.hist, thuoc: m.meds },
                huyetAp: (S.bp || []).slice(-10), canNang: (S.bmi || []).slice(-10), xetNghiem: S.lab,
                lichSuDieuTri: (S.tx || []).map(t => ({ ngay: t.date, noiDung: t.title, ghiChu: t.note }))
            });
            pdfMake.createPdf(build(S, ai)).download(`HoSoSucKhoe_${new Date().toLocaleDateString('en-CA')}.pdf`);
        } catch (e) { alert(e.message); }
        btn.disabled = false; btn.innerHTML = LABEL;
    };

    // trang Hồ sơ bệnh án được vẽ lại liên tục nên gắn nút mỗi lần xuất hiện
    const add = () => {
        const head = pg.querySelector('.hs .hh2');
        if (!head || head.querySelector('.xpdf')) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'xpdf'; b.innerHTML = LABEL; b.onclick = () => run(b);
        head.append(b);
    };
    new MutationObserver(add).observe(pg, { childList: true, subtree: true });
    add();
})();