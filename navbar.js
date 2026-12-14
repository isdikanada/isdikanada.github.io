// =========================================================================
// PUSAT KONFIGURASI MENU (Cukup edit daftar di bawah ini untuk tambah menu)
// =========================================================================
const SITE_CONFIG = {
  title: "PORTAL KEGIATAN",
  subtitle: "Sistem Administrasi & Presensi",
  logoUrl: "https://via.placeholder.com/40", // Ganti dengan link gambar/logo Anda (atau file lokal misal: "logo.png")
  menus: [
    {
      label: "Beranda",
      icon: "home",
      url: "index.html"
    },
    {
      label: "Giat Gukar",
      icon: "users",
      url: "giat-gukar-presensi.html",
      submenus: [
        { label: "Presensi Gukar", url: "giat-gukar-presensi.html" },
        { label: "Rekapitulasi", url: "giat-gukar-rekap.html" }
      ]
    },
    {
      label: "TPA",
      icon: "book-open",
      url: "tpa-presensi.html",
      submenus: [
        { label: "Presensi TPA", url: "tpa-presensi.html" },
        { label: "Capaian Hafalan", url: "tpa-hafalan.html" },
        { label: "Wisuda TPA 2027", url: "tpa-wisuda-2027.html" },
        { label: "Wisuda TPA 2026", url: "tpa-wisuda-2026.html" }
      ]
    },
    {
      label: "Keputrian",
      icon: "sparkles",
      url: "keputrian-presensi.html",
      submenus: [
        { label: "Presensi Keputrian", url: "keputrian-presensi.html" },
        { label: "Rekapitulasi", url: "keputrian-rekap.html" }
      ]
    },
    {
      label: "Praktik Al-Islam",
      icon: "clipboard-check",
      url: "praktik-islam.html",
      submenus: [
        { label: "Instrumen Praktik", url: "praktik-islam.html" },
        { label: "Rekapitulasi Nilai", url: "praktik-islam-rekap.html" }
      ]
    },
    {
      label: "Teka-Teki",
      icon: "puzzle",
      url: "teka-teki.html"
    }
  ]
};

// =========================================================================
// MESIN RENDER NAVBAR (Tidak perlu diubah-ubah)
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const container = document.getElementById("app-navbar");
  if (!container) return;

  // Bangun HTML Menu Desktop & Mobile
  let desktopMenuHTML = "";
  let mobileMenuHTML = "";

  SITE_CONFIG.menus.forEach((menu, idx) => {
    const hasSub = menu.submenus && menu.submenus.length > 0;
    const isParentActive = menu.url === currentPage || (hasSub && menu.submenus.some(s => s.url === currentPage));

    const activeDesktopClass = isParentActive
      ? "bg-gradient-to-r from-emerald-800 to-sky-700 text-white shadow-sm"
      : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900";

    if (!hasSub) {
      // Menu Tunggal (Tanpa Submenu)
      desktopMenuHTML += `
        <a href="${menu.url}" class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${activeDesktopClass}">
          <i data-lucide="${menu.icon}" class="w-4 h-4"></i>
          <span>${menu.label}</span>
        </a>`;

      mobileMenuHTML += `
        <a href="${menu.url}" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${isParentActive ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'}">
          <i data-lucide="${menu.icon}" class="w-4 h-4 text-emerald-700"></i>
          <span>${menu.label}</span>
        </a>`;
    } else {
      // Menu dengan Dropdown Submenu
      const desktopSubItems = menu.submenus.map(sub => {
        const isSubActive = sub.url === currentPage;
        return `
          <a href="${sub.url}" class="block px-4 py-2.5 text-sm rounded-lg transition-colors ${isSubActive ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}">
            ${sub.label}
          </a>`;
      }).join("");

      desktopMenuHTML += `
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${activeDesktopClass}">
            <i data-lucide="${menu.icon}" class="w-4 h-4"></i>
            <span>${menu.label}</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5 opacity-75 transition-transform group-hover:rotate-180"></i>
          </button>
          <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 mt-1.5 w-52 bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-900/10 p-1.5 z-50">
            ${desktopSubItems}
          </div>
        </div>`;

      // Mobile Accordion Submenu
      const mobileSubItems = menu.submenus.map(sub => {
        const isSubActive = sub.url === currentPage;
        return `
          <a href="${sub.url}" class="block pl-11 pr-4 py-2 text-sm rounded-lg ${isSubActive ? 'text-emerald-700 font-semibold bg-emerald-50/70' : 'text-slate-600 hover:text-slate-900'}">
            • ${sub.label}
          </a>`;
      }).join("");

      mobileMenuHTML += `
        <div class="space-y-1">
          <button onclick="document.getElementById('mob-sub-${idx}').classList.toggle('hidden')" class="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${isParentActive ? 'bg-emerald-50/80 text-emerald-900 font-semibold' : 'text-slate-700 hover:bg-slate-50'}">
            <span class="flex items-center gap-3">
              <i data-lucide="${menu.icon}" class="w-4 h-4 text-emerald-700"></i>
              <span>${menu.label}</span>
            </span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i>
          </button>
          <div id="mob-sub-${idx}" class="${isParentActive ? '' : 'hidden'} space-y-1 pb-1">
            ${mobileSubItems}
          </div>
        </div>`;
    }
  });

  // Render Struktur Utama Navbar ke Halaman
  container.innerHTML = `
    <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/80 shadow-sm">
      <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        <!-- Logo & Judul -->
        <a href="index.html" class="flex items-center gap-3 shrink-0">
          <img src="${SITE_CONFIG.logoUrl}" alt="Logo" class="w-9 h-9 rounded-xl object-cover border border-slate-200 shadow-sm" />
          <div>
            <div class="font-bold text-slate-800 text-sm sm:text-base leading-tight">${SITE_CONFIG.title}</div>
            <div class="text-[11px] text-slate-500 hidden sm:block">${SITE_CONFIG.subtitle}</div>
          </div>
        </a>

        <!-- Navigasi Desktop -->
        <nav class="hidden lg:flex items-center gap-1">
          ${desktopMenuHTML}
        </nav>

        <!-- Tombol Hamburger Mobile -->
        <button id="mobile-menu-btn" class="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>

      <!-- Drawer Menu Mobile -->
      <div id="mobile-menu-drawer" class="hidden lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-3 pt-2 pb-4 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
        ${mobileMenuHTML}
      </div>
    </header>
  `;

  // Toggle buka/tutup menu HP
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("mobile-menu-drawer").classList.toggle("hidden");
  });

  // Render ikon Lucide
  if (window.lucide) lucide.createIcons();
});
