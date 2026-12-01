export type RentalPackage = "harian" | "mingguan" | "bulanan";
export type ServiceMode = "dengan-driver" | "lepas-kunci";

export interface Car {
  slug: string;
  name: string;
  category: "Rombongan" | "MPV Keluarga" | "Luxury" | "SUV" | "City Car";
  featured: boolean;
  seats: number;
  transmission: "Manual" | "Automatic";
  shortSpec: string;
  fuel: string;
  engine: string;
  luggage: string;
  year: string;
  color: string;
  priceDaily: number;
  priceWeekly: number;
  priceMonthly: number;
  driverFeePerDay: number;
  selfDriveAvailable: boolean;
  image: string;
  tagline: string;
  description: string;
  features: string[];
  includes: string[];
}

export const WHATSAPP_NUMBER = "6281249004886";
export const WHATSAPP_DISPLAY = "+62 812-4900-4886";
export const COMPANY_EMAIL = "info@inadrentcar.com";
export const COMPANY_ADDRESS = "Jl. Kyai Parseh Jaya No.rt07rw 05, Bumiayu, Kec. Kedungkandang, Kota Malang, Jawa Timur 65135";

export const CARS: Car[] = [
  {
    slug: "toyota-hiace",
    name: "Toyota Hiace",
    category: "Rombongan",
    featured: true,
    seats: 14,
    transmission: "Manual",
    shortSpec: "Kapasitas 14 Penumpang • Manual",
    fuel: "Solar / Diesel",
    engine: "2.8L Turbo Diesel",
    luggage: "6–8 Koper Besar",
    year: "2023–2024",
    color: "Putih",
    priceDaily: 700000,
    priceWeekly: 4500000,
    priceMonthly: 15500000,
    driverFeePerDay: 200000,
    selfDriveAvailable: false,
    image: "/images/toyota-hiace.jpeg",
    tagline: "Kabin lega & nyaman untuk perjalanan rombongan",
    description:
      "Toyota Hiace Commuter menjadi pilihan utama untuk wisata keluarga besar, outing kantor, ziarah, hingga antar-jemput bandara. Dengan atap tinggi, ruang kaki lega, dan suspensi empuk, perjalanan jauh tetap terasa rileks.",
    features: [
      "AC Double Blower merata hingga baris belakang",
      "Kursi Reclining Seat ergonomis 14 penumpang",
      "Audio & Mic Karaoke untuk hiburan perjalanan",
      "Port USB Charger di setiap baris kursi",
      "Bagasi luas & pintu geser lebar",
      "Suspensi nyaman untuk perjalanan luar kota",
    ],
    includes: [
      "Asuransi perjalanan & unit terawat rutin",
      "P3K, APAR, dan perlengkapan darurat",
      "Layanan bantuan darurat 24/7",
      "Gratis antar-jemput area Jabodetabek (S&K berlaku)",
    ],
  },
  {
    slug: "toyota-innova",
    name: "Toyota Innova",
    category: "MPV Keluarga",
    featured: true,
    seats: 7,
    transmission: "Automatic",
    shortSpec: "Kapasitas 7 Penumpang • Automatic",
    fuel: "Bensin / Diesel",
    engine: "2.0L / 2.4L VVT-i",
    luggage: "4 Koper Sedang",
    year: "2023–2024",
    color: "Putih Mutiara",
    priceDaily: 450000,
    priceWeekly: 2900000,
    priceMonthly: 10500000,
    driverFeePerDay: 150000,
    selfDriveAvailable: true,
    image: "/images/toyota%20inova.jpeg",
    tagline: "Nyaman & bertenaga untuk keluarga maupun bisnis",
    description:
      "Toyota Kijang Innova menawarkan keseimbangan sempurna antara kenyamanan kabin MPV premium dan ketangguhan mesin. Ideal untuk perjalanan dinas, tamu perusahaan, maupun liburan keluarga di dalam dan luar kota.",
    features: [
      "Transmisi Automatic responsif & halus",
      "AC Dual Zone dengan ventilasi baris kedua & ketiga",
      "Head unit touchscreen + Bluetooth & Apple CarPlay",
      "Ruang kabin senyap dan suspensi stabil",
      "Airbag & sistem pengereman ABS + EBD",
      "Tersedia opsi Lepas Kunci maupun Dengan Driver",
    ],
    includes: [
      "Asuransi All Risk / TLO resmi",
      "Unit bersih, wangi, dan siap jalan",
      "Servis berkala di bengkel resmi",
      "Dukungan CS WhatsApp 24 jam",
    ],
  },
  {
    slug: "toyota-avanza",
    name: "Toyota Avanza",
    category: "MPV Keluarga",
    featured: true,
    seats: 7,
    transmission: "Automatic",
    shortSpec: "Kapasitas 7 Penumpang • Automatic",
    fuel: "Bensin (Irit BBM)",
    engine: "1.5L Dual VVT-i",
    luggage: "3 Koper Sedang",
    year: "2023–2024",
    color: "Putih",
    priceDaily: 300000,
    priceWeekly: 1950000,
    priceMonthly: 6800000,
    driverFeePerDay: 150000,
    selfDriveAvailable: true,
    image: "/images/avanza.jpeg",
    tagline: "Ekonomis, lincah, dan hemat bahan bakar",
    description:
      "Toyota Avanza generasi terbaru hadir dengan kabin lega untuk 7 penumpang dan efisiensi bahan bakar terbaik di kelasnya. Cocok untuk mobilitas harian, perjalanan bisnis hemat anggaran, atau liburan keluarga.",
    features: [
      "Konsumsi BBM sangat irit untuk dalam & luar kota",
      "Transmisi CVT Automatic yang halus di kemacetan",
      "AC Double Blower dingin hingga baris ketiga",
      "Sensor parkir & kamera mundur",
      "Kursi lipat fleksibel untuk tambahan bagasi",
      "Bisa Lepas Kunci atau Dengan Driver",
    ],
    includes: [
      "Asuransi kendaraan lengkap",
      "Pembersihan & disinfeksi kabin sebelum serah terima",
      "Unit pengganti jika terjadi kendala teknis",
      "Layanan darurat jalan raya 24/7",
    ],
  },
  {
    slug: "toyota-alphard",
    name: "Toyota Alphard",
    category: "Luxury",
    featured: true,
    seats: 6,
    transmission: "Automatic",
    shortSpec: "Kapasitas 6 Penumpang • Luxury • Automatic",
    fuel: "Bensin Pertamax / Hybrid",
    engine: "2.5L Luxury MPV",
    luggage: "4 Koper Besar",
    year: "2024",
    color: "Silver Pearl",
    priceDaily: 1200000,
    priceWeekly: 7800000,
    priceMonthly: 28000000,
    driverFeePerDay: 250000,
    selfDriveAvailable: false,
    image: "/images/Toyota%20Alphard%20Hybrid.jpeg",
    tagline: "Kemewahan kelas eksekutif untuk tamu VIP & acara spesial",
    description:
      "Toyota Alphard menghadirkan standar kenyamanan VIP tertinggi dengan Captain Seat elektrik, pencahayaan kabin ambient, dan peredaman suara kelas atas. Pilihan tepat untuk tamu kenegaraan, eksekutif, wedding car, dan acara penting.",
    features: [
      "Executive Lounge Captain Seat dengan sandaran kaki",
      "Twin Moonroof / Sunroof panoramik",
      "Pintu geser elektrik ganda & bagasi otomatis",
      "Sistem audio premium + Rear Seat Entertainment",
      "Kabin ultra-senyap dengan tirai privasi",
      "Driver berpengalaman berpenampilan rapi (opsional)",
    ],
    includes: [
      "Asuransi VIP menyeluruh",
      "Air mineral & tisu kabin gratis",
      "Prioritas antar-jemput tepat waktu",
      "Dukungan tim operasional 24/7",
    ],
  },
  {
    slug: "toyota-fortuner",
    name: "Toyota Fortuner",
    category: "SUV",
    featured: false,
    seats: 7,
    transmission: "Automatic",
    shortSpec: "Kapasitas 7 Penumpang • SUV • Automatic",
    fuel: "Diesel",
    engine: "2.4L / 2.8L VNT Turbo",
    luggage: "4 Koper Besar",
    year: "2024",
    color: "Putih Two-Tone",
    priceDaily: 850000,
    priceWeekly: 5400000,
    priceMonthly: 19500000,
    driverFeePerDay: 200000,
    selfDriveAvailable: true,
    image: "/images/Toyota%20Fortuner%20Legender%20Exterior.jpeg",
    tagline: "SUV gagah & tangguh untuk segala medan perjalanan",
    description:
      "Toyota Fortuner memadukan tampilan berwibawa dengan performa mesin diesel bertenaga. Sangat cocok untuk kunjungan kerja luar kota, medan menanjak, maupun perjalanan keluarga yang mengutamakan keamanan dan gaya.",
    features: [
      "Ground clearance tinggi & suspensi kokoh",
      "Interior kulit mewah untuk 7 penumpang",
      "Cruise control & kamera 360 derajat",
      "Power back door elektrik",
      "AC digital otomatis + rear cooler",
      "Tersedia Lepas Kunci & Dengan Driver",
    ],
    includes: [
      "Asuransi All Risk lengkap",
      "Unit siap pakai dengan kondisi ban & rem prima",
      "Dukungan bantuan darurat 24/7",
    ],
  },
  {
    slug: "honda-brio",
    name: "Honda Brio RS",
    category: "City Car",
    featured: false,
    seats: 5,
    transmission: "Automatic",
    shortSpec: "Kapasitas 5 Penumpang • City Car • Automatic",
    fuel: "Bensin (Super Irit)",
    engine: "1.2L i-VTEC",
    luggage: "2 Koper Kabin",
    year: "2023–2024",
    color: "Putih Two-Tone",
    priceDaily: 250000,
    priceWeekly: 1600000,
    priceMonthly: 5500000,
    driverFeePerDay: 150000,
    selfDriveAvailable: true,
    image: "/images/honda%20brio.jpeg",
    tagline: "Lincah di jalanan kota, parkir mudah, dan super hemat",
    description:
      "Honda Brio RS adalah city car gesit yang sangat mudah dikendarai di tengah padatnya lalu lintas perkotaan. Cocok untuk keperluan pribadi, mahasiswa, pekerja komuter, atau wisata berdua.",
    features: [
      "Dimensi ringkas, mudah bermanuver & parkir",
      "Transmisi CVT Automatic sangat halus",
      "Konsumsi BBM super hemat",
      "Head unit touchscreen & koneksi Bluetooth",
      "Tersedia Lepas Kunci & Dengan Driver",
    ],
    includes: [
      "Asuransi kendaraan lengkap",
      "Kabin bersih & wangi siap jalan",
      "Layanan CS WhatsApp 24/7",
    ],
  },
  {
    slug: "suzuki-ertiga",
    name: "Suzuki Ertiga",
    category: "MPV Keluarga",
    featured: false,
    seats: 7,
    transmission: "Automatic",
    shortSpec: "Kapasitas 7 Penumpang • Automatic",
    fuel: "Bensin (Irit BBM)",
    engine: "1.5L K15B",
    luggage: "3 Koper Sedang",
    year: "2023–2024",
    color: "Putih Mutiara",
    priceDaily: 320000,
    priceWeekly: 2050000,
    priceMonthly: 7200000,
    driverFeePerDay: 150000,
    selfDriveAvailable: true,
    image: "/images/ertiga.jpeg",
    tagline: "MPV keluarga yang halus, empuk, dan hemat bahan bakar",
    description:
      "Suzuki Ertiga menawarkan kenyamanan suspensi yang empuk dan kabin senyap untuk 7 penumpang. Pilihan ideal untuk perjalanan keluarga dalam kota maupun liburan akhir pekan.",
    features: [
      "Suspensi empuk & kabin senyap",
      "AC Double Blower dingin hingga baris ketiga",
      "Konsumsi BBM efisien & bertenaga",
      "Armrest nyaman & ruang kaki lega",
      "Tersedia Lepas Kunci & Dengan Driver",
    ],
    includes: [
      "Asuransi kendaraan lengkap",
      "Pembersihan kabin sebelum serah terima",
      "Layanan bantuan darurat 24/7",
    ],
  },
];

export const TESTIMONIALS = [
  {
    initials: "AP",
    name: "Andi Pratama",
    city: "Jakarta",
    rating: 5,
    quote:
      "Mobil bersih, proses cepat, dan CS sangat responsif. Pasti sewa lagi di INAD RENT CAR!",
  },
  {
    initials: "SR",
    name: "Sarah Rahma",
    city: "Bandung",
    rating: 5,
    quote:
      "Harga bersaing dan mobilnya nyaman. Pelayanan ramah dan profesional banget!",
  },
  {
    initials: "DR",
    name: "Dimas Reza",
    city: "Bekasi",
    rating: 5,
    quote:
      "Booking mudah via WhatsApp, mobil on-time. Recommended untuk liburan keluarga!",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("IDR", "Rp")
    .trim();
}

export function getCarBySlug(slug: string): Car | undefined {
  return CARS.find((car) => car.slug === slug);
}

export function calculateRentalEstimate(
  car: Car,
  paket: RentalPackage,
  duration: number,
  serviceMode: ServiceMode
): { unitPrice: number; driverTotal: number; total: number; totalDays: number } {
  const safeDuration = Math.max(1, duration || 1);
  let unitPrice = car.priceDaily;
  let totalDays = safeDuration;

  if (paket === "mingguan") {
    unitPrice = car.priceWeekly;
    totalDays = safeDuration * 7;
  } else if (paket === "bulanan") {
    unitPrice = car.priceMonthly;
    totalDays = safeDuration * 30;
  }

  const baseTotal = unitPrice * safeDuration;
  const driverTotal =
    serviceMode === "dengan-driver" ? car.driverFeePerDay * totalDays : 0;

  return {
    unitPrice,
    driverTotal,
    total: baseTotal + driverTotal,
    totalDays,
  };
}

export interface BookingPayload {
  nama: string;
  whatsapp: string;
  email?: string;
  carName: string;
  paket: RentalPackage;
  serviceMode: ServiceMode;
  startDate: string;
  pickupTime: string;
  duration: number;
  pickupLocation: string;
  notes?: string;
  estimatedTotal: number;
}

export function buildWhatsAppBookingUrl(data: BookingPayload): string {
  const paketLabel =
    data.paket === "harian"
      ? "Harian"
      : data.paket === "mingguan"
      ? "Mingguan"
      : "Bulanan";
  const durasiSatuan =
    data.paket === "harian"
      ? "hari"
      : data.paket === "mingguan"
      ? "minggu"
      : "bulan";
  const layananLabel =
    data.serviceMode === "dengan-driver" ? "Dengan Driver" : "Lepas Kunci";

  const lines = [
    "Halo *INAD RENT CAR*, saya ingin melakukan pemesanan mobil:",
    "",
    "*DATA PEMESAN*",
    `• Nama Lengkap: ${data.nama}`,
    `• No. WhatsApp: ${data.whatsapp}`,
    data.email ? `• Email: ${data.email}` : null,
    "",
    "*DETAIL PEMESANAN*",
    `• Mobil: ${data.carName}`,
    `• Paket Sewa: ${paketLabel}`,
    `• Layanan: ${layananLabel}`,
    `• Tanggal Mulai: ${data.startDate}`,
    `• Jam Jemput: ${data.pickupTime}`,
    `• Durasi: ${data.duration} ${durasiSatuan}`,
    `• Lokasi Jemput / Antar: ${data.pickupLocation}`,
    `• Estimasi Total: ${formatRupiah(data.estimatedTotal)}`,
    data.notes?.trim() ? `• Catatan: ${data.notes.trim()}` : null,
    "",
    "Mohon konfirmasi ketersediaan unitnya. Terima kasih!",
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function buildWhatsAppDirectUrl(customMessage?: string): string {
  const message =
    customMessage ||
    "Halo INAD RENT CAR, saya ingin tanya ketersediaan dan info sewa mobil.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
