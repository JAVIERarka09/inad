import { CARS, Car, RentalPackage, ServiceMode } from "./cars";

export type OrderStatus = "Selesai" | "Berlangsung" | "Menunggu" | "Dibatalkan";
export type FleetStatus = "Ready" | "Disewa" | "Perawatan";

export interface AdminOrder {
  id: string;
  customerName: string;
  customerWhatsapp: string;
  customerEmail?: string;
  carSlug: string;
  carName: string;
  paket: RentalPackage;
  serviceMode: ServiceMode;
  startDate: string;
  displayDate: string;
  pickupTime: string;
  duration: number;
  pickupLocation: string;
  notes?: string;
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
}

export interface AdminFleetItem {
  slug: string;
  name: string;
  category: string;
  transmission: "Manual" | "Automatic";
  seats: number;
  priceDaily: number;
  priceWeekly: number;
  priceMonthly: number;
  totalUnits: number;
  availableUnits: number;
  status: FleetStatus;
  plateNumber: string;
  image: string;
  featured?: boolean;
}

export interface AdminCustomer {
  id: string;
  nama: string;
  email: string;
  whatsapp: string;
  totalOrders: number;
  lastOrderDate: string;
  status: "Aktif" | "VIP";
}

export interface AdminSettings {
  companyName: string;
  whatsappNumber: string;
  email: string;
  address: string;
  operatingHours: string;
}

const ADMIN_AUTH_KEY = "inad_admin_session";
const ORDERS_KEY = "inad_admin_orders_v1";
const FLEET_KEY = "inad_admin_fleet_v1";
const CUSTOMERS_KEY = "inad_admin_customers_v1";
const SETTINGS_KEY = "inad_admin_settings_v1";

export const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: "ORD-2024-101",
    customerName: "Ahmad Fauzi",
    customerWhatsapp: "081288991122",
    customerEmail: "ahmad.fauzi@email.com",
    carSlug: "toyota-hiace",
    carName: "Toyota Hiace",
    paket: "harian",
    serviceMode: "dengan-driver",
    startDate: "2024-10-22",
    displayDate: "22 Okt 2024",
    pickupTime: "07:00",
    duration: 2,
    pickupLocation: "Jakarta Selatan",
    notes: "Perjalanan rombongan keluarga ke Puncak",
    totalPrice: 1800000,
    status: "Selesai",
    createdAt: "2024-10-22T06:30:00.000Z",
  },
  {
    id: "ORD-2024-102",
    customerName: "Budi Santoso",
    customerWhatsapp: "081344556677",
    customerEmail: "budi.santoso@email.com",
    carSlug: "toyota-innova",
    carName: "Toyota Innova",
    paket: "harian",
    serviceMode: "dengan-driver",
    startDate: "2024-10-22",
    displayDate: "22 Okt 2024",
    pickupTime: "08:30",
    duration: 3,
    pickupLocation: "Bandara Soekarno-Hatta Terminal 3",
    notes: "Kunjungan bisnis area Sudirman & Tangerang",
    totalPrice: 1800000,
    status: "Berlangsung",
    createdAt: "2024-10-22T07:15:00.000Z",
  },
  {
    id: "ORD-2024-103",
    customerName: "Sari Dewi",
    customerWhatsapp: "085712349876",
    customerEmail: "sari.dewi@email.com",
    carSlug: "toyota-avanza",
    carName: "Toyota Avanza",
    paket: "harian",
    serviceMode: "lepas-kunci",
    startDate: "2024-10-21",
    displayDate: "21 Okt 2024",
    pickupTime: "09:00",
    duration: 3,
    pickupLocation: "Stasiun Gambir",
    notes: "Mobilitas dalam kota Jakarta",
    totalPrice: 900000,
    status: "Selesai",
    createdAt: "2024-10-21T08:00:00.000Z",
  },
  {
    id: "ORD-2024-104",
    customerName: "Deni Pratama",
    customerWhatsapp: "081977665544",
    customerEmail: "deni.pratama@email.com",
    carSlug: "toyota-alphard",
    carName: "Toyota Alphard",
    paket: "harian",
    serviceMode: "dengan-driver",
    startDate: "2024-10-21",
    displayDate: "21 Okt 2024",
    pickupTime: "10:00",
    duration: 1,
    pickupLocation: "Hotel Kempinski Jakarta",
    notes: "Penjemputan tamu VIP perusahaan",
    totalPrice: 1450000,
    status: "Menunggu",
    createdAt: "2024-10-21T09:10:00.000Z",
  },
  {
    id: "ORD-2024-105",
    customerName: "Rina Wulandari",
    customerWhatsapp: "081233445599",
    customerEmail: "rina.w@email.com",
    carSlug: "toyota-fortuner",
    carName: "Toyota Fortuner",
    paket: "mingguan",
    serviceMode: "dengan-driver",
    startDate: "2024-10-20",
    displayDate: "20 Okt 2024",
    pickupTime: "08:00",
    duration: 1,
    pickupLocation: "Bekasi Barat",
    notes: "Dinas luar kota Bandung - Cirebon",
    totalPrice: 6800000,
    status: "Berlangsung",
    createdAt: "2024-10-20T07:00:00.000Z",
  },
  {
    id: "ORD-2024-106",
    customerName: "Hendra Wijaya",
    customerWhatsapp: "087899001122",
    customerEmail: "hendra.w@email.com",
    carSlug: "suzuki-ertiga",
    carName: "Suzuki Ertiga",
    paket: "harian",
    serviceMode: "lepas-kunci",
    startDate: "2024-10-19",
    displayDate: "19 Okt 2024",
    pickupTime: "07:30",
    duration: 4,
    pickupLocation: "Depok Margonda",
    notes: "Liburan keluarga akhir pekan",
    totalPrice: 1280000,
    status: "Selesai",
    createdAt: "2024-10-19T06:45:00.000Z",
  },
];

const FLEET_UNITS_MAP: Record<
  string,
  { total: number; available: number; status: FleetStatus; plate: string }
> = {
  "toyota-hiace": { total: 3, available: 2, status: "Ready", plate: "B 7124 IN" },
  "toyota-innova": { total: 4, available: 2, status: "Disewa", plate: "B 1892 IN" },
  "toyota-avanza": { total: 4, available: 3, status: "Ready", plate: "B 2045 IN" },
  "toyota-alphard": { total: 2, available: 1, status: "Ready", plate: "B 1008 IN" },
  "toyota-fortuner": { total: 2, available: 1, status: "Disewa", plate: "B 1552 IN" },
  "honda-brio": { total: 2, available: 2, status: "Ready", plate: "B 2380 IN" },
  "suzuki-ertiga": { total: 1, available: 1, status: "Ready", plate: "B 1673 IN" },
};

export const INITIAL_FLEET: AdminFleetItem[] = CARS.map((car) => {
  const unitInfo = FLEET_UNITS_MAP[car.slug] ?? {
    total: 2,
    available: 1,
    status: "Ready" as FleetStatus,
    plate: "B 1200 IN",
  };
  return {
    slug: car.slug,
    name: car.name,
    category: car.category,
    transmission: car.transmission,
    seats: car.seats,
    priceDaily: car.priceDaily,
    priceWeekly: car.priceWeekly,
    priceMonthly: car.priceMonthly,
    totalUnits: unitInfo.total,
    availableUnits: unitInfo.available,
    status: unitInfo.status,
    plateNumber: unitInfo.plate,
    image: car.image,
    featured: car.featured,
  };
});

export const INITIAL_CUSTOMERS: AdminCustomer[] = [
  {
    id: "CUST-01",
    nama: "Ahmad Fauzi",
    email: "ahmad.fauzi@email.com",
    whatsapp: "081288991122",
    totalOrders: 4,
    lastOrderDate: "22 Okt 2024",
    status: "VIP",
  },
  {
    id: "CUST-02",
    nama: "Budi Santoso",
    email: "budi.santoso@email.com",
    whatsapp: "081344556677",
    totalOrders: 3,
    lastOrderDate: "22 Okt 2024",
    status: "Aktif",
  },
  {
    id: "CUST-03",
    nama: "Sari Dewi",
    email: "sari.dewi@email.com",
    whatsapp: "085712349876",
    totalOrders: 2,
    lastOrderDate: "21 Okt 2024",
    status: "Aktif",
  },
  {
    id: "CUST-04",
    nama: "Deni Pratama",
    email: "deni.pratama@email.com",
    whatsapp: "081977665544",
    totalOrders: 5,
    lastOrderDate: "21 Okt 2024",
    status: "VIP",
  },
  {
    id: "CUST-05",
    nama: "Rina Wulandari",
    email: "rina.w@email.com",
    whatsapp: "081233445599",
    totalOrders: 2,
    lastOrderDate: "20 Okt 2024",
    status: "Aktif",
  },
  {
    id: "CUST-06",
    nama: "Hendra Wijaya",
    email: "hendra.w@email.com",
    whatsapp: "087899001122",
    totalOrders: 1,
    lastOrderDate: "19 Okt 2024",
    status: "Aktif",
  },
];

export const WEEKLY_REVENUE = [
  { day: "Sen", amount: 2400000 },
  { day: "Sel", amount: 3100000 },
  { day: "Rab", amount: 2800000 },
  { day: "Kam", amount: 4600000 },
  { day: "Jum", amount: 3900000 },
  { day: "Sab", amount: 5200000 },
  { day: "Min", amount: 6600000 },
];

export const DEFAULT_SETTINGS: AdminSettings = {
  companyName: "INAD RENT CAR",
  whatsappNumber: "+62 812-4900-4886",
  email: "info@inadrentcar.com",
  address: "Jl. Kyai Parseh Jaya No.rt07rw 05, Bumiayu, Kec. Kedungkandang, Kota Malang, Jawa Timur 65135",
  operatingHours: "24 Jam / 7 Hari",
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function formatShortDate(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
}

/* ---------- ADMIN AUTH ---------- */
export function adminLogin(
  username: string,
  password: string
): { ok: boolean; message?: string } {
  if (username.trim() === "INAD" && password === "1n4d123") {
    if (canUseStorage()) {
      localStorage.setItem(
        ADMIN_AUTH_KEY,
        JSON.stringify({ username: "INAD", loggedInAt: new Date().toISOString() })
      );
      try {
        sessionStorage.setItem("inad_admin_auth", "true");
      } catch {
        // Ignore sessionStorage errors
      }
    }
    return { ok: true };
  }
  return {
    ok: false,
    message: "Username atau password salah! Silakan periksa kembali akses Admin Anda.",
  };
}

export function isAdminLoggedIn(): boolean {
  if (!canUseStorage()) return false;
  try {
    if (sessionStorage.getItem("inad_admin_auth") === "true") {
      return true;
    }
  } catch {
    // Ignore
  }
  try {
    const raw = localStorage.getItem(ADMIN_AUTH_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed?.username === "INAD";
  } catch {
    return false;
  }
}

export function adminLogout(): void {
  if (!canUseStorage()) return;
  localStorage.removeItem(ADMIN_AUTH_KEY);
  try {
    sessionStorage.removeItem("inad_admin_auth");
  } catch {
    // Ignore
  }
}

/* ---------- ORDERS ---------- */
export function getOrders(): AdminOrder[] {
  if (!canUseStorage()) return INITIAL_ORDERS;
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    return JSON.parse(raw) as AdminOrder[];
  } catch {
    return INITIAL_ORDERS;
  }
}

export function saveOrders(orders: AdminOrder[]): void {
  if (!canUseStorage()) return;
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function getOrderById(id: string): AdminOrder | undefined {
  return getOrders().find((o) => o.id === id);
}

export function addCustomerBooking(input: {
  customerName: string;
  customerWhatsapp: string;
  customerEmail?: string;
  carSlug: string;
  carName: string;
  paket: RentalPackage;
  serviceMode: ServiceMode;
  startDate: string;
  pickupTime: string;
  duration: number;
  pickupLocation: string;
  notes?: string;
  totalPrice: number;
}): AdminOrder {
  const existing = getOrders();
  const newOrder: AdminOrder = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    customerName: input.customerName,
    customerWhatsapp: input.customerWhatsapp,
    customerEmail: input.customerEmail,
    carSlug: input.carSlug,
    carName: input.carName,
    paket: input.paket,
    serviceMode: input.serviceMode,
    startDate: input.startDate,
    displayDate: formatShortDate(input.startDate),
    pickupTime: input.pickupTime,
    duration: input.duration,
    pickupLocation: input.pickupLocation,
    notes: input.notes,
    totalPrice: input.totalPrice,
    status: "Menunggu",
    createdAt: new Date().toISOString(),
  };

  saveOrders([newOrder, ...existing]);
  syncCustomer({
    nama: input.customerName,
    email: input.customerEmail || "-",
    whatsapp: input.customerWhatsapp,
    orderDate: newOrder.displayDate,
  });

  return newOrder;
}

export function updateOrderStatus(id: string, status: OrderStatus): AdminOrder[] {
  const orders = getOrders();
  const target = orders.find((o) => o.id === id);
  const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
  saveOrders(updated);

  // Sync fleet status if order becomes Berlangsung or Selesai
  if (target) {
    const fleet = getAdminFleet();
    const updatedFleet = fleet.map((item) => {
      if (item.slug !== target.carSlug) return item;
      if (status === "Berlangsung") {
        const nextAvail = Math.max(0, item.availableUnits - 1);
        return {
          ...item,
          availableUnits: nextAvail,
          status: nextAvail === 0 ? ("Disewa" as FleetStatus) : item.status,
        };
      }
      if (status === "Selesai" || status === "Dibatalkan") {
        const nextAvail = Math.min(item.totalUnits, item.availableUnits + 1);
        return {
          ...item,
          availableUnits: nextAvail,
          status: nextAvail > 0 ? ("Ready" as FleetStatus) : item.status,
        };
      }
      return item;
    });
    saveAdminFleet(updatedFleet);
  }

  return updated;
}

/* ---------- FLEET ---------- */
export function getAdminFleet(): AdminFleetItem[] {
  if (!canUseStorage()) return INITIAL_FLEET;
  try {
    const raw = localStorage.getItem(FLEET_KEY);
    if (!raw) {
      localStorage.setItem(FLEET_KEY, JSON.stringify(INITIAL_FLEET));
      return INITIAL_FLEET;
    }
    return JSON.parse(raw) as AdminFleetItem[];
  } catch {
    return INITIAL_FLEET;
  }
}

export function saveAdminFleet(items: AdminFleetItem[]): void {
  if (!canUseStorage()) return;
  localStorage.setItem(FLEET_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("inad_fleet_updated"));
}

const VALID_CATEGORIES = new Set<Car["category"]>([
  "Rombongan",
  "MPV Keluarga",
  "Luxury",
  "SUV",
  "City Car",
]);

/**
 * Converts AdminFleetItem records from localStorage into full Car records
 * for the public homepage, /armada, /harga, /pesan, and /armada/[slug].
 */
export function getLiveCustomerCars(): Array<Car & { fleetStatus: FleetStatus; availableUnits: number }> {
  const fleet = getAdminFleet();
  return fleet.map((item) => {
    const base = CARS.find((c) => c.slug === item.slug);
    const category: Car["category"] = VALID_CATEGORIES.has(
      item.category as Car["category"]
    )
      ? (item.category as Car["category"])
      : "MPV Keluarga";

    return {
      slug: item.slug,
      name: item.name,
      category,
      featured: item.featured ?? base?.featured ?? true,
      seats: item.seats,
      transmission: item.transmission,
      shortSpec: `Kapasitas ${item.seats} Penumpang • ${item.transmission}`,
      fuel: base?.fuel ?? "Bensin / Diesel",
      engine: base?.engine ?? "Unit Terawat Resmi",
      luggage: base?.luggage ?? "3–4 Koper",
      year: base?.year ?? "2024",
      color: base?.color ?? "Sesuai Unit",
      priceDaily: item.priceDaily,
      priceWeekly: item.priceWeekly,
      priceMonthly: item.priceMonthly,
      driverFeePerDay: base?.driverFeePerDay ?? 150000,
      selfDriveAvailable: base?.selfDriveAvailable ?? true,
      image: item.image,
      tagline:
        base?.tagline ??
        `${item.name} siap menemani perjalanan nyaman Anda bersama INAD RENT CAR`,
      description:
        base?.description ??
        `${item.name} (${item.plateNumber}) hadir dalam kondisi prima, bersih, dan terawat rutin untuk perjalanan keluarga, dinas, maupun wisata.`,
      features: base?.features ?? [
        `Kapasitas nyaman ${item.seats} penumpang`,
        `Transmisi ${item.transmission} halus & responsif`,
        "AC dingin merata seluruh kabin",
        "Audio & konektivitas multimedia",
      ],
      includes: base?.includes ?? [
        "Asuransi kendaraan lengkap",
        "Unit bersih, wangi, dan servis berkala",
        "Dukungan CS WhatsApp 24/7",
      ],
      fleetStatus: item.status,
      availableUnits: item.availableUnits,
    };
  });
}

export function toggleFleetStatus(slug: string): AdminFleetItem[] {
  const fleet = getAdminFleet();
  const next = fleet.map((item) => {
    if (item.slug !== slug) return item;
    const nextStatus: FleetStatus = item.status === "Ready" ? "Disewa" : "Ready";
    const nextAvail =
      nextStatus === "Ready"
        ? Math.max(1, item.availableUnits || item.totalUnits)
        : 0;
    return {
      ...item,
      status: nextStatus,
      availableUnits: Math.min(item.totalUnits, nextAvail),
    };
  });
  saveAdminFleet(next);
  return next;
}

export function upsertFleetItem(item: AdminFleetItem): AdminFleetItem[] {
  const fleet = getAdminFleet();
  const exists = fleet.some((f) => f.slug === item.slug);
  const next = exists
    ? fleet.map((f) => (f.slug === item.slug ? item : f))
    : [item, ...fleet];
  saveAdminFleet(next);
  return next;
}

export function deleteFleetItem(slug: string): AdminFleetItem[] {
  const fleet = getAdminFleet();
  const next = fleet.filter((f) => f.slug !== slug);
  saveAdminFleet(next);
  return next;
}

/* ---------- CUSTOMERS ---------- */
export function getAdminCustomers(): AdminCustomer[] {
  if (!canUseStorage()) return INITIAL_CUSTOMERS;
  try {
    const raw = localStorage.getItem(CUSTOMERS_KEY);
    if (!raw) {
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(INITIAL_CUSTOMERS));
      return INITIAL_CUSTOMERS;
    }
    return JSON.parse(raw) as AdminCustomer[];
  } catch {
    return INITIAL_CUSTOMERS;
  }
}

export function syncCustomer(data: {
  nama: string;
  email: string;
  whatsapp: string;
  orderDate?: string;
}): void {
  if (!canUseStorage()) return;
  const customers = getAdminCustomers();
  const idx = customers.findIndex(
    (c) =>
      c.whatsapp === data.whatsapp ||
      (data.email !== "-" && c.email.toLowerCase() === data.email.toLowerCase())
  );

  if (idx >= 0) {
    const existing = customers[idx];
    const nextOrders = existing.totalOrders + (data.orderDate ? 1 : 0);
    customers[idx] = {
      ...existing,
      nama: data.nama || existing.nama,
      email: data.email !== "-" ? data.email : existing.email,
      totalOrders: nextOrders,
      lastOrderDate: data.orderDate || existing.lastOrderDate,
      status: nextOrders >= 4 ? "VIP" : "Aktif",
    };
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
  } else {
    const newCustomer: AdminCustomer = {
      id: `CUST-${Date.now().toString().slice(-4)}`,
      nama: data.nama,
      email: data.email,
      whatsapp: data.whatsapp,
      totalOrders: data.orderDate ? 1 : 0,
      lastOrderDate: data.orderDate || formatShortDate(new Date().toISOString()),
      status: "Aktif",
    };
    localStorage.setItem(
      CUSTOMERS_KEY,
      JSON.stringify([newCustomer, ...customers])
    );
  }
}

/* ---------- SETTINGS ---------- */
export function getAdminSettings(): AdminSettings {
  if (!canUseStorage()) return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return JSON.parse(raw) as AdminSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAdminSettings(settings: AdminSettings): void {
  if (!canUseStorage()) return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
