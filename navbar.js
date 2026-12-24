const SITE_CONFIG = {
  title: "ISMUBA & SDI",
  subtitle: "SMK Muhammadiyah Wonosari",
  logoUrl: "https://raw.githubusercontent.com/isdikanada/isdikanada.github.io/refs/heads/main/iSDM.png",
  menus: [
    {
      label: "Giat Gukar",
      icon: "users",
      url: "/index.html",
      submenus: [
        { label: "Presensi Giat", url: "/index.html" },
        { label: "Dinas Luar", url: "/perdina.html" },
        { label: "Rekapitulasi", url: "/rekap-gukar.html" }
      ]
    },
  <!--   {
  //    label: "Perdina",
  //    icon: "navigation",
  //    url: "/perdina/index.html",
  //    submenus: [
  //      { label: "Perdina", url: "/perdina/index.html" },
  //      { label: "Rekapitulasi", url: "/perdina/rekap-perjalanan.html" }
  //    ]
    }, -->
    {
      label: "TPA",
      icon: "book-open",
      url: "/tpa-baitulilmi/index.html",
      submenus: [
        { label: "Rekap Presensi", url: "/tpa-baitulilmi/index.html" },
        { label: "Capaian Hafalan", url: "/tpa-baitulilmi/hafalan.html" },
        { label: "Wisuda TPA 2027", url: "/tpa-baitulilmi/wisuda-2027.html" },
        { label: "Wisuda TPA 2026", url: "/tpa-baitulilmi/wisuda-2026.html" }
      ]
    },
    {
      label: "Keputrian",
      icon: "sparkles",
      url: "/keputrian/index.html", // Sesuaikan nama folder jika berbeda
      submenus: [
        { label: "Presensi Keputrian", url: "/keputrian/index.html" },
        { label: "Rekapitulasi", url: "/keputrian/rekap.html" }
      ]
    },
    {
      label: "Praktik Al-Islam",
      icon: "clipboard-check",
      url: "/praktik-aik/index.html",
      submenus: [
        { label: "Instrumen Praktik", url: "/praktik-aik/index.html" },
        { label: "Nilai Praktik", url: "/praktik-aik/nilai-praktik.html" },
        { label: "Rekapitulasi Nilai", url: "/praktik-aik/rekap-praktik.html" }
      ]
    },
    {
      label: "Teka-Teki",
      icon: "puzzle",
      url: "/teka-teki.html"
    }
  ]
};

// Normalisasi path agar "/" dan "/index.html" dianggap sama saat cek menu aktif
function normalizePath(path) {
  let clean = path.replace(/\/+/g, "/");
  if (clean.endsWith("/")) clean += "index.html";
  return clean.toLowerCase();
}

document.addEventListener("DOMContentLoaded", () => {
  const currentPath = normalizePath(window.location.pathname);
  const container = document.getElementById("app-navbar");
  if (!container) return;

  let desktopMenuHTML = "";
  let mobileMenuHTML = "";

  SITE_CONFIG.menus.forEach((menu, idx) => {
    const hasSub = menu.submenus && menu.submenus.length > 0;
    const isParentActive =
      normalizePath(menu.url) === currentPath ||
      (hasSub && menu.submenus.some(s => normalizePath(s.url) === currentPath));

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
        const isSubActive = normalizePath(sub.url) === currentPath;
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
        const isSubActive = normalizePath(sub.url) === currentPath;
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
        
        <a href="/index.html" class="flex items-center gap-3 shrink-0">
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
