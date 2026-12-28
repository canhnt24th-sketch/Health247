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
        const sun = new T.DirectionalLight(0xfff4ea, .7); sun.position.set(3, 4, 6);
        const rim = new T.DirectionalLight(0x9fc4ff, .45); rim.position.set(-4, 2, -5);
        scene.add(body, sun, rim, new T.HemisphereLight(0xffffff, 0x303848, .7));
        cam.position.z = 14;

        const G = {}, parts = [];
        const group = k => G[k] || (G[k] = body.add(new T.Group()).children.at(-1));
        // mô hình giải phẫu thật (BodyParts3D): wwwroot/models/anatomy.bin
        let last = ['all'];
        (async () => {
            const wait = $('#pick'); wait.hidden = false; wait.textContent = 'Đang tải mô hình…';
            const r = await fetch('/models/anatomy.bin'); if (!r.ok) throw new Error(r.status);
            const buf = await r.arrayBuffer(), n = new DataView(buf).getUint32(0, true);
            let at = 4 + n;
            for (const p of JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)))) {
                const geo = new T.BufferGeometry();
                geo.setAttribute('position', new T.BufferAttribute(new Float32Array(buf, at, p.v * 3), 3)); at += p.v * 12;
                geo.setIndex(new T.BufferAttribute(new Uint32Array(buf, at, p.f * 3), 1)); at += p.f * 12;
                geo.computeVertexNormals();
                const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: p.c, roughness: .55, metalness: 0, transparent: p.o < 1, opacity: p.o, depthWrite: p.o === 1 }));
                m.userData = { name: p.n, k: p.k }; group(p.k).add(m); if (p.n) parts.push(m);
            }
            view(...last);
        })().catch(() => { const b = $('#pick'); b.hidden = false; b.textContent = 'Không tải được mô hình 3D'; });

        // chọn hệ cơ quan
        const all = ['xuong', 'co', 'tuanhoan', 'hohap', 'tieuhoa', 'tietnieu', 'thankinh', 'noitiet', 'sinhsan'];
        const overview = ['xuong', 'co'];
        const setSys = k => {
            group('skin').visible = !['all', 'xuong', 'co'].includes(k);   // da mờ làm nền cho nội tạng
            all.forEach(n => group(n).visible = k === 'all' ? overview.includes(n) : n === k);
            document.querySelectorAll('#ex .sys button').forEach(b => b.classList.toggle('on', b.dataset.s === k));
        };
        document.querySelectorAll('#ex .sys button').forEach(b => b.onclick = () => setSys(b.dataset.s));
        setSys('all');

        // mở đúng hệ, phóng tới và tô sáng cơ quan
        view = (k, name) => {
            if (k !== 'all' && !all.includes(k)) return;
            last = [k, name];
            setSys(k);
            parts.forEach(p => p.material.emissive.setHex(0));
            body.rotation.y = 0; body.position.y = 0; cam.position.z = 14;
            $('#pick').hidden = true;
            const found = parts.filter(p => p.userData.k === k && p.userData.name === name);
            if (!found.length) return;
            body.updateMatrixWorld(true);
            const b = new T.Box3();
            found.forEach(p => { b.expandByObject(p); p.material.emissive.setHex(0x4a3800); });
            const size = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
            body.position.y = -c.y;
            cam.position.z = Math.min(14, Math.max(2.5, Math.max(size.x, size.y) * 3.5));
            picked = name;
            $('#pick').hidden = false; $('#pick').textContent = 'Hỏi về ' + name.toLowerCase();
        };

        // xoay, thu phóng, chạm chọn
        const zoom = d => cam.position.z = Math.min(20, Math.max(2, cam.position.z + d));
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
