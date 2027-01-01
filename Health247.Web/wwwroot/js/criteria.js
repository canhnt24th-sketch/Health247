// Trang Tiêu chí đánh giá: điểm trừ lấy trực tiếp từ hàm chấm điểm trong app.js (mrows)
(() => {
    const n = v => v == null || v === '' || v === 0 ? '–' : String(v).replace('.', ',');
    // [tên, bình thường (xanh), cảnh báo (vàng), nguy cơ (đỏ), giá trị hiện tại]
    const INFO = {
        bp: ['Huyết áp (mmHg)', 'Dưới 140 và dưới 90', '–', 'Từ 140 hoặc từ 90', c => typeof c.s == 'number' ? c.s + '/' + c.d : ''],
        hr: ['Nhịp tim (nhịp/phút)', '60 – 100', 'Dưới 60 hoặc trên 100', '–', c => c.hr],
        bmi: ['BMI (kg/m²)', '18,5 đến dưới 25', 'Dưới 18,5 hoặc 25 đến dưới 30', 'Từ 30', c => c.b],
        glu: ['Đường huyết (mmol/L)', '3,9 đến dưới 6,1', 'Dưới 3,9 hoặc 6,1 đến dưới 7', 'Từ 7', c => c.glu?.v],
        chol: ['Cholesterol (mmol/L)', 'Dưới 5,2', '5,2 đến dưới 6,2', 'Từ 6,2', c => c.chol?.v],
        spo2: ['SpO₂ (%)', 'Từ 95', '90 đến dưới 95', 'Dưới 90', c => c.spo?.v],
        tmp: ['Nhiệt độ (°C)', '36 đến dưới 37,5', 'Dưới 36 hoặc 37,5 – 38', 'Trên 38', c => c.tmp?.v]
    };

    window.h247Criteria = (c, sc, rows) => {
        let total = 0;
        const body = rows.map(([k, st, y, r]) => {
            const i = INFO[k], minus = st[1] == 'r' ? r : st[1] == 'y' ? y : 0;
            total += minus;
            return `<tr><th scope="row">${i[0]}</th><td>${i[1]}</td><td>${i[2]}${i[2] != '–' ? `<small>trừ ${y}</small>` : ''}</td><td>${i[3]}${i[3] != '–' ? `<small>trừ ${r}</small>` : ''}</td>
<td><b>${n(i[4](c))}</b> <em class="${st[1]}">${st[0]}</em></td><td><b>${minus ? '−' + minus : '0'}</b></td></tr>`;
        }).join('');
        return `<style>
.tc{display:flex;flex-direction:column;gap:14px}.tc h2,.tc h3,.tc p{margin:0}
.tc section{background:var(--c,#fff);border:1px solid var(--g-line);border-radius:16px;padding:14px 16px}
.tc .sum{font-size:18px}.tc .sum b{font-size:30px;color:var(--g)}
.tc .scroll{overflow-x:auto}.tc table{width:100%;border-collapse:collapse;font-size:13.5px}
.tc th,.tc td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--g-line);vertical-align:top}
.tc small{display:block;opacity:.7}.tc em{display:inline-block;font-style:normal;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:99px;background:#e9edf3;color:#566174}
.tc em.g{background:#dcf5e4;color:#137a3c}.tc em.y{background:#fff0c7;color:#8a5a00}.tc em.r{background:#fde0e0;color:#b42318}
.tc ul{margin:8px 0 0;padding-left:20px;line-height:1.7}.tc a{color:var(--g)}</style>
<div class="tc"><div><h2>Tiêu chí đánh giá chỉ số sức khỏe đầu ra</h2><p>Cách Health247 chấm “Chỉ số tổng quan” từ các giá trị mới nhất của bạn.</p></div>
<section class="sum">${sc.v == null ? 'Chưa có dữ liệu để chấm điểm.' : `100 − ${total} điểm trừ = <b>${sc.v}</b>/100, xếp loại <strong>${sc.l}</strong>`}</section>
<section class="scroll"><table><thead><tr><th>Chỉ số</th><th>Bình thường</th><th>Cảnh báo (vàng)</th><th>Nguy cơ (đỏ)</th><th>Của bạn</th><th>Điểm trừ</th></tr></thead><tbody>${body}</tbody></table></section>
<section><h3>Xếp loại theo điểm</h3><ul><li>Từ 85: Tốt</li><li>70 – 84: Khá</li><li>55 – 69: Trung bình</li><li>Dưới 55: Cần chú ý</li></ul>
<p>Chỉ số chưa nhập thì không bị trừ, vì vậy điểm cao khi có ít dữ liệu không đồng nghĩa là mọi chỉ số đều tốt.</p></section>
<section><h3>Khác biệt so với khuyến cáo của Bộ Y tế</h3><ul>
<li>BMI: <a href="https://lawnet.vn/en/laws/how-to-recognize-obesity-what-are-causes-of-obesity-as-diagnosed-by-the-ministry-of-health-of-vietn-145488.html" target="_blank" rel="noopener">ngưỡng cho người châu Á (QĐ 2892/2022)</a> xếp 23 – 24,9 là thừa cân, từ 25 là béo phì.</li>
<li>Đường huyết đói: <a href="https://caselaw.vn/van-ban-phap-luat/quyet-dinh-3087-qd-byt-2020-huong-dan-chan-doan-dieu-tri-tien-dai-thao-duong-rdyh7" target="_blank" rel="noopener">QĐ 3087/2020</a> xếp 5,6 – 6,9 là tiền đái tháo đường.</li>
<li>Huyết áp: ngưỡng 140/90 áp dụng khi cán bộ y tế đo; <a href="https://yte.daklak.gov.vn/images_upload/imgND/SYT/files/2_%20TAI%20LIEU%20ON%20TAP%20BAC%20SI%20-%202026-.pdf" target="_blank" rel="noopener">tự đo tại nhà (QĐ 3192/2010)</a> dùng 135/85. Hệ thống chưa phân loại huyết áp thấp.</li></ul>
<p>Điểm số chỉ để minh họa và theo dõi, không thay cho chẩn đoán của bác sĩ.</p></section></div>`;
    };
})();
