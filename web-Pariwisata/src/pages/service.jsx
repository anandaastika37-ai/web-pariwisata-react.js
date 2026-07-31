import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUmbrellaBeach,
  faCarSide,
  faBed,
  faPlaneDeparture,
  faPersonHiking,
  faCamera,
  faCheck,
  faStar,
  faArrowRight,
  faPhone,
  faClock,
  faShieldHeart,
} from "@fortawesome/free-solid-svg-icons";

import MainLayout from "../layout/MainLayout"; // sesuaikan path sesuai struktur project-mu

// Sesuaikan path gambar berikut dengan lokasi asli file-nya.
import servicesHero from "../assets/services-hero.png";
import ctaBackground from "../assets/cta-background.png";

// --- Static data ---
const SERVICES = [
  {
    key: 1,
    icon: faUmbrellaBeach,
    title: "Tour Packages",
    description: "Paket wisata beach, mountain, hingga culture tour dengan itinerary yang bisa disesuaikan.",
    price: 900000,
    color: "bg-sky-100 text-sky-700",
  },
  {
    key: 2,
    icon: faCarSide,
    title: "Car Rental",
    description: "Sewa mobil lepas kunci atau dengan sopir berpengalaman, tersedia matic maupun manual.",
    price: 350000,
    color: "bg-teal-100 text-teal-700",
  },
  {
    key: 3,
    icon: faBed,
    title: "Hotel & Villa Booking",
    description: "Pilihan akomodasi mulai dari villa privat hingga resort bintang lima di seluruh Bali.",
    price: 450000,
    color: "bg-amber-100 text-amber-700",
  },
  {
    key: 4,
    icon: faPlaneDeparture,
    title: "Airport Transfer",
    description: "Jemput dan antar dari Bandara Ngurah Rai ke lokasi menginap, tepat waktu dan nyaman.",
    price: 200000,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    key: 5,
    icon: faPersonHiking,
    title: "Private Guide",
    description: "Pemandu lokal berpengalaman yang paham budaya dan rute terbaik sesuai minat kamu.",
    price: 500000,
    color: "bg-rose-100 text-rose-700",
  },
  {
    key: 6,
    icon: faCamera,
    title: "Photography Tour",
    description: "Jelajahi spot foto terbaik di Bali bersama fotografer lokal, hasil foto langsung diedit.",
    price: 750000,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const PROCESS_STEPS = [
  { key: 1, title: "Pilih Layanan", description: "Tentukan layanan yang kamu butuhkan dari daftar di atas." },
  { key: 2, title: "Isi Detail Trip", description: "Beri tahu kami tanggal, jumlah tamu, dan preferensi kamu." },
  { key: 3, title: "Konfirmasi & Bayar", description: "Dapatkan konfirmasi instan setelah pembayaran diterima." },
  { key: 4, title: "Nikmati Perjalanan", description: "Tim kami siap membantu selama perjalanan berlangsung." },
];

const PRICING_PLANS = [
  {
    key: 1,
    name: "Basic",
    price: 500000,
    unit: "/ hari",
    highlighted: false,
    features: ["1 destinasi wisata", "Mobil ber-AC standar", "Sopir berpengalaman", "Air mineral"],
  },
  {
    key: 2,
    name: "Standard",
    price: 950000,
    unit: "/ hari",
    highlighted: true,
    features: [
      "2-3 destinasi wisata",
      "Mobil ber-AC premium",
      "Sopir + pemandu lokal",
      "Air mineral & snack",
      "Tiket masuk objek wisata",
    ],
  },
  {
    key: 3,
    name: "Premium",
    price: 1750000,
    unit: "/ hari",
    highlighted: false,
    features: [
      "Itinerary custom penuh",
      "Kendaraan mewah",
      "Sopir + pemandu privat",
      "Makan siang termasuk",
      "Tiket masuk objek wisata",
      "Dokumentasi foto",
    ],
  },
];

const formatRupiah = (value) => `Rp ${value.toLocaleString("id-ID")}`;

// --- Small presentational components ---
function ServiceCard({ service }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 p-5 sm:p-6 transition-shadow hover:shadow-lg">
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${service.color}`}>
        <FontAwesomeIcon icon={service.icon} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="Montserrat text-lg sm:text-xl font-bold text-gray-700">{service.title}</h3>
        <p className="text-sm sm:text-base text-gray-500">{service.description}</p>
      </div>
      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="text-sm text-gray-500">
          Mulai dari <span className="text-base font-bold text-gray-800">{formatRupiah(service.price)}</span>
        </span>
        <button className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-500">
          Lihat Detail
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>
    </div>
  );
}

function ProcessStep({ step }) {
  return (
    <li className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
      <span className="Montserrat flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-900 text-lg font-bold text-white">
        {step.key}
      </span>
      <div>
        <h3 className="Montserrat text-base sm:text-lg font-bold text-gray-700">{step.title}</h3>
        <p className="mt-1 text-sm text-gray-500">{step.description}</p>
      </div>
    </li>
  );
}

function PricingCard({ plan }) {
  return (
    <div
      className={`flex flex-col gap-5 rounded-xl border p-6 sm:p-7 ${
        plan.highlighted ? "border-teal-700 bg-teal-700 text-white shadow-lg lg:-translate-y-3" : "border-gray-200 bg-white text-gray-700"
      }`}
    >
      {plan.highlighted && (
        <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
          Paling Populer
        </span>
      )}
      <div>
        <h3 className="Montserrat text-xl font-bold">{plan.name}</h3>
        <p className="mt-2">
          <span className="text-3xl font-bold">{formatRupiah(plan.price)}</span>
          <span className={`text-sm ${plan.highlighted ? "text-teal-100" : "text-gray-500"}`}> {plan.unit}</span>
        </p>
      </div>
      <ul className="flex flex-col gap-2.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <FontAwesomeIcon icon={faCheck} className={`mt-0.5 ${plan.highlighted ? "text-white" : "text-teal-700"}`} />
            {feature}
          </li>
        ))}
      </ul>
      <button
        className={`mt-auto cursor-pointer rounded-md px-5 py-2.5 font-semibold transition-colors ${
          plan.highlighted
            ? "bg-white text-teal-700 hover:bg-teal-50"
            : "bg-teal-700 text-white hover:bg-teal-600"
        }`}
      >
        Pilih Paket
      </button>
    </div>
  );
}

export default function Service() {
  return (
    <main className="w-full">
      <MainLayout>
        {/* ---------- Hero ---------- */}
        <section
          className="relative flex min-h-[45vh] sm:min-h-[55vh] w-full items-center bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${servicesHero})` }}
        >
          <div className="absolute inset-0 bg-blue-950/60" />
          <div className="relative z-10 mx-auto flex w-11/12 max-w-4xl flex-col items-center gap-4 py-20 text-center sm:py-28">
            <span className="Montserrat rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white sm:text-sm">
              Layanan Kami
            </span>
            <h1 className="Montserrat text-3xl font-bold text-white sm:text-5xl">
              Semua Kebutuhan Perjalananmu di Bali, dalam Satu Tempat
            </h1>
            <p className="Poppins max-w-2xl text-sm font-light text-gray-100 sm:text-lg">
              Dari tur wisata, sewa mobil, hingga akomodasi — kami bantu rencanakan perjalanan Bali kamu dari awal
              sampai akhir.
            </p>
          </div>
        </section>

        {/* ---------- Services grid ---------- */}
        <section className="mx-auto w-11/12 max-w-6xl py-16 sm:py-20">
          <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center sm:mb-14">
            <h2 className="Montserrat text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-700">
              Layanan yang Kami Tawarkan
            </h2>
            <p className="text-sm sm:text-base text-gray-500">
              Setiap layanan dikelola oleh mitra terpercaya dan tim lokal yang berpengalaman.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.key} service={service} />
            ))}
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section className="w-full bg-sky-50 py-16 sm:py-20">
          <div className="mx-auto w-11/12 max-w-6xl">
            <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center sm:mb-14">
              <h2 className="Montserrat text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-700">
                Cara Menggunakan Layanan Kami
              </h2>
              <p className="text-sm sm:text-base text-gray-500">Cukup 4 langkah mudah untuk mulai perjalananmu.</p>
            </div>
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <ProcessStep key={step.key} step={step} />
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Pricing ---------- */}
        <section className="mx-auto w-11/12 max-w-6xl py-16 sm:py-20">
          <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center sm:mb-14">
            <h2 className="Montserrat text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-700">
              Paket Sewa Mobil & Tur
            </h2>
            <p className="text-sm sm:text-base text-gray-500">
              Pilih paket yang sesuai kebutuhan, semua harga sudah termasuk sopir berpengalaman.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-center">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.key} plan={plan} />
            ))}
          </div>
        </section>

        {/* ---------- Trust bar ---------- */}
        <section className="w-full bg-white py-10">
          <div className="mx-auto flex w-11/12 max-w-6xl flex-wrap items-center justify-center gap-8 sm:justify-between sm:gap-4">
            <div className="flex items-center gap-3 text-gray-600">
              <FontAwesomeIcon icon={faShieldHeart} className="text-2xl text-teal-700" />
              <div>
                <p className="Montserrat font-bold">Terpercaya</p>
                <p className="text-sm text-gray-400">10+ tahun melayani wisatawan</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <FontAwesomeIcon icon={faClock} className="text-2xl text-teal-700" />
              <div>
                <p className="Montserrat font-bold">Siap 24/7</p>
                <p className="text-sm text-gray-400">Dukungan pelanggan kapan saja</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <FontAwesomeIcon icon={faStar} className="text-2xl text-teal-700" />
              <div>
                <p className="Montserrat font-bold">4.9 / 5</p>
                <p className="text-sm text-gray-400">Dari 1000+ ulasan pelanggan</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section
          className="relative flex w-full items-center bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${ctaBackground})` }}
        >
          <div className="absolute inset-0 bg-teal-900/80" />
          <div className="relative z-10 mx-auto flex w-11/12 max-w-4xl flex-col items-center gap-5 py-16 text-center sm:py-20">
            <h2 className="Montserrat text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Siap Menjelajahi Bali?
            </h2>
            <p className="Poppins max-w-xl text-sm font-light text-teal-50 sm:text-base">
              Hubungi tim kami untuk konsultasi gratis dan dapatkan rekomendasi itinerary sesuai budget kamu.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="flex cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-6 py-2.5 font-semibold text-teal-700 transition-colors hover:bg-teal-50">
                <FontAwesomeIcon icon={faPhone} />
                Hubungi Kami
              </button>
              <button className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-white px-6 py-2.5 font-semibold text-white transition-colors hover:bg-white hover:text-teal-700">
                Lihat Semua Paket
              </button>
            </div>
          </div>
        </section>
      </MainLayout>
    </main>
  );
}