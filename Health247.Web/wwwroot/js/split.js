// Kéo để đổi độ rộng khung chat / bảng bên phải. Nhấp đúp để về mặc định.
(() => {
    const app = document.getElementById('app'), panel = app && app.querySelector(':scope > .panel');
    if (!panel) return;
    const bar = document.createElement('div'), KEY = 'h247-panel-width';
    bar.className = 'splitter'; bar.tabIndex = 0; bar.title = 'Kéo để chỉnh độ rộng, nhấp đúp để đặt lại';
    bar.setAttribute('role', 'separator'); bar.setAttribute('aria-orientation', 'vertical');
    app.append(bar); app.classList.add('sp');

    const set = px => {
        const side = app.querySelector(':scope > .side').offsetWidth;
        const max = Math.min(app.clientWidth * .6, app.clientWidth - side - 360); // chừa ít nhất 360px cho chat
        app.style.setProperty('--pw', Math.round(Math.max(280, Math.min(px, max))) + 'px');
    };
    const store = () => { try { localStorage.setItem(KEY, app.style.getPropertyValue('--pw')) } catch (e) { } };
    try { const v = localStorage.getItem(KEY); if (v) app.style.setProperty('--pw', v) } catch (e) { }

    bar.onpointerdown = e => { e.preventDefault(); bar.setPointerCapture(e.pointerId); bar.classList.add('drag'); app.classList.add('dragging') };
    bar.onpointermove = e => { if (bar.classList.contains('drag')) set(app.getBoundingClientRect().right - e.clientX) };
    bar.onpointerup = bar.onpointercancel = () => { bar.classList.remove('drag'); app.classList.remove('dragging'); store() };
    bar.ondblclick = () => { app.style.removeProperty('--pw'); store() };
    bar.onkeydown = e => {
        if (e.key != 'ArrowLeft' && e.key != 'ArrowRight') return;
        e.preventDefault(); set(panel.offsetWidth + (e.key == 'ArrowLeft' ? 30 : -30)); store();
    };
})();