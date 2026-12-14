const SITE_CONFIG = {
  title: "ISMUBA & SDI",
  subtitle: "SMK Muhammadiyah Wonosari",
  logoUrl: "https://sites.google.com/sitesv-images-rt/APXyLQfb75AO2C2FcGta962yHE2AlfGWMT7n5xOzGHNJd8lmzAKzLGPRxQqe9C-SrWkXswXUHalxOurevv2rikAVQ-wVyRQLZ3NO0qr9McLaT4lSvM8L24qDJOrxBOPCrC0LsR-c1zkaDxTnMy0S1Y1-rqR80T2ZNdWhV2Netzq3oIusfSG6gVB64DW4C8Z7mkI=w16383", // Ganti dengan URL logo atau file logo.png Anda
  menus: [
    {
      label: "Giat Gukar",
      icon: "users",
      url: "index.html",
      submenus: [
        { label: "Presensi Giat", url: "index.html" },
        { label: "Rekapitulasi", url: "rekap-gukar.html" }
      ]
    },
    {
      label: "TPA",
      icon: "book-open",
      url: "tpa-presensi.html",
      submenus: [
        { label: "Rekap Presensi", url: "tpa-rekap.html" },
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
        { label: "Nilai Praktik", url: "nilai-praktik.html" },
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

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const container = document.getElementById("app-navbar");
  if (!container) return;

  let desktopMenuHTML = "";
  let mobileMenuHTML = "";

  SITE_CONFIG.menus.forEach((menu, idx) => {
    const hasSub = menu.submenus && menu.submenus.length > 0;
    const isParentActive = menu.url === currentPage || (hasSub && menu.submenus.some(s => s.url === currentPage));

    const activeDesktopClass = isParentActive
      ? "bg-gradient-to-r from-[#064E3B] to-[#047857] text-white shadow-md shadow-emerald-950/20"
      : "text-slate-600 hover:bg-emerald-900/5 hover:text-[#064E3B]";

    if (!hasSub) {
      desktopMenuHTML += `
        <a href="${menu.url}" class="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-sm font-semibold transition-all ${activeDesktopClass}">
          <i data-lucide="${menu.icon}" class="w-4 h-4"></i>
          <span>${menu.label}</span>
        </a>`;

      mobileMenuHTML += `
        <a href="${menu.url}" class="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold ${isParentActive ? 'bg-emerald-50 text-[#064E3B]' : 'text-slate-700 hover:bg-slate-50'}">
          <i data-lucide="${menu.icon}" class="w-4 h-4 text-[#064E3B]"></i>
          <span>${menu.label}</span>
        </a>`;
    } else {
      const desktopSubItems = menu.submenus.map(sub => {
        const isSubActive = sub.url === currentPage;
        return `
          <a href="${sub.url}" class="block px-4 py-2.5 text-sm rounded-xl transition-colors ${isSubActive ? 'bg-emerald-50 text-[#064E3B] font-bold' : 'text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900'}">
            ${sub.label}
          </a>`;
      }).join("");

      desktopMenuHTML += `
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-sm font-semibold transition-all ${activeDesktopClass}">
            <i data-lucide="${menu.icon}" class="w-4 h-4"></i>
            <span>${menu.label}</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5 opacity-75 transition-transform group-hover:rotate-180"></i>
          </button>
          <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 mt-1.5 w-52 bg-white/95 backdrop-blur-2xl border border-emerald-900/10 rounded-2xl shadow-xl shadow-emerald-950/10 p-1.5 z-50">
            ${desktopSubItems}
          </div>
        </div>`;

      const mobileSubItems = menu.submenus.map(sub => {
        const isSubActive = sub.url === currentPage;
        return `
          <a href="${sub.url}" class="block pl-11 pr-4 py-2 text-sm rounded-xl ${isSubActive ? 'text-[#064E3B] font-bold bg-emerald-50/80' : 'text-slate-600 font-medium hover:text-slate-900'}">
            • ${sub.label}
          </a>`;
      }).join("");

      mobileMenuHTML += `
        <div class="space-y-1">
          <button onclick="document.getElementById('mob-sub-${idx}').classList.toggle('hidden')" class="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold ${isParentActive ? 'bg-emerald-50/80 text-[#064E3B]' : 'text-slate-700 hover:bg-slate-50'}">
            <span class="flex items-center gap-3">
              <i data-lucide="${menu.icon}" class="w-4 h-4 text-[#064E3B]"></i>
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

  container.innerHTML = `
    <header class="sticky top-0 z-50 bg-white/75 backdrop-blur-2xl border-b border-white/80 shadow-sm">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <a href="index.html" class="flex items-center gap-3 shrink-0">
          <img src="${SITE_CONFIG.logoUrl}" alt="Logo" class="w-9 h-9 rounded-xl object-cover border border-emerald-900/15 shadow-sm" />
          <div>
            <div class="font-extrabold text-[#022c22] text-sm sm:text-base leading-tight">${SITE_CONFIG.title}</div>
            <div class="text-[11px] font-medium text-emerald-800/80 hidden sm:block">${SITE_CONFIG.subtitle}</div>
          </div>
        </a>

        <nav class="hidden lg:flex items-center gap-1">
          ${desktopMenuHTML}
        </nav>

        <button id="mobile-menu-btn" class="lg:hidden p-2 rounded-xl text-[#064E3B] hover:bg-emerald-900/10 focus:outline-none">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>

      <div id="mobile-menu-drawer" class="hidden lg:hidden bg-white/95 backdrop-blur-2xl border-b border-emerald-900/10 px-4 pt-2 pb-4 space-y-1 shadow-xl max-h-[80vh] overflow-y-auto">
        ${mobileMenuHTML}
      </div>
    </header>
  `;

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("mobile-menu-drawer").classList.toggle("hidden");
  });

  if (window.lucide) lucide.createIcons();
});
