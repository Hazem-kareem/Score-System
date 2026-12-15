// دالة فتح وقفل السايد بار على الموبايل
function toggleSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

// دالة لتحميل كود السايد بار تلقائياً في أي صفحة (تثبيت السايد بار)
function loadSidebar(activeTabId) {
    const sidebarContainer = document.getElementById('sidebar-container');
    if (!sidebarContainer) return;

    fetch('../assets/sidebar.html') // حدد مسار ملف sidebar.html المضبوط عندك
        .then(response => response.text())
        .then(html => {
            sidebarContainer.innerHTML = html;
            
            // تحديد الزرار النَشِط (Active)
            if (activeTabId) {
                const activeLink = document.getElementById(activeTabId);
                if (activeLink) activeLink.classList.add('active');
            }
        })
        .catch(err => console.error('خطأ في تحميل السايد بار:', err));
}