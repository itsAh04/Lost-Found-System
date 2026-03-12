/* ====================================================================
   👨‍🏫 سؤال متوقع من الدكتور: "كيف بتم إدارة الترجمة لكل هالشاشات؟"
   💡 إجابتك: "من خلال هاد الملف المركزي. القاموس (Dictionary) الموجود هون بيغذي شاشات المسافر، والإدارة، والموظف. هاد الاشي بيعطي النظام (Scalability) يعني قابلية للتوسع بدون ما نعيد كتابة الكود."
==================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const langToggles = document.querySelectorAll(".lang-toggle, #langToggle");
    const themeToggles = document.querySelectorAll(".theme-toggle, #themeToggle");

    let currentLang = localStorage.getItem("appLang") || "ar";
    let currentTheme = localStorage.getItem("appTheme") || "light";

    applyLanguage(currentLang);
    if(currentTheme === "dark") body.classList.add("dark-mode");

    langToggles.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            currentLang = currentLang === "en" ? "ar" : "en";
            localStorage.setItem("appLang", currentLang);
            applyLanguage(currentLang);
        });
    });

    themeToggles.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            body.classList.toggle("dark-mode");
            localStorage.setItem("appTheme", body.classList.contains("dark-mode") ? "dark" : "light");
            applyLanguage(currentLang);
        });
    });

    function applyLanguage(lang) {
        body.setAttribute("data-lang", lang);
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;

        langToggles.forEach(btn => {
            if(btn.classList.contains('text-only')) btn.innerHTML = lang === "ar" ? 'EN' : 'AR';
            else btn.innerHTML = lang === "ar" ? '<i class="fa-solid fa-globe"></i> English' : '<i class="fa-solid fa-globe"></i> العربية';
        });

        themeToggles.forEach(btn => {
            if(lang === "ar") btn.innerHTML = body.classList.contains("dark-mode") ? '<i class="fa-solid fa-sun"></i> الوضع النهاري' : '<i class="fa-solid fa-moon"></i> الوضع الليلي';
            else btn.innerHTML = body.classList.contains("dark-mode") ? '<i class="fa-solid fa-sun"></i> Light Mode' : '<i class="fa-solid fa-moon"></i> Dark Mode';
        });

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.placeholder = translations[lang][key];
                else el.innerHTML = translations[lang][key];
            }
        });
    }

    document.querySelectorAll('.toggle-password').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                this.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                this.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });

    const expandMapBtn = document.getElementById('expandMapBtn');
    const closeMapBtn = document.getElementById('closeMapBtn');
    const mapContainer = document.getElementById('mapContainerBox');
    
    if(expandMapBtn && closeMapBtn && mapContainer) {
        expandMapBtn.addEventListener('click', () => {
            mapContainer.classList.add('fullscreen');
            document.body.style.overflow = 'hidden';
        });
        closeMapBtn.addEventListener('click', () => {
            mapContainer.classList.remove('fullscreen');
            document.body.style.overflow = 'auto';
        });
    }
});

const translations = {
    "en": {
        // روابط الإدارة
        "nav_dash": '<i class="fa-solid fa-chart-pie"></i> Dashboard',
        "nav_lost": '<i class="fa-solid fa-box-open"></i> Lost Reports',
        "nav_found": '<i class="fa-solid fa-warehouse"></i> Found Reports',
        "nav_matches": '<i class="fa-solid fa-robot"></i> Matches',
        "nav_staff": '<i class="fa-solid fa-users-gear"></i> Staff Mgmt',
        
        // 🛠️ روابط الموظف الجديدة
        "nav_staff_map": '<i class="fa-solid fa-map-location-dot"></i> Live Map & Alarms',
        "nav_staff_reports": '<i class="fa-solid fa-list-check"></i> Manage Reports',

        "auth_admin_title": "Admin Control Panel",
        "auth_admin_id": "Admin ID",
        "auth_admin_id_ph": "e.g. 1001",
        "auth_btn_admin_login": "Access Dashboard",
        "auth_pass": "Password",
        "auth_pass_ph": "••••••••",

        "auth_emp_title": "Staff Portal",
        "auth_emp_id": "Employee ID",
        "auth_emp_id_ph": "e.g. EMP-101",
        "auth_btn_emp_login": "Access System",

        "welcome": "Welcome Back",
        "welcome_desc": "Here are today's system statistics",
        "stat_lost": "Total Lost",
        "stat_found": "Total Found",
        "stat_matches": "Active Matches",
        "map_title": '<i class="fa-solid fa-map-location-dot"></i> Live Airport Map',
        "btn_expand": '<i class="fa-solid fa-expand"></i> Expand Map',
        "btn_close": '<i class="fa-solid fa-xmark"></i> Close Map'
    },
    "ar": {
        // روابط الإدارة
        "nav_dash": '<i class="fa-solid fa-chart-pie"></i> لوحة التحكم',
        "nav_lost": '<i class="fa-solid fa-box-open"></i> بلاغات المفقودات',
        "nav_found": '<i class="fa-solid fa-warehouse"></i> بلاغات المعثورات',
        "nav_matches": '<i class="fa-solid fa-robot"></i> المطابقات النشطة',
        "nav_staff": '<i class="fa-solid fa-users-gear"></i> إدارة الموظفين',
        
        // 🛠️ روابط الموظف الجديدة
        "nav_staff_map": '<i class="fa-solid fa-map-location-dot"></i> الخريطة والإنذارات',
        "nav_staff_reports": '<i class="fa-solid fa-list-check"></i> تحديث التقارير',

        "auth_admin_title": "بوابة الإدارة (المدير)",
        "auth_admin_id": "الرقم الوظيفي للمدير (ID)",
        "auth_admin_id_ph": "مثال: 1001",
        "auth_btn_admin_login": "دخول للوحة التحكم",
        "auth_pass": "كلمة المرور",
        "auth_pass_ph": "••••••••",

        "auth_emp_title": "بوابة الموظفين (Staff)",
        "auth_emp_id": "الرقم الوظيفي (Employee ID)",
        "auth_emp_id_ph": "مثال: EMP-101",
        "auth_btn_emp_login": "الدخول للنظام",

        "welcome": "مرحباً بك",
        "welcome_desc": "إليك إحصائيات النظام اليوم",
        "stat_lost": "إجمالي المفقودات",
        "stat_found": "إجمالي المعثورات",
        "stat_matches": "المطابقات النشطة",
        "map_title": '<i class="fa-solid fa-map-location-dot"></i> خريطة المطار الرسمية',
        "btn_expand": '<i class="fa-solid fa-expand"></i> تكبير الخريطة',
        "btn_close": '<i class="fa-solid fa-xmark"></i> إغلاق الخريطة'
    }
};