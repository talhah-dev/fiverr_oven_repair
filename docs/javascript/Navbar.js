const navbar = document.getElementById("navbar");

navbar.innerHTML = `
<header id="siteHeader" class="fixed inset-x-0 top-0 z-50">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div
      id="navBar"
      class="relative mt-3 flex items-center justify-between rounded-full px-3 py-2.5 transition-all duration-300"
    >
      <button
        id="menuBtn"
        type="button"
        aria-label="Open menu"
        class="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080] ring-1 ring-[#000080]/15 transition hover:bg-[#000080]/15 active:scale-[0.98]"
      >
        <i class="fa-solid fa-bars text-base"></i>
      </button>

      <a href="index.html" class="md:absolute left-1/2 md:-translate-x-1/2 inline-flex items-center gap-2">
        <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#000080] text-white shadow-sm shadow-[#000080]/25">
          <i class="fa-brands fa-opencart"></i>
        </span>
        <span id="brandText" class="hidden text-base font-extrabold tracking-tight sm:inline">Oven Repair</span>
      </a>

      <div class="md:flex hidden items-center gap-2 sm:gap-3">
        <a
          href="tel:+18883203544"
          class="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ring-1 backdrop-blur transition"
          id="phoneBtn"
        >
          <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1">
            <i class="fa-solid fa-phone"></i>
          </span>
          <span class="hidden sm:inline">(888) 320-3544</span>
        </a>

        <a
          href="contact.html"
          class="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 active:translate-y-0"
          id="ctaBtn"
        >
          <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1">
            <i class="fa-solid fa-calendar-check"></i>
          </span>
          <span class="hidden sm:inline">Book a Repair</span>
        </a>
      </div>
    </div>
  </div>

  <div
    id="menuOverlay"
    class="fixed inset-0 z-50 hidden bg-slate-950/40 backdrop-blur-sm opacity-0 transition-opacity duration-300"
  ></div>

  <aside
    id="menuPanel"
    class="fixed left-0 overflow-y-auto top-0 z-[60] h-full w-[86%] max-w-sm -translate-x-full bg-white shadow-2xl shadow-slate-900/15 ring-1 ring-slate-200 transition-transform duration-300 ease-out"
  >
    <div class="flex items-center justify-between px-5 py-5 ">
      <a href="index.html" class="inline-flex items-center gap-3">
        <span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#000080] text-white">
          <i class="fa-brands fa-opencart"></i>
        </span>
        <div class="leading-tight">
          <p class="text-base font-extrabold tracking-tight text-slate-900">Oven Repair</p>
          <p class="text-xs font-semibold text-slate-500">Fast • Safe • Reliable</p>
        </div>
      </a>

      <button
        id="closeBtn"
        type="button"
        aria-label="Close menu"
        class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-100 active:scale-[0.98]"
      >
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
    </div>

    <div class="px-5">
      <div class="rounded-[1.75rem] hidden bg-[#000080]/5 p-4 ring-1 ring-[#000080]/10">
        <div class="flex items-start gap-3">
          <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#000080] ring-1 ring-[#000080]/15">
            <i class="fa-solid fa-bolt"></i>
          </span>
          <div>
            <p class="text-sm font-bold text-slate-900">Same-day service available</p>
            <p class="mt-1 text-sm text-slate-600">Request a quote and we’ll reach out quickly.</p>
          </div>
        </div>

        <div class="mt-4 flex gap-2">
          <a
            href="contact.html"
            class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#000080] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#000080]/20 transition hover:-translate-y-0.5"
          >
            <i class="fa-solid fa-clipboard-list"></i>
            Get Quote
          </a>
          <a
            href="tel:+18883203544"
            class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#000080] ring-1 ring-[#000080]/20 transition hover:bg-slate-50"
          >
            <i class="fa-solid fa-phone"></i>
            Call
          </a>
        </div>
      </div>

      <nav class="mt-6">
        <ul class="space-y-2">
          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="about.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-circle-info"></i></span>
            About
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="oven-repair.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-screwdriver-wrench"></i></span>
            Oven Repair
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="oven-installation.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-plug-circle-bolt"></i></span>
            Oven Installation
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="oven-maintenance.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-screwdriver-wrench"></i></span>
            Oven Maintenance
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="emergency-oven-repair.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFA500]/15 text-slate-900 ring-1 ring-[#FFA500]/25"><i class="fa-solid fa-triangle-exclamation"></i></span>
            Emergency Oven Repair
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="oven-parts.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-gears"></i></span>
            Oven Parts
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="faq.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-circle-question"></i></span>
            FAQ
          </a></li>

          <li><a class="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 transition" href="contact.html">
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080]"><i class="fa-solid fa-envelope"></i></span>
            Contact
          </a></li>
        </ul>
      </nav>

      <div class="h-8"></div>
    </div>
  </aside>
</header>
`;

const navBar = document.getElementById("navBar");
const phoneBtn = document.getElementById("phoneBtn");
const ctaBtn = document.getElementById("ctaBtn");
const brandText = document.getElementById("brandText");

const setNavbarStyle = () => {
  navBar.className =
    "relative mt-3 flex items-center justify-between rounded-full px-3 py-2.5 transition-all duration-300 bg-white/70 ring-1 ring-slate-200 shadow-lg shadow-slate-900/5 backdrop-blur";
  phoneBtn.className =
    "inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 backdrop-blur transition hover:bg-white";
  phoneBtn.querySelector("span").className =
    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#000080]/10 text-[#000080] ring-1 ring-[#000080]/15";
  ctaBtn.className =
    "inline-flex items-center gap-2 rounded-full bg-[#000080] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#000080]/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#000080]/25 active:translate-y-0";
  ctaBtn.querySelector("span").className =
    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20";
  if (brandText) brandText.className = "hidden text-base font-extrabold tracking-tight text-slate-900 sm:inline";
};

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("menuOverlay");
const panel = document.getElementById("menuPanel");

const openMenu = () => {
  overlay.classList.remove("hidden");
  requestAnimationFrame(() => {
    overlay.classList.remove("opacity-0");
    overlay.classList.add("opacity-100");
    panel.classList.remove("-translate-x-full");
    panel.classList.add("translate-x-0");
  });
  document.documentElement.style.overflow = "hidden";
};

const closeMenu = () => {
  overlay.classList.remove("opacity-100");
  overlay.classList.add("opacity-0");
  panel.classList.remove("translate-x-0");
  panel.classList.add("-translate-x-full");
  setTimeout(() => overlay.classList.add("hidden"), 300);
  document.documentElement.style.overflow = "";
};

menuBtn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
window.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

setNavbarStyle();
