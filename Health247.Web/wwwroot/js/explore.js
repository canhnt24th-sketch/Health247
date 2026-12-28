(() => {
    const $ = s => document.querySelector(s), nav = $('#exnav'), box = $('#ex');
    if (!nav || !box) return;

    /* ---------- mở / đóng trang ---------- */
    const show = on => {
        document.body.classList.toggle('ex-on', on);
        nav.classList.toggle('on', on);
        if (on) { document.querySelectorAll('.side a').forEach(a => a !== nav && a.classList.remove('on')); start3d(); }
    };
    nav.onclick = () => show(true);
    document.querySelectorAll('.side nav a[data-v], .bot a, #hist, #nbtn').forEach(e => e.addEventListener('click', () => show(false)));
    $('.bot').addEventListener('click', e => { if (e.target.closest('a')) show(false); });

    /* ---------- mô hình 3D ---------- */
    let started = false, picked = '', view = () => { };

    // nhận lệnh trực tiếp, không cần chờ AI
    const SYS = { xuong: /xương/, co: /hệ cơ(?! quan)/, tuanhoan: /tuần hoàn/, hohap: /hô hấp/, tieuhoa: /tiêu hóa|tiêu hoá/, tietnieu: /tiết niệu/, thankinh: /thần kinh/, noitiet: /nội tiết/, sinhsan: /sinh sản/, all: /tổng quan/ };
    const ORG = [['hohap', 'Phổi', /phổi/], ['tuanhoan', 'Tim', /(^|\s)tim(?!\S)(?! hiểu)/], ['tieuhoa', 'Gan', /(^|\s)gan(?!\S)/], ['tieuhoa', 'Dạ dày', /dạ dày|bao tử/], ['tieuhoa', 'Ruột non', /ruột non/], ['tieuhoa', 'Ruột già', /ruột già|đại tràng/], ['tietnieu', 'Thận', /(^|\s)thận(?!\S)/], ['tietnieu', 'Bàng quang', /bàng quang/], ['thankinh', 'Não', /(^|\s)não(?!\S)/], ['sinhsan', 'Vòi trứng', /vòi trứng/], ['sinhsan', 'Buồng trứng', /trứng/], ['sinhsan', 'Tử cung', /tử cung|dạ con/]];
    function command(q) {
        const s = q.normalize('NFC').toLowerCase();
        if (!/(chuyển|mở|xem|hiện|chỉ cho|qua )/.test(s)) return;
        const o = ORG.find(x => x[2].test(s));
        if (o) return view(o[0], o[1]);
        const k = Object.keys(SYS).find(x => SYS[x].test(s));
        if (k) view(k);
    }
    function start3d() {
        if (started) return;
        const host = $('#c3d');
        if (!window.THREE) { host.textContent = 'Không tải được thư viện 3D, kiểm tra mạng.'; return; }
        started = true;
        const T = THREE, scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .1, 100), body = new T.Group();
        const gl = new T.WebGLRenderer({ antialias: true, alpha: true });
        gl.setPixelRatio(Math.min(devicePixelRatio, 2));
        host.appendChild(gl.domElement);
        const sun = new T.DirectionalLight(0xffffff, .8); sun.position.set(3, 4, 6);
        scene.add(body, sun, new T.AmbientLight(0x88aaff, .65));
        cam.position.z = 14;

        const G = {}, parts = [];
        const group = k => G[k] || (G[k] = body.add(new T.Group()).children.at(-1));
        const mat = (c, o = 1) => new T.MeshPhongMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o === 1, shininess: 60 });
        const add = (k, name, geo, c, o) => {
            const m = new T.Mesh(geo, mat(c, o)); m.userData = { name, k }; group(k).add(m);
            if (name) parts.push(m); return m;
        };
        const ball = (k, n, x, y, z, sx, sy, sz, c, o) => {
            const m = add(k, n, new T.SphereGeometry(1, 24, 18), c, o);
            m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m;
        };
        const tube = (k, n, pts, r, c, o) => add(k, n, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 40, r, 10), c, o);
        const both = f => [-1, 1].forEach(f);

        // lớp da trong suốt
        const skin = 0x3aa8ff;
        ball('skin', '', 0, 3.3, 0, .46, .56, .46, skin, .16);
        ball('skin', '', 0, 1.65, 0, .92, 1.15, .52, skin, .13);
        ball('skin', '', 0, .2, 0, .72, .8, .45, skin, .13);
        tube('skin', '', [[0, 2.9, 0], [0, 2.6, 0]], .2, skin, .16);
        both(s => {
            tube('skin', '', [[s * .8, 2.35, 0], [s * 1.25, 1.3, 0], [s * 1.6, -.1, .1]], .19, skin, .16);
            ball('skin', '', s * 1.68, -.4, .1, .16, .28, .1, skin, .2);
            tube('skin', '', [[s * .36, 0, 0], [s * .45, -1.8, 0], [s * .48, -3.8, 0]], .27, skin, .14);
        });

        // xương
        const bone = 0xe9e2cc;
        ball('xuong', 'Hộp sọ', 0, 3.34, 0, .33, .4, .34, bone, .9);
        tube('xuong', 'Cột sống', [[0, 2.95, -.1], [0, 1.8, -.3], [0, .7, -.12], [0, .2, -.2]], .09, bone);
        for (let i = 0; i < 6; i++) both(s => tube('xuong', 'Xương sườn', [[0, 2.3 - i * .24, -.28], [s * .7, 2.18 - i * .24, 0], [s * .12, 2.05 - i * .24, .36]], .03, bone));
        both(s => {
            tube('xuong', 'Xương chậu', [[0, .25, -.2], [s * .52, .55, 0], [s * .34, .02, .12], [0, -.05, .15]], .08, bone);
            tube('xuong', 'Xương tay', [[s * .8, 2.3, 0], [s * 1.25, 1.3, 0], [s * 1.6, -.1, .1]], .06, bone);
            tube('xuong', 'Xương đùi', [[s * .34, .05, 0], [s * .45, -1.8, 0]], .1, bone);
            tube('xuong', 'Xương cẳng chân', [[s * .45, -1.95, 0], [s * .48, -3.7, 0]], .08, bone);
        });
        // cơ
        const mu = 0xc0453f;
        both(s => {
            ball('co', 'Cơ ngực', s * .38, 1.98, .34, .38, .26, .14, mu, .85);
            ball('co', 'Cơ delta', s * .86, 2.25, 0, .24, .3, .26, mu, .85);
            ball('co', 'Cơ nhị đầu', s * 1.06, 1.75, .06, .15, .42, .15, mu, .85);
            ball('co', 'Cơ tứ đầu đùi', s * .41, -.9, .13, .2, .8, .18, mu, .85);
            ball('co', 'Cơ bắp chân', s * .47, -2.5, -.07, .17, .55, .17, mu, .85);
            for (let i = 0; i < 3; i++) ball('co', 'Cơ bụng', s * .16, 1.28 - i * .28, .36, .14, .12, .08, mu, .85);
        });
        // tuần hoàn
        ball('tuanhoan', 'Tim', .14, 1.9, .2, .23, .28, .2, 0xff3b3b);
        both(s => {
            const c = s < 0 ? 0x3f6fff : 0xff4d4d;
            tube('tuanhoan', s < 0 ? 'Tĩnh mạch' : 'Động mạch', [[.1, 1.95, .1], [s * .1, 1, 0], [s * .12, .2, 0], [s * .45, -1.8, .05], [s * .48, -3.6, .05]], .04, c);
            both(a => tube('tuanhoan', s < 0 ? 'Tĩnh mạch' : 'Động mạch', [[.1, 2.05, .1], [a * .8 + s * .04, 2.35, 0], [a * 1.25 + s * .04, 1.3, .03], [a * 1.6 + s * .04, -.1, .12]], .025, c));
            tube('tuanhoan', 'Mạch cảnh', [[.1, 2.1, .1], [s * .1, 2.7, .1], [s * .16, 3.3, .12]], .03, c);
        });
        // hô hấp
        both(s => ball('hohap', 'Phổi', s * .38, 1.85, 0, .3, .58, .27, 0xf29a9a, .8));
        tube('hohap', 'Khí quản', [[0, 2.95, .05], [0, 2.2, .05]], .08, 0xbfe3ff);
        both(s => tube('hohap', 'Phế quản', [[0, 2.22, .05], [s * .28, 1.95, .03]], .05, 0xbfe3ff));
        // tiêu hóa
        tube('tieuhoa', 'Thực quản', [[0, 2.9, -.05], [0, 1.9, -.12], [.2, 1.25, .05]], .05, 0xe8a07a);
        ball('tieuhoa', 'Gan', -.28, 1.2, .12, .42, .25, .28, 0x8e2f23);
        ball('tieuhoa', 'Dạ dày', .28, 1.05, .16, .24, .3, .2, 0xe58a72);
        tube('tieuhoa', 'Ruột già', [[-.42, .25, .2], [-.45, .82, .2], [0, .78, .28], [.45, .82, .2], [.42, .25, .2], [0, .15, .2]], .09, 0xd9886a);
        const gut = []; for (let i = 0; i < 24; i++) gut.push([(i % 2 ? .28 : -.28), .7 - i * .019, .22 + (i % 3) * .04]);
        tube('tieuhoa', 'Ruột non', gut, .055, 0xf0a58c);
        // tiết niệu
        both(s => {
            ball('tietnieu', 'Thận', s * .34, .9, -.18, .14, .23, .11, 0xa8452f);
            tube('tietnieu', 'Niệu quản', [[s * .3, .75, -.16], [s * .06, .08, .08]], .025, 0xf2d16b);
        });
        ball('tietnieu', 'Bàng quang', 0, .03, .15, .16, .15, .14, 0xf2d16b);
        // thần kinh
        const nv = 0xffe14d;
        ball('thankinh', 'Não', 0, 3.42, 0, .28, .25, .32, 0xf4a6c0);
        tube('thankinh', 'Tủy sống', [[0, 3.2, -.1], [0, 1.8, -.26], [0, .5, -.12]], .045, nv);
        both(s => {
            tube('thankinh', 'Dây thần kinh', [[0, 2.5, -.2], [s * .8, 2.25, 0], [s * 1.6, -.2, .1]], .018, nv);
            tube('thankinh', 'Dây thần kinh', [[0, .5, -.15], [s * .35, 0, 0], [s * .48, -3.7, 0]], .022, nv);
        });
        // nội tiết
        ball('noitiet', 'Tuyến yên', 0, 3.22, .1, .07, .07, .07, 0xb57bff);
        ball('noitiet', 'Tuyến giáp', 0, 2.65, .17, .17, .09, .07, 0xb57bff);
        both(s => ball('noitiet', 'Tuyến thượng thận', s * .34, 1.16, -.18, .11, .07, .08, 0xffa53b));
        ball('noitiet', 'Tuyến tụy', .08, .93, .02, .34, .09, .1, 0xf5c16c);
        // sinh sản (minh họa chung)
        both(s => {
            ball('sinhsan', 'Buồng trứng', s * .34, .3, .2, .09, .07, .07, 0xffd36b);
            tube('sinhsan', 'Vòi trứng', [[s * .08, .28, .2], [s * .22, .42, .2], [s * .34, .36, .2]], .03, 0xff8ac2);
        });
        ball('sinhsan', 'Tử cung', 0, .22, .2, .13, .16, .09, 0xd9588f);

        // chọn hệ cơ quan
        const all = ['xuong', 'co', 'tuanhoan', 'hohap', 'tieuhoa', 'tietnieu', 'thankinh', 'noitiet', 'sinhsan'];
        const overview = ['tuanhoan', 'hohap', 'tieuhoa', 'tietnieu', 'thankinh'];
        const setSys = k => {
            all.forEach(n => group(n).visible = k === 'all' ? overview.includes(n) : n === k);
            document.querySelectorAll('#ex .sys button').forEach(b => b.classList.toggle('on', b.dataset.s === k));
        };
        document.querySelectorAll('#ex .sys button').forEach(b => b.onclick = () => setSys(b.dataset.s));
        setSys('all');

        // mở đúng hệ, phóng tới và tô sáng cơ quan
        view = (k, name) => {
            if (k !== 'all' && !all.includes(k)) return;
            setSys(k);
            parts.forEach(p => p.material.emissive.setHex(0));
            body.rotation.y = 0; body.position.y = 0; cam.position.z = 14;
            $('#pick').hidden = true;
            const found = parts.filter(p => p.userData.k === k && p.userData.name === name);
            if (!found.length) return;
            body.updateMatrixWorld(true);
            const b = new T.Box3();
            found.forEach(p => { b.expandByObject(p); p.material.emissive.setHex(0x665500); });
            const size = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
            body.position.y = -c.y;
            cam.position.z = Math.min(14, Math.max(5, Math.max(size.x, size.y) * 3.5));
            picked = name;
            $('#pick').hidden = false; $('#pick').textContent = 'Hỏi về ' + name.toLowerCase();
        };

        // xoay, thu phóng, chạm chọn
        const zoom = d => cam.position.z = Math.min(20, Math.max(5, cam.position.z + d));
        $('#zin').onclick = () => zoom(-1.5);
        $('#zout').onclick = () => zoom(1.5);
        $('#zreset').onclick = () => { body.rotation.y = 0; body.position.y = 0; cam.position.z = 14; };
        const el = gl.domElement, ray = new T.Raycaster();
        let down = null, moved = 0;
        el.onpointerdown = e => { down = [e.clientX, e.clientY]; moved = 0; el.setPointerCapture(e.pointerId); };
        el.onpointermove = e => {
            if (!down) return;
            const dx = e.clientX - down[0], dy = e.clientY - down[1];
            body.rotation.y += dx * .01; body.position.y -= dy * .01;
            moved += Math.abs(dx) + Math.abs(dy); down = [e.clientX, e.clientY];
        };
        el.onpointercancel = () => down = null;
        el.onpointerup = e => {
            down = null;
            if (moved > 6) return;
            const r = el.getBoundingClientRect();
            ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: -(e.clientY - r.top) / r.height * 2 + 1 }, cam);
            const hit = ray.intersectObjects(parts.filter(p => group(p.userData.k).visible))[0];
            if (!hit) return;
            picked = hit.object.userData.name;
            const b = $('#pick'); b.hidden = false; b.textContent = 'Hỏi về ' + picked.toLowerCase();
        };
        $('#pick').onclick = () => send(`Cấu tạo và chức năng của ${picked.toLowerCase()} là gì?`);
        el.onwheel = e => { e.preventDefault(); zoom(e.deltaY * .01); };
        new ResizeObserver(() => {
            const w = host.clientWidth, h = host.clientHeight;
            if (!w || !h) return;
            gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
        }).observe(host);
        (function loop() { requestAnimationFrame(loop); if (box.offsetParent) gl.render(scene, cam); })();
    }

    /* ---------- chatbot Anatomy AI ---------- */
    const log = $('#alog'), input = $('#atxt'), his = [];
    let busy = false;
    const bubble = (text, me) => {
        const p = document.createElement('p');
        if (me) p.className = 'me';
        p.textContent = text.replace(/\*\*|^#+\s*/gm, '');
        log.appendChild(p); log.scrollTop = log.scrollHeight;
        return p;
    };
    async function send(q) {
        q = q.trim();
        if (!q || busy) return;
        if (document.body.dataset.auth !== '1') { bubble('Bạn cần đăng nhập để dùng Anatomy AI.'); return; }
        busy = true; input.value = ''; bubble(q, true);
        command(q);
        const wait = bubble('Đang trả lời...');
        try {
            const r = await fetch('/api/anatomy', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q, history: his }) });
            if (!r.ok) throw new Error(await r.text() || 'Lỗi ' + r.status);
            const { text } = await r.json();
            const tag = text.match(/\[\[XEM:([a-z]+)(?:\|([^\]]+))?\]\]/);
            if (tag) view(tag[1], tag[2]?.trim().normalize('NFC'));
            wait.textContent = text.replace(/\[\[XEM:[^\]]*\]\]|\*\*|^#+\s*/gm, '').trim() || 'Đã mở trên mô hình.';
            his.push({ role: 'user', content: q }, { role: 'assistant', content: text });
        } catch (e) { wait.textContent = e.message; }
        busy = false; log.scrollTop = log.scrollHeight;
    }
    $('#aform').onsubmit = e => { e.preventDefault(); send(input.value); };
    document.querySelectorAll('#ex .sug button').forEach(b => b.onclick = () => send(b.textContent));
    bubble('Xin chào! Mình là Anatomy AI. Chạm vào một cơ quan trên mô hình hoặc đặt câu hỏi nhé.');
})();