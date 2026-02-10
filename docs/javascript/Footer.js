const footer = document.getElementById('footer')
footer.innerHTML = `
<footer class="relative overflow-hidden">
  <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1723640583624-05b8dfcbfc1d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center"></div>
  <div class="absolute inset-0 bg-black/55"></div>
  <div class="absolute inset-0 opacity-[0.10]" style="background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,.85) 1px, transparent 0); background-size: 30px 30px;"></div>

  <div class="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <a href="index.html" class="inline-flex items-center gap-3">
          <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20">
            <i class="fa-brands fa-opencart"></i>
          </span>
          <span class="text-lg font-extrabold tracking-tight text-white">Oven Repair</span>
        </a>

        <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
          Fast, reliable oven repair, installation, maintenance, and emergency service. Upfront estimates, premium parts, and professional technicians.
        </p>

        <div class="mt-6 flex flex-col gap-3">
          <a href="tel:+18883203544" class="inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15">
            <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <i class="fa-solid fa-phone"></i>
            </span>
            <span>(888) 320-3544</span>
          </a>

          <div class="inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/90 ring-1 ring-white/20 backdrop-blur">
            <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <i class="fa-solid fa-clock"></i>
            </span>
            <span>Mon–Sun • 7 a.m. – 9 p.m.</span>
          </div>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/15">
            <i class="fa-brands fa-facebook-f"></i>
          </a>
          <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/15">
            <i class="fa-brands fa-instagram"></i>
          </a>
          <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/15">
            <i class="fa-brands fa-x-twitter"></i>
          </a>
        </div>
      </div>

      <div class="lg:col-span-8">
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p class="text-sm font-extrabold text-white tracking-wide">Quick Links</p>
            <ul class="mt-4 space-y-3 text-sm">
              <li><a class="text-white/85 hover:text-white" href="index.html">Home</a></li>
              <li><a class="text-white/85 hover:text-white" href="about.html">About</a></li>
              <li><a class="text-white/85 hover:text-white" href="faq.html">FAQ</a></li>
              <li><a class="text-white/85 hover:text-white" href="contact.html">Contact</a></li>
            </ul>
          </div>

          <div>
            <p class="text-sm font-extrabold text-white tracking-wide">Services</p>
            <ul class="mt-4 space-y-3 text-sm">
              <li><a class="text-white/85 hover:text-white" href="oven-repair.html">Oven Repair</a></li>
              <li><a class="text-white/85 hover:text-white" href="oven-installation.html">Oven Installation</a></li>
              <li><a class="text-white/85 hover:text-white" href="oven-maintenance.html">Oven Maintenance</a></li>
              <li><a class="text-white/85 hover:text-white" href="emergency-oven-repair.html">Emergency Oven Repair</a></li>
              <li><a class="text-white/85 hover:text-white" href="oven-parts.html">Oven Parts</a></li>
            </ul>
          </div>

          <div>
            <p class="text-sm font-extrabold text-white tracking-wide">Get Help</p>
            <ul class="mt-4 space-y-3 text-sm">
              <li class="text-white/85">Need urgent service? Call anytime.</li>
              <li>
                <a class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#000080] shadow-sm transition hover:-translate-y-0.5 hover:bg-white/95"
                   href="contact.html">
                  <i class="fa-solid fa-clipboard-list"></i>
                  Request a Free Quote
                </a>
              </li>
              <li class="text-white/70 text-xs leading-relaxed">
                This site connects customers with local professionals. All service providers are independent and responsible for their work, licensing, and insurance.
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-10 rounded-[2rem] bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-start gap-4">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20">
                <i class="fa-solid fa-bolt"></i>
              </span>
              <div>
                <p class="font-semibold text-white">Same-day service available</p>
                <p class="mt-1 text-sm text-white/80">Book now and we’ll reach out quickly to confirm.</p>
              </div>
            </div>
            <a href="tel:+18883203544" class="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFA500] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5">
              <i class="fa-solid fa-phone"></i>
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 border-t border-white/20 py-6">
      <div class="flex flex-col gap-3 text-center text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p>©2026 Oven Repair. All rights reserved.</p>
        <p class="inline-flex items-center justify-center gap-2">
          <a class="hover:text-white" href="contact.html">Contact</a>
          <span class="text-white/40">•</span>
          <a class="hover:text-white" href="faq.html">FAQ</a>
        </p>
      </div>
    </div>
  </div>
</footer>

`