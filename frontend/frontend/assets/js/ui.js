// ui.js — سلوك الموبايل المشترك: القائمة الجانبية + تسميات خلايا الجداول
(function () {
    function sidebar() { return document.querySelector('.sidebar'); }
    function overlay() { return document.querySelector('.sidebar-overlay'); }

    window.toggleSidebar = function (force) {
        const sb = sidebar(), ov = overlay();
        if (!sb) return;
        const open = typeof force === 'boolean' ? force : !sb.classList.contains('open');
        sb.classList.toggle('open', open);
        if (ov) ov.classList.toggle('show', open);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    // يضيف data-label لكل خلية حسب عنوان العمود (لعرض الجدول كروت على الموبايل)
    function labelTable(table) {
        const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
        table.querySelectorAll('tbody tr').forEach((tr) => {
            [...tr.children].forEach((td, i) => {
                if (!td.hasAttribute('colspan') && heads[i] && td.dataset.label !== heads[i]) td.dataset.label = heads[i];
            });
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const ov = overlay();
        if (ov) ov.addEventListener('click', () => toggleSidebar(false));
        document.querySelectorAll('.sidebar-menu a').forEach((a) => a.addEventListener('click', () => toggleSidebar(false)));
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleSidebar(false); });

        document.querySelectorAll('table').forEach((table) => {
            labelTable(table);
            const tbody = table.querySelector('tbody');
            if (tbody) new MutationObserver(() => labelTable(table)).observe(tbody, { childList: true });
        });
    });
})();
