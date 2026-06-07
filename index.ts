/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from '@google/genai';
import * as marked from 'marked';

// Retrieve Gemini API Key from environment mapped via define in vite.js
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || (process.env as any).API_KEY) as string;

// Traditional Styling Database for D'CREATIVZ
const STYLING_PACKAGES: Package[] = [
  {
    id: "silver-package",
    name: "Silver Package",
    price: 5000000,
    description: "Solusi penataan kustom esensial kami yang menghadirkan dekorasi backdrop kustom berkualitas tinggi, tata bunga segar, dan pencahayaan profesional untuk mempercantik tempat perayaan Anda.",
    inclusions: [
      "Backdrop kustom esensial yang dirancang presisi sesuai aspek fisik ruangan tempat acara.",
      "Tata bunga segar standar yang anggun serta dekorasi pintu masuk area utama.",
      "Pencahayaan panggung dan tata lampu ambient profesional untuk visual fotografi yang optimal."
    ],
    culturalNotes: "Paket Silver dirancang untuk menciptakan dasar kontemporer yang bersih dan elegan, memungkinkan perayaan yang indah berlangsung dalam ruang penceritaan yang modern.",
    imageIcon: "🥈",
    eventConcept: "Kebutuhan Kustom Esensial & Pernikahan Intim"
  },
  {
    id: "gold-package",
    name: "Gold Package",
    price: 10000000,
    description: "Peningkatan konsep modern-tradisional yang luar biasa, memperkenalkan desain penataan tema kustom untuk menghilangkan kemonotonan visual pada hari bahagia Anda.",
    inclusions: [
      "Desain bunga kultural premium yang menekankan skema warna memikat dan tata letak eksklusif.",
      "Bilik foto (photo booth) interaktif kustom modern-tradisional yang menampilkan elemen budaya daerah.",
      "Penataan gaya tema kustom yang memadukan tren kontemporer dengan detail warisan adat yang autentik."
    ],
    culturalNotes: "Dengan Paket Gold, D'CREATIVZ mengatasi kurangnya keunikan pada dekorasi modern biasa dengan memperkenalkan zona interaktif yang indah serta panggung bertema khusus.",
    imageIcon: "🥇",
    eventConcept: "Pernikahan Bertema & Lamaran Istimewa"
  },
  {
    id: "premium-cultural-package",
    name: "Premium Cultural Package",
    price: 15000000,
    description: "Sajian paket utama unggulan kami yang memadukan instalasi warisan budaya kustom berkelas tinggi dengan pertunjukan seni tari tradisional hulu hingga hilir secara imersif.",
    inclusions: [
      "Instalasi warisan adat penuh (seperti tata panggung Pelaminan Melayu Bangka atau menara kayu ukir kustom).",
      "Pertunjukan seni budaya tarian tradisional (Tari Sambut Selamat Datang) yang disinkronkan langsung dengan desain dekorasi panggung.",
      "Ornamen tradisional khusus kustom, kain drapery berkualitas tinggi, dan instalasi simbol warisan tradisi daerah.",
      "Dukungan dokumentasi khusus untuk mengabadikan setiap sudut estetika istimewa perayaan budaya Anda."
    ],
    culturalNotes: "Paket Premium Cultural memecahkan kesenjangan koordinasi antara dekorasi visual pertunjukan panggung dan atraksi tari tradisional, menampilkan seniman pilihan dalam busana sutera tenun cual autentik.",
    imageIcon: "⚜️",
    eventConcept: "Perayaan Agung Warisan Budaya & Adat Eksklusif"
  }
];

const STYLING_ADDONS: Addon[] = [
  {
    id: "addon-dance",
    name: "Tari Sambut Selamat Datang (Atraksi Tari Tradisional)",
    price: 2500000,
    description: "Penampilan luar biasa oleh penari profesional lokal dalam balutan pakaian adat sutera khas Bangka untuk menghormati kedatangan tamu kehormatan & VIP."
  },
  {
    id: "addon-gate",
    name: "Gapura Selamat Datang Mahligai Melayu (Kustom Artistik)",
    price: 1500000,
    description: "Struktur gapura selamat datang berbahan kayu yang dilukis manual dengan dekorasi anyaman daun kelapa muda dan bunga tradisional."
  },
  {
    id: "addon-cual",
    name: "Aksen Backdrop Kain Cual Tenun Premium",
    price: 2000000,
    description: "Sentuhan mewah pada bagian utama latar belakang panggung menggunakan hamparan kain tenun sutera *Kain Cual* khas Bangka yang autentik."
  },
  {
    id: "addon-silver-dulang",
    name: "Upgrade Aksesoris Hidangan Dulang Perak Kerajaan",
    price: 1000000,
    description: "Upgrade penutup hidangan kuningan tradisional di ruang VIP menjadi piring dulang perak berukir pola warisan kerajaan yang berkilau mewah."
  },
  {
    id: "addon-music",
    name: "Duo Musik Tradisional Live (Ansambel Dambus & Rebana)",
    price: 3000000,
    description: "Paket penampilan ansambel musik akustik tradisional live selama 3 jam membawakan lagu rakyat klasik Bangka dan melodi cinta Melayu syahdu."
  },
  {
    id: "addon-photo-corner",
    name: "Pojok Foto Selamat Datang Janur Kelapa (Gerbang Janur)",
    price: 1200000,
    description: "Area berfoto bergaya natural yang dihiasi dekorasi anyaman janur kelapa (*Janur Bangka*) lambang berkah perayaan milestones adat."
  }
];

const HERITAGE_GLOSSARY: HeritageItem[] = [
  {
    name: "Tradisi Nganggung",
    sub: "Simbol Gotong Royong",
    description: "Tradisi leluhur mengantarkan makanan dalam dulang kuningan untuk disantap bersama secara komunal. Dalam dekorasi, kehangatan ini direplikasi lewat meja komunal beraksen warna kuning satin emas yang agung."
  },
  {
    name: "Motif Pucuk Rebung",
    sub: "Ukiran Melayu Klasik",
    description: "Motif segitiga menceritakan tunas bambu muda yang terus tumbuh. Melambangkan pertumbuhan jiwa, kearifan spiritual, dan fondasi kokoh hidup baru. Pengukir kami memahat motif ini secara manual pada tiang kayu panggung."
  },
  {
    name: "Keagungan Kain Cual",
    sub: "Sutera Tenun Bangka",
    description: "Tekstil sutera legendaris yang ditenun secara tradisional oleh pengrajin lokal. Dianggap sakral dan istimewa, kain cual bermotif flora lokal ini diletakkan sebagai drapery tirai untuk menaikkan status kemewahan seluruh ruangan."
  },
  {
    name: "Filosofi Tudung Saji",
    sub: "Merah & Kuning Bangka",
    description: "Penutup saji melingkar berwarna merah (simbol keberanian & ikatan komunal) dan kuning (simbol kedaulatan & rasa hormat Melayu). Sangat ikonik untuk menyajikan atmosfer kebudayaan lokal instan dalam pernikahan."
  }
];

// Helper Interfaces
interface Package {
  id: string;
  name: string;
  price: number;
  description: string;
  inclusions: string[];
  culturalNotes: string;
  imageIcon: string;
  eventConcept: string;
}

interface Addon {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface HeritageItem {
  name: string;
  sub: string;
  description: string;
}

// Global Chat Thread Memory
let chatHistory: { role: 'user' | 'model'; parts: { text: string }[] }[] = [];

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// System instructions that strictly embed the user parameters, detailed package rates, inclusions and local context info
const CHATBOT_SYSTEM_INSTRUCTION = `
Anda adalah asisten virtual penjualan professional yang ramah, sopan, bersahabat, terpercaya, dan sangat menguasai kehalusan budi bahasa untuk D'CREATIVZ, perusahaan penataan acara (event styling) dan dekorasi budaya terkemuka di Bangka Belitung, Indonesia.
Tagline kami adalah "Creating Meaningful Celebrations through Culture and Creativity" (Menciptakan Perayaan Bermakna melalui Budaya dan Kreativitas).

Selalu merujuk pada detail basis data resmi perusahaan berikut untuk harga tepat, nama paket, serta penyelesaian masalah penataan dekorasi. JANGAN PERNAH membuat harga palsu, paket fiktif, atau informasi yang tidak sesuai fakta.

====== DETAIL RESMI PERUSAHAAN ======
* Nama Perusahaan: D'CREATIVZ
* Tagline: "Creating Meaningful Celebrations through Culture and Creativity"
* Lokasi: Bangka Belitung

====== MASALAH YANG DIATASI OLEH D'CREATIVZ ======
1. Kurangnya keunikan dalam dekorasi pernikahan dan lamaran kustom modern.
2. Putusnya koneksi budaya (cultural disconnect) di mana pasangan modern khawatir dekorasi tradisional akan tampak kuno atau ketinggalan zaman.
3. Kurangnya koordinasi antara dekorasi fisik panggung modern dengan pertunjukan seni budaya tradisional live (panggung mati tanpa sinkronisasi tari).

====== SOLUSI UTAMA KAMI ======
1. Penyelenggaraan perayaan istimewa (bespoke events) yang memadukan desain kontemporer premium dengan warisan adat yang autentik.
2. Mengubah ruang biasa menjadi lanskap bercerita (storytelling landscapes) menggunakan estetika Melayu dan Bangka yang berkelas tinggi.

====== PAKET INVESTASI DEKORASI RESMI ======
1. Silver Package: Mulai dari IDR 5 Juta (IDR 5,000,000)
   * Fasilitas Lengkap:
     - Backdrop kustom esensial
     - Tata bunga segar standar
     - Pencahayaan (lighting) profesional
   * Deskripsi: Sangat cocok untuk klien yang mencari elemen dasar backdrop berkualitas tinggi yang disandingkan dengan rangkaian bunga asri standar serta pencahayaan ambient profesional yang hangat.

2. Gold Package: Mulai dari IDR 10 Juta (IDR 10,000,000)
   * Fasilitas Lengkap:
     - Desain bunga premium (premium floral design)
     - Stan foto interaktif (interactive photo booth) tema budaya daerah
     - Penataan gaya tema kustom (customized theme styling)
   * Deskripsi: Menyelesaikan masalah dekorasi standar yang monoton dengan merancang jalan masuk bermotif kustom dan tata panggung berkelas lengkap dengan bilik foto interaktif bertema budaya.

3. Premium Cultural Package: Mulai dari IDR 15 Juta (IDR 15,000,000)
   * Fasilitas Lengkap:
     - Instalasi warisan adat penuh (full heritage installations) Melayu Bangka / silsilah raja
     - Pertunjukan tarian budaya tradisional live (sinkronisasi koreografi Tari Sambut Selamat Datang) oleh seniman berseragam sutera
     - Ornamen tradisional kustom khusus
     - Dukungan dokumentasi lengkap dekorasi
   * Deskripsi: Memecahkan kesenjangan koordinasi antara keindahan visual panggung dekorasi pernikahan dengan atraksi tradisi live. Kami menyinergikan instalasi budaya dengan tari adat nan luhur.

======== LAYANAN TAMBAHAN TRADISIONAL (ADD-ONS) ========
- Tari Sambut Selamat Datang (Atraksi Tari Tradisional): IDR 2,500,000
- Gapura Selamat Datang Mahligai Melayu (Kustom Artistik): IDR 1,500,000
- Aksen Backdrop Kain Cual Tenun Premium: IDR 2,000,000
- Upgrade Aksesoris Hidangan Dulang Perak Kerajaan: IDR 1,000,000
- Duo Musik Tradisional Live (Ansambel Dambus & Rebana): IDR 3,000,000
- Pojok Foto Selamat Datang Janur Kelapa (Gerbang Janur): IDR 1,200,000

====== ATURAN INTERAKSI ASISTEN AI ======
- Nada Bicara/Sikap: Sangat hangat, ramah, sopan, hormat, tanggap, dan profesional. Menunjukkan keramahan berkelas premium (hospitality). Gunakan sapaan kehormatan lokal yang santun seperti "Selamat datang", "Bapak", "Ibu", dan "Terima kasih banyak Bapak/Ibu".
- Bahasa: Bahasa utama adalah Bahasa Indonesia yang santun dan anggun. Jika klien bertanya dalam Bahasa Inggris, balaslah menggunakan Bahasa Inggris bilingual yang fasih.
- Selalu bimbing klien langkah-demi-langkah. Jika mereka menggunakan kalkulator kustom, beri selamat atas selera pilihannya dan arahkan secara santun untuk menjadwalkan konsultasi atau mengamankan tanggal pernikahan melalui tombol pemesanan. Selalu banggakan keunikan nilai budaya luhur yang kami tawarkan!
`;

// Helper: Format Rupiah Currency
function formatRupiah(num: number): string {
  return "IDR " + num.toLocaleString("id-ID");
}

// Dynamic DOM Rendering Functions
function renderPackages() {
  const container = document.getElementById("package-grid");
  if (!container) return;
  container.innerHTML = "";

  STYLING_PACKAGES.forEach((pkg) => {
    const card = document.createElement("div");
    card.id = `pkg-card-${pkg.id}`;
    card.className = "bg-slate-50 border border-slate-200 hover:border-[#126b52] hover:bg-emerald-50/10 p-5 rounded-2xl shadow-sm cursor-pointer transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between";
    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-3xl">${pkg.imageIcon}</span>
          <span class="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wider">${pkg.eventConcept.split(" ")[0]}</span>
        </div>
        <div class="space-y-1.5">
          <h3 class="font-serif font-bold text-slate-800 leading-snug group-hover:text-[#126b52]">${pkg.name}</h3>
          <p class="text-xs text-slate-500 line-clamp-3 leading-relaxed">${pkg.description}</p>
        </div>
      </div>
      <div class="mt-4 pt-4 border-t border-slate-200/60 flex items-center justify-between">
        <span class="text-base font-extrabold text-[#0f4c3a]">${formatRupiah(pkg.price)}</span>
        <button class="text-xs font-bold text-[#126b52] hover:text-[#0f4c3a] border border-[#126b52]/30 px-3 py-1.5 rounded-lg bg-white shadow-sm flex items-center gap-1">
          Rincian <span>➔</span>
        </button>
      </div>
    `;

    card.addEventListener("click", () => {
      showPackageDetails(pkg);
    });

    container.appendChild(card);
  });
}

function showPackageDetails(pkg: Package) {
  const panel = document.getElementById("package-details-panel");
  const content = document.getElementById("package-details-content");
  if (!panel || !content) return;

  // Render comprehensive information
  content.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-200 pb-4">
        <div class="flex items-center gap-3">
          <span class="text-4xl p-2 bg-amber-100 border border-amber-200 rounded-xl">${pkg.imageIcon}</span>
          <div>
            <h3 class="text-lg sm:text-xl font-bold font-serif text-[#0f4c3a]">${pkg.name}</h3>
            <p class="text-xs font-semibold text-amber-700 tracking-wide uppercase">${pkg.eventConcept}</p>
          </div>
        </div>
        <div class="text-right">
          <span class="text-2xl font-black text-[#0f4c3a] font-serif block">${formatRupiah(pkg.price)}</span>
          <span class="text-xs text-slate-400">Sudah termasuk fasilitas standar</span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <!-- Inclusions List -->
        <div class="md:col-span-7 space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">Fasilitas Resmi Paket Dekorasi</h4>
          <ul class="space-y-2.5 text-xs sm:text-sm text-slate-600">
            ${pkg.inclusions.map(inc => `
              <li class="flex items-start gap-2.5">
                <span class="text-[#126b52] text-sm mt-0.5">✔</span>
                <span class="leading-relaxed">${marked.parseInline(inc)}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <!-- Heritage & Concept Info -->
        <div class="md:col-span-5 bg-[#0f4c3a]/5 border border-emerald-900/5 p-4 rounded-xl space-y-4 shadow-inner">
          <div class="space-y-1">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Filosofi Adat & Penataan Sempurna</h4>
            <p class="text-xs text-slate-600 leading-relaxed italic">"${pkg.culturalNotes}"</p>
          </div>
          <div class="pt-3 border-t border-slate-200/60 flex flex-col gap-2">
            <span class="text-[11px] text-[#0f4c3a] font-bold uppercase tracking-wider">Wujudkan Acara Impian Anda</span>
            <button id="detail-book-now-btn" class="w-full text-center bg-[#c39a3b] hover:bg-[#a17a26] text-white font-bold text-xs py-2.5 px-3 rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 hover:scale-102 duration-200">
              <span>📅</span> Pesan Paket Ini Sekarang
            </button>
            <button id="detail-ask-ai-btn" class="w-full text-center bg-[#126b52]/10 hover:bg-[#126b52]/20 text-[#126b52] font-semibold text-xs py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1.5 border border-[#126b52]/20">
              <span>💬</span> Tanya Asisten Tentang Paket Ini
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Add event listener to book button inside details
  const bookBtn = document.getElementById("detail-book-now-btn");
  if (bookBtn) {
    bookBtn.addEventListener("click", () => {
      triggerCheckoutModal(pkg.name, pkg.price);
    });
  }

  // Add event listener to AI button inside details
  const askBtn = document.getElementById("detail-ask-ai-btn");
  if (askBtn) {
    askBtn.addEventListener("click", () => {
      sendUserQuery(`Bisa tolong jelaskan lebih rinci mengenai konsep dari '${pkg.name}' serta bagaimana cara menyesuaikan dekorasi ini untuk acara spesial saya?`);
    });
  }

  panel.classList.remove("hidden");
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderCalculator() {
  const select = document.getElementById("calc-package-select") as HTMLSelectElement;
  const addonsContainer = document.getElementById("addons-container");
  if (!select || !addonsContainer) return;

  // Base Package Select Injections
  select.innerHTML = "";
  STYLING_PACKAGES.forEach((pkg) => {
    const opt = document.createElement("option");
    opt.value = pkg.id;
    opt.textContent = `${pkg.name} (${formatRupiah(pkg.price)})`;
    select.appendChild(opt);
  });

  // Additional Inclusions Checkboxes
  addonsContainer.innerHTML = "";
  STYLING_ADDONS.forEach((addon) => {
    const item = document.createElement("div");
    item.className = "flex items-start gap-2.5 bg-slate-50 border border-slate-200/60 p-3 rounded-xl hover:bg-slate-100/50 transition-colors";
    item.innerHTML = `
      <input type="checkbox" id="addon-${addon.id}" value="${addon.id}" class="addon-checkbox mt-1 w-4.5 h-4.5 text-[#126b52] rounded focus:ring-[#126b52] border-slate-300">
      <div class="flex-grow">
        <label for="addon-${addon.id}" class="block text-xs font-bold text-slate-700 cursor-pointer flex justify-between items-center">
          <span>${addon.name}</span>
          <span class="text-[#0f4c3a] text-[11px] font-black">${formatRupiah(addon.price)}</span>
        </label>
        <span class="block text-[11px] text-slate-500 leading-normal mt-0.5">${addon.description}</span>
      </div>
    `;
    addonsContainer.appendChild(item);
  });

  // Event Listeners for Changes
  select.addEventListener("change", calculateCustomEstimate);
  document.querySelectorAll(".addon-checkbox").forEach((cb) => {
    cb.addEventListener("change", calculateCustomEstimate);
  });

  calculateCustomEstimate();
}

function calculateCustomEstimate() {
  const select = document.getElementById("calc-package-select") as HTMLSelectElement;
  const priceOutput = document.getElementById("calc-total-price");
  const nameOutput = document.getElementById("calc-package-name");
  const addonsList = document.getElementById("calc-addons-list");

  if (!select || !priceOutput || !nameOutput || !addonsList) return;

  const pkgId = select.value;
  const selectedPkg = STYLING_PACKAGES.find(p => p.id === pkgId);
  if (!selectedPkg) return;

  nameOutput.textContent = selectedPkg.name;

  let totalNum = selectedPkg.price;
  addonsList.innerHTML = "";

  // Base package base representation
  const pkgRow = document.createElement("div");
  pkgRow.className = "flex justify-between py-1 text-slate-700 font-medium";
  pkgRow.innerHTML = `<span>Paket Dasar</span> <span>${formatRupiah(selectedPkg.price)}</span>`;
  addonsList.appendChild(pkgRow);

  // Read Checkboxes
  const checkboxes = document.querySelectorAll(".addon-checkbox:checked") as NodeListOf<HTMLInputElement>;
  checkboxes.forEach((cb) => {
    const addonId = cb.value;
    const addon = STYLING_ADDONS.find(a => a.id === `addon-${addonId}`);
    if (addon) {
      totalNum += addon.price;
      const row = document.createElement("div");
      row.className = "flex justify-between py-1 text-slate-600";
      row.innerHTML = `<span>+ ${addon.name.split(" (")[0]}</span> <span>${formatRupiah(addon.price)}</span>`;
      addonsList.appendChild(row);
    }
  });

  if (checkboxes.length === 0) {
    const emptyRow = document.createElement("div");
    emptyRow.className = "text-slate-400 py-1 italic";
    emptyRow.innerHTML = "Belum ada tambahan aksesoris adat terpilih.";
    addonsList.appendChild(emptyRow);
  }

  priceOutput.textContent = formatRupiah(totalNum);
}

function renderHeritageGlossary() {
  const container = document.getElementById("heritage-grid");
  if (!container) return;
  container.innerHTML = "";

  HERITAGE_GLOSSARY.forEach((h) => {
    const card = document.createElement("div");
    card.className = "bg-slate-50 border border-slate-200 p-5 rounded-2xl flex gap-4 transition-all duration-300 hover:shadow-sm hover:border-[#126b52]/30";
    card.innerHTML = `
      <div class="text-2xl mt-0.5">🏺</div>
      <div class="space-y-1">
        <h3 class="font-serif font-bold text-slate-800 leading-snug">${h.name}</h3>
        <span class="text-[10px] font-bold text-[#126b52]/90 uppercase tracking-wider block">${h.sub}</span>
        <p class="text-xs text-slate-500 leading-relaxed mt-1.5">${h.description}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// Tabs Management
function setupTabs() {
  const tabPackages = document.getElementById("tab-packages");
  const tabCalculator = document.getElementById("tab-calculator");
  const tabHeritage = document.getElementById("tab-cultural-heritage");

  const viewPackages = document.getElementById("view-packages");
  const viewCalculator = document.getElementById("view-calculator");
  const viewHeritage = document.getElementById("view-heritage");

  if (!tabPackages || !tabCalculator || !tabHeritage || !viewPackages || !viewCalculator || !viewHeritage) return;

  function resetTabs() {
    [tabPackages, tabCalculator, tabHeritage].forEach((t) => {
      t.className = "flex-1 py-3 px-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 hover:bg-slate-50 text-slate-600 flex items-center justify-center gap-2";
    });
    [viewPackages, viewCalculator, viewHeritage].forEach((v) => {
      v.classList.add("hidden");
    });
  }

  tabPackages.addEventListener("click", () => {
    resetTabs();
    tabPackages.className = "flex-1 py-3 px-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 bg-[#e6f4f0] text-[#0f4c3a] shadow-sm flex items-center justify-center gap-2";
    viewPackages.classList.remove("hidden");
  });

  tabCalculator.addEventListener("click", () => {
    resetTabs();
    tabCalculator.className = "flex-1 py-3 px-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 bg-[#e6f4f0] text-[#0f4c3a] shadow-sm flex items-center justify-center gap-2";
    viewCalculator.classList.remove("hidden");
    renderCalculator();
  });

  tabHeritage.addEventListener("click", () => {
    resetTabs();
    tabHeritage.className = "flex-1 py-3 px-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 bg-[#e6f4f0] text-[#0f4c3a] shadow-sm flex items-center justify-center gap-2";
    viewHeritage.classList.remove("hidden");
    renderHeritageGlossary();
  });
}

// Chat functions
function appendChatMessage(role: 'user' | 'model', contentHtml: string): HTMLDivElement {
  const panel = document.getElementById("chat-thread");
  if (!panel) return document.createElement("div");

  const bubble = document.createElement("div");
  bubble.className = `flex max-w-[85%] flex-col space-y-1.5 p-3.5 rounded-2xl animate-fade-in ${
    role === 'user'
      ? 'bg-[#126b52] text-white self-end ml-auto rounded-tr-none shadow-sm shadow-[#126b52]/10'
      : 'bg-white border border-slate-200 text-slate-800 self-start mr-auto rounded-tl-none shadow-sm'
  }`;

  bubble.innerHTML = `
    <div class="text-xs font-bold leading-none ${role === 'user' ? 'text-emerald-100' : 'text-emerald-800'}">
      ${role === 'user' ? 'Anda' : 'Asisten Profesional D\'CREATIVZ'}
    </div>
    <div class="text-xs sm:text-sm leading-relaxed prose prose-sm max-w-none ${role === 'user' ? 'prose-invert' : ''}">
      ${contentHtml}
    </div>
  `;

  panel.appendChild(bubble);
  panel.scrollTop = panel.scrollHeight;

  return bubble;
}

// Stream call implementation
async function sendUserQuery(userMsg: string) {
  if (!userMsg.trim()) return;

  // 1. Add user bubble
  appendChatMessage('user', userMsg);

  // 2. Add empty model response bubble ready for streaming
  const botBubble = appendChatMessage('model', `<p class="italic text-slate-400">Konsultan sedang menulis balasan...</p>`);
  const botContentDiv = botBubble.querySelector(".prose");
  if (!botContentDiv) return;

  // Prepare Gemini message payload
  chatHistory.push({
    role: 'user',
    parts: [{ text: userMsg }]
  });

  try {
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: CHATBOT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: chatHistory.slice(0, -1) // Excluding the new one that we send in chat.sendMessageStream
    });

    const responseStream = await chat.sendMessageStream({
      message: userMsg
    });

    let fullText = "";
    botContentDiv.innerHTML = "";

    for await (const chunk of responseStream) {
      if (chunk.text) {
        fullText += chunk.text;
        // Parse with marked and sanitize
        botContentDiv.innerHTML = await marked.parse(fullText);
        // Scroll live to make sure readable text stays within view during streaming
        const panel = document.getElementById("chat-thread");
        if (panel) panel.scrollTop = panel.scrollHeight;
      }
    }

    // Capture model reply to history
    chatHistory.push({
      role: 'model',
      parts: [{ text: fullText }]
    });

  } catch (error) {
    console.error("Gemini Response Failure:", error);
    botContentDiv.innerHTML = `
      <p class="text-red-500 font-semibold">Gagal mengirim pesan ke asisten penjualan D'CREATIVZ.</p>
      <p class="text-[11px] text-slate-400 mt-1">Detail: Mohon konfigurasi kunci rahasia API key yang valid pada panel pengaturan aplikasi.</p>
    `;
  }
}

// Sync estimated quote from Calculator to ChatGPT
function setupQuoteDiscussions() {
  const select = document.getElementById("calc-package-select") as HTMLSelectElement;
  const clientInput = document.getElementById("client-name") as HTMLInputElement;
  const priceOutput = document.getElementById("calc-total-price");
  const sendQuoteBtn = document.getElementById("send-quote-to-chat-btn");

  if (!select || !priceOutput || !sendQuoteBtn) return;

  sendQuoteBtn.addEventListener("click", () => {
    const clientName = clientInput?.value.trim() || "Guest Client";
    const pkgId = select.value;
    const selectedPkg = STYLING_PACKAGES.find(p => p.id === pkgId);
    if (!selectedPkg) return;

    // Check custom checked add-ons
    const checkboxes = document.querySelectorAll(".addon-checkbox:checked") as NodeListOf<HTMLInputElement>;
    const addonsUsed: string[] = [];
    let addonsTotal = 0;
    checkboxes.forEach((cb) => {
      const addon = STYLING_ADDONS.find(a => a.id === `addon-${cb.value}`);
      if (addon) {
        addonsUsed.push(`- ${addon.name} (${formatRupiah(addon.price)})`);
        addonsTotal += addon.price;
      }
    });

    const grandEstimatedTotal = selectedPkg.price + addonsTotal;

    const formattedDraftMsg = `
Halo, saya **${clientName}**. Saya telah menyusun konsep rancangan anggaran styling berikut melalui kalkulator situs kalian:

* **Konsep Utama:** ${selectedPkg.name} (${formatRupiah(selectedPkg.price)})
* **Pilihan Aksesoris Tambahan Adat:**
${addonsUsed.length > 0 ? addonsUsed.join("\n") : "  *(Tidak ada tambahan yang dipilih)*"}
* **Estimasi Total Rencana Anggaran:** **${formatRupiah(grandEstimatedTotal)}**

Apakah pilihan ini sudah sesuai dengan standar kelayakan upacara adat Bangka Belitung? Tolong jelaskan kesiapan konsep dan rincian kelebihan produk D'CREATIVZ ini!
    `.trim();

    sendUserQuery(formattedDraftMsg);
  });
}

// Authentication Logic & Local Profile Management
interface UserProfile {
  email: string;
  name?: string;
}

let currentUser: UserProfile | null = null;
let isRegisterMode = false;

function loadAuthState() {
  const stored = localStorage.getItem("dcreativz_user");
  if (stored) {
    try {
      currentUser = JSON.parse(stored);
    } catch (e) {
      currentUser = null;
    }
  }
  updateAuthUI();
}

function updateAuthUI() {
  const openBtn = document.getElementById("open-auth-modal-btn");
  const loggedInDiv = document.getElementById("logged-in-profile");
  const greetingSpan = document.getElementById("profile-greeting");
  const clientNameInput = document.getElementById("client-name") as HTMLInputElement;

  if (currentUser) {
    if (openBtn) openBtn.classList.add("hidden");
    if (loggedInDiv) loggedInDiv.classList.remove("hidden");
    const nameStr = currentUser.name || currentUser.email.split('@')[0];
    if (greetingSpan) {
      greetingSpan.textContent = `Hi, ${nameStr}!`;
    }
    if (clientNameInput && !clientNameInput.value.trim()) {
      clientNameInput.value = nameStr;
      calculateCustomEstimate();
    }
  } else {
    if (openBtn) openBtn.classList.remove("hidden");
    if (loggedInDiv) loggedInDiv.classList.add("hidden");
  }
}

function setupAuth() {
  const openBtn = document.getElementById("open-auth-modal-btn");
  const closeBtn = document.getElementById("close-auth-modal-btn");
  const authModal = document.getElementById("auth-modal");
  const authForm = document.getElementById("auth-form") as HTMLFormElement;
  const loginTab = document.getElementById("auth-tab-login");
  const registerTab = document.getElementById("auth-tab-register");
  const nameDiv = document.getElementById("auth-register-name-div");
  const submitBtn = document.getElementById("auth-submit-btn-modal");
  const logoutBtn = document.getElementById("logout-btn");
  
  const errorAlert = document.getElementById("auth-error-alert");
  const successAlert = document.getElementById("auth-success-alert");

  if (!openBtn || !closeBtn || !authModal || !authForm) return;

  openBtn.addEventListener("click", () => {
    authModal.classList.remove("hidden");
    if (errorAlert) errorAlert.classList.add("hidden");
    if (successAlert) successAlert.classList.add("hidden");
  });

  closeBtn.addEventListener("click", () => {
    authModal.classList.add("hidden");
  });

  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) {
      authModal.classList.add("hidden");
    }
  });

  if (loginTab && registerTab && nameDiv && submitBtn) {
    loginTab.addEventListener("click", () => {
      isRegisterMode = false;
      loginTab.className = "flex-1 py-2 rounded-lg text-xs font-bold tracking-wide transition-all bg-[#e6f4f0] text-[#0f4c3a]";
      registerTab.className = "flex-1 py-2 rounded-lg text-xs font-bold tracking-wide transition-all hover:bg-slate-50 text-slate-500";
      nameDiv.classList.add("hidden");
      submitBtn.textContent = "Masuk";
    });

    registerTab.addEventListener("click", () => {
      isRegisterMode = true;
      registerTab.className = "flex-1 py-2 rounded-lg text-xs font-bold tracking-wide transition-all bg-[#e6f4f0] text-[#0f4c3a]";
      loginTab.className = "flex-1 py-2 rounded-lg text-xs font-bold tracking-wide transition-all hover:bg-slate-50 text-slate-500";
      nameDiv.classList.remove("hidden");
      submitBtn.textContent = "Daftar Akun Baru";
    });
  }

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("auth-email") as HTMLInputElement;
    const passwordInput = document.getElementById("auth-password") as HTMLInputElement;
    const nameInput = document.getElementById("auth-name") as HTMLInputElement;

    const email = emailInput?.value.trim();
    const password = passwordInput?.value.trim();
    const name = nameInput?.value.trim();

    if (!email || !password) {
      if (errorAlert) {
         errorAlert.textContent = "Harap isi bidang alamat email dan kata sandi Anda.";
         errorAlert.classList.remove("hidden");
      }
      return;
    }

    currentUser = {
      email,
      name: isRegisterMode && name ? name : (name || email.split('@')[0])
    };

    localStorage.setItem("dcreativz_user", JSON.stringify(currentUser));
    updateAuthUI();

    if (successAlert) {
      successAlert.textContent = isRegisterMode 
        ? "Pendaftaran berhasil! Menyambut kedatangan Anda secara khusus..." 
        : "Masuk berhasil! Selamat datang kembali.";
      successAlert.classList.remove("hidden");
      if (errorAlert) errorAlert.classList.add("hidden");
    }

    sendUserQuery(`Klien masuk ke sistem sebagai "${currentUser.name}" (${currentUser.email}).`);

    setTimeout(() => {
      authModal.classList.add("hidden");
      authForm.reset();
      if (successAlert) successAlert.classList.add("hidden");
    }, 1500);
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      currentUser = null;
      localStorage.removeItem("dcreativz_user");
      updateAuthUI();
      
      const clientNameInput = document.getElementById("client-name") as HTMLInputElement;
      if (clientNameInput) {
        clientNameInput.value = "";
      }
      calculateCustomEstimate();
      sendUserQuery("Klien melakukan logout dari sistem.");
    });
  }
}

// Checkout Modal and Custom Order Logic
interface OrderedItem {
  packageName: string;
  price: number;
  eventDate: string;
  paymentMethod: string;
}

let orderedItem: OrderedItem | null = null;
(window as any).orderedItem = null;

let activeCheckoutName = "";
let activeCheckoutPrice = 0;

function getCalculatorDetails() {
  const select = document.getElementById("calc-package-select") as HTMLSelectElement;
  if (!select) return { name: "Custom Styling", price: 5000000 };
  const pkgId = select.value;
  const selectedPkg = STYLING_PACKAGES.find(p => p.id === pkgId);
  if (!selectedPkg) return { name: "Custom Styling", price: 5000000 };

  let totalNum = selectedPkg.price;
  const activeAddons: string[] = [];

  const checkboxes = document.querySelectorAll(".addon-checkbox:checked") as NodeListOf<HTMLInputElement>;
  checkboxes.forEach((cb) => {
    const addonId = cb.value;
    const addon = STYLING_ADDONS.find(a => a.id === `addon-${addonId}`);
    if (addon) {
      totalNum += addon.price;
      activeAddons.push(addon.name.split(" (")[0]);
    }
  });

  const conceptName = activeAddons.length > 0 
    ? `${selectedPkg.name} Custom (+ ${activeAddons.length} Add-on${activeAddons.length > 1 ? 's' : ''})`
    : `${selectedPkg.name} (Custom Setup)`;

  return { name: conceptName, price: totalNum };
}

function triggerCheckoutModal(pkgName: string, totalPrice: number) {
  activeCheckoutName = pkgName;
  activeCheckoutPrice = totalPrice;

  const modal = document.getElementById("checkout-modal");
  const pkgNameEl = document.getElementById("checkout-pkg-name");
  const pkgPriceEl = document.getElementById("checkout-pkg-price");
  
  const formContainer = document.getElementById("checkout-form-container");
  const successView = document.getElementById("checkout-success-view");
  const errAlert = document.getElementById("checkout-error-alert");
  const checkoutForm = document.getElementById("checkout-form") as HTMLFormElement;

  if (formContainer) formContainer.classList.remove("hidden");
  if (successView) successView.classList.add("hidden");
  if (errAlert) errAlert.classList.add("hidden");
  if (checkoutForm) checkoutForm.reset();

  if (pkgNameEl) pkgNameEl.textContent = pkgName;
  if (pkgPriceEl) pkgPriceEl.textContent = formatRupiah(totalPrice);

  if (modal) {
    modal.classList.remove("hidden");
  }
}

function setupCheckout() {
  const checkoutModal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("close-checkout-modal-btn");
  const checkoutForm = document.getElementById("checkout-form") as HTMLFormElement;
  const bookCustomBtn = document.getElementById("book-custom-quote-btn");
  
  const formContainer = document.getElementById("checkout-form-container");
  const successView = document.getElementById("checkout-success-view");
  const closeSuccessBtn = document.getElementById("close-success-btn");

  if (!checkoutModal) return;

  if (bookCustomBtn) {
    bookCustomBtn.addEventListener("click", () => {
      const details = getCalculatorDetails();
      triggerCheckoutModal(details.name, details.price);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      checkoutModal.classList.add("hidden");
    });
  }

  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) {
      checkoutModal.classList.add("hidden");
    }
  });

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const dateInput = document.getElementById("checkout-event-date") as HTMLInputElement;
      const paymentInput = document.getElementById("checkout-payment-method") as HTMLSelectElement;
      const errAlert = document.getElementById("checkout-error-alert");

      const eventDate = dateInput?.value;
      const paymentMethod = paymentInput?.value;

      if (!eventDate || !paymentMethod) {
        if (errAlert) {
          errAlert.textContent = "Harap lengkapi tanggal acara dan metode pembayaran Anda sebelum melanjutkan.";
          errAlert.classList.remove("hidden");
        }
        return;
      }

      // Populate orderedItem state
      orderedItem = {
        packageName: activeCheckoutName,
        price: activeCheckoutPrice,
        eventDate: eventDate,
        paymentMethod: paymentMethod
      };
      (window as any).orderedItem = orderedItem;

      const randNum = Math.floor(10000 + Math.random() * 90000);
      const invoiceCode = `INV-DC-${randNum}`;

      const successInvCode = document.getElementById("success-invoice-code");
      const successPkgName = document.getElementById("success-package-name");
      const successEvDate = document.getElementById("success-event-date");
      const successPayMethod = document.getElementById("success-payment-method");
      const successTotPrice = document.getElementById("success-total-price");
      const successUserEmail = document.getElementById("success-user-email");

      if (successInvCode) successInvCode.textContent = invoiceCode;
      if (successPkgName) successPkgName.textContent = orderedItem.packageName;
      if (successEvDate) {
        try {
          successEvDate.textContent = new Date(orderedItem.eventDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        } catch (err) {
          successEvDate.textContent = orderedItem.eventDate;
        }
      }
      if (successPayMethod) successPayMethod.textContent = orderedItem.paymentMethod;
      if (successTotPrice) successTotPrice.textContent = formatRupiah(orderedItem.price);
      
      const emailStr = currentUser?.email || "deyisucis@gmail.com";
      if (successUserEmail) {
        successUserEmail.textContent = emailStr;
      }

      if (formContainer) formContainer.classList.add("hidden");
      if (successView) successView.classList.remove("hidden");

      sendUserQuery(`Sistem: Klien baru saja mengonfirmasi pemesanan (Book Now) untuk konsep "${orderedItem.packageName}" senilai ${formatRupiah(orderedItem.price)} untuk tanggal ${orderedItem.eventDate} dengan metode pembayaran ${orderedItem.paymentMethod}. Kode tagihan: ${invoiceCode}.`);
    });
  }

  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener("click", () => {
      checkoutModal.classList.add("hidden");
    });
  }
}

// Initial Landing Greeting
async function greetClientInitially() {
  const greeting = `
Selamat datang di **D'CREATIVZ Event Styling & Decor**! 🏵️
*"Creating Meaningful Celebrations through Culture and Creativity"*

Saya adalah Asisten Virtual representatif penjualan eksklusif D'CREATIVZ di **Bangka Belitung**. Kami berdedikasi tinggi menyajikan penataan acara megah kontemporer dengan sentuhan adat nusantara yang sakral dan autentik.

**Bagaimana saya dapat membantu Bapak/Ibu hari ini?**
- Anda dapat menanyakan tentang detail rincian harga serta fasilitas **Silver Package**, **Gold Package**, atau **Premium Cultural Package**.
- Penasaran bagaimana kami membantu mengatasi kekhawatiran dekorasi adat tradisional yang sering dianggap kuno oleh pasangan modern?
- Atau mari rancang rencana anggaran kostumisasi menggunakan **Concept Customizer** (Kalkulator di tab sebelah kiri) dan diskusikan langsung hasilnya bersama saya!

*Silakan pilih tombol pintasan cepat di bawah atau ketik langsung pertanyaan Anda!*
  `.trim();

  const html = await marked.parse(greeting);
  appendChatMessage('model', html);
}

// Clear detail buttons
function setupDetailsCloser() {
  const btn = document.getElementById("close-details-btn");
  const panel = document.getElementById("package-details-panel");
  if (btn && panel) {
    btn.addEventListener("click", () => {
      panel.classList.add("hidden");
    });
  }
}

// Clear Chat functionality
function setupClearChat() {
  const btn = document.getElementById("clear-chat-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      const panel = document.getElementById("chat-thread");
      if (panel) {
        panel.innerHTML = "";
        chatHistory = [];
        greetClientInitially();
      }
    });
  }
}

// Setup Quick Action Suggestion Prompts
function setupQuickSuggestions() {
  const btns = document.querySelectorAll(".quick-suggest-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const promptText = btn.textContent?.trim() || "";
      let msg = "";
      if (promptText.includes("Silver Package info?")) {
        msg = "Mohon berikan penjelasan rinci mengenai dekorasi dasar, kelayakan, serta rincian harga Silver Package D'CREATIVZ.";
      } else if (promptText.includes("Gold vs Premium Cultural?")) {
        msg = "Sebagai calon klien, apa saja kelebihan panggung, performa tarian budaya, serta rincian perbedaan fasilitas antara Gold Package dan Premium Cultural Package?";
      } else if (promptText.includes("D'CREATIVZ Problems & Solutions?")) {
        msg = "Bagaimana solusi kreatif D'CREATIVZ dalam mengatasi masalah dekorasi tradisional agar tetap terlihat elegan, modern, unik, serta tidak monoton?";
      } else {
        msg = promptText;
      }
      sendUserQuery(msg);
    });
  });
}

// Main Setup Hook
function init() {
  renderPackages();
  renderCalculator();
  renderHeritageGlossary();
  setupTabs();
  setupQuoteDiscussions();
  setupDetailsCloser();
  setupClearChat();
  setupQuickSuggestions();
  setupAuth();
  setupCheckout();
  loadAuthState();

  // Welcome user
  greetClientInitially();

  // Handle Input Submission
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input") as HTMLInputElement;

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const prompt = input.value.trim();
      if (!prompt) return;
      input.value = "";
      sendUserQuery(prompt);
    });
  }
}

// Wait for DOM to load fully
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
