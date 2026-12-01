"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Pesanan {
  id: string;
  nama: string;
  mobil: string;
  tanggal: string;
  durasi: string;
  total: string;
  status: "Selesai" | "Berlangsung" | "Menunggu";
}

interface Armada {
  id: number;
  nama: string;
  plat: string;
  harga: number;
  kapasitas: string;
  status: "Ready" | "Disewa";
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const [pesananList, setPesananList] = useState<Pesanan[]>([
    { id: "INV-2401", nama: "Ahmad Fauzi", mobil: "Toyota Hiace", tanggal: "22 Okt 2024", durasi: "2 Hari", total: "Rp 2.400.000", status: "Selesai" },
    { id: "INV-2402", nama: "Budi Santoso", mobil: "Toyota Innova", tanggal: "22 Okt 2024", durasi: "1 Hari", total: "Rp 750.000", status: "Berlangsung" },
    { id: "INV-2403", nama: "Sari Dewi", mobil: "Toyota Avanza", tanggal: "21 Okt 2024", durasi: "3 Hari", total: "Rp 1.350.000", status: "Selesai" },
    { id: "INV-2404", nama: "Deni Pratama", mobil: "Toyota Alphard", tanggal: "21 Okt 2024", durasi: "1 Hari", total: "Rp 2.500.000", status: "Menunggu" },
  ]);
  const [selectedPesanan, setSelectedPesanan] = useState<Pesanan | null>(null);

  const [armadaList, setArmadaList] = useState<Armada[]>([
    { id: 1, nama: "Toyota Hiace", plat: "N 7123 AB", harga: 1200000, kapasitas: "14 Kursi", status: "Ready" },
    { id: 2, nama: "Toyota Innova", plat: "N 1489 CD", harga: 750000, kapasitas: "7 Kursi", status: "Disewa" },
    { id: 3, nama: "Toyota Avanza", plat: "N 1920 EF", harga: 450000, kapasitas: "7 Kursi", status: "Ready" },
    { id: 4, nama: "Toyota Alphard", plat: "N 1 VIP", harga: 2500000, kapasitas: "6 Kursi", status: "Ready" },
  ]);

  const [editingMobil, setEditingMobil] = useState<Armada | null>(null);
  const [formMobil, setFormMobil] = useState({
    nama: "", plat: "", harga: "", kapasitas: "7 Kursi", status: "Ready" as "Ready" | "Disewa",
  });

  useEffect(() => {
    const auth = sessionStorage.getItem("inad_admin_auth");
    if (auth !== "true") router.push("/login");
    else setIsAuthorized(true);
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem("inad_admin_auth");
    router.push("/login");
  };

  const cycleStatusPesanan = (id: string) => {
    const urutan: Pesanan["status"][] = ["Menunggu", "Berlangsung", "Selesai"];
    setPesananList((prev) => prev.map((item) => item.id === id ? { ...item, status: urutan[(urutan.indexOf(item.status) + 1) % urutan.length] } : item));
  };

  const toggleStatusMobil = (id: number) => {
    setArmadaList((prev) => prev.map((m) => m.id === id ? { ...m, status: m.status === "Ready" ? "Disewa" : "Ready" } : m));
  };

  const handleSaveMobil = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formMobil.nama || !formMobil.harga) return;
    if (editingMobil) {
      setArmadaList((prev) => prev.map((m) => m.id === editingMobil.id ? { ...m, nama: formMobil.nama, plat: formMobil.plat || m.plat, harga: Number(formMobil.harga), kapasitas: formMobil.kapasitas, status: formMobil.status } : m));
      setEditingMobil(null);
    } else {
      setArmadaList((prev) => [...prev, { id: Date.now(), nama: formMobil.nama, plat: formMobil.plat || "N 8899 XX", harga: Number(formMobil.harga), kapasitas: formMobil.kapasitas, status: formMobil.status }]);
    }
    setFormMobil({ nama: "", plat: "", harga: "", kapasitas: "7 Kursi", status: "Ready" });
  };

  const startEditMobil = (mobil: Armada) => {
    setEditingMobil(mobil);
    setFormMobil({ nama: mobil.nama, plat: mobil.plat, harga: String(mobil.harga), kapasitas: mobil.kapasitas, status: mobil.status });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isAuthorized) return null;

  const filteredPesanan = pesananList.filter((p) => p.nama.toLowerCase().includes(search.toLowerCase()) || p.mobil.toLowerCase().includes(search.toLowerCase()));
  const filteredArmada = armadaList.filter((a) => a.nama.toLowerCase().includes(search.toLowerCase()) || a.plat.toLowerCase().includes(search.toLowerCase()));

  const menus = ["Dashboard", "Armada", "Pesanan", "Pelanggan", "Laporan", "Pengaturan"];
  const bottomMenus = ["Dashboard", "Armada", "Pesanan", "Pelanggan"];

  const renderMenuIcon = (name: string) => {
    const cls = "w-5 h-5";
    switch (name) {
      case "Dashboard": return (<svg className={cls} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>);
      case "Armada": return (<svg className={cls} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h8m-8 5h8m-4 5h4M5 17h14a2 2 0 002-2V9a2 2 0 00-2-2h-1.5l-1.7-2.5A2 2 0 0014.1 3.5H9.9a2 2 0 00-1.7 1L6.5 7H5a2 2 0 00-2 2v6a2 2 0 002 2z" /><circle cx="7.5" cy="17.5" r="1.5" /><circle cx="16.5" cy="17.5" r="1.5" /></svg>);
      case "Pesanan": return (<svg className={cls} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>);
      case "Pelanggan": return (<svg className={cls} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
      case "Laporan": return (<svg className={cls} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>);
      default: return (<svg className={cls} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
    }
  };

  const statusPesananCls = (s: string) => s === "Selesai" ? "bg-emerald-500" : s === "Berlangsung" ? "bg-blue-500" : "bg-amber-400 text-slate-900";

  return (
    <div className="min-h-screen bg-[#F3F6FA] flex font-sans text-slate-800 pb-20 lg:pb-0">
      {/* SIDEBAR DESKTOP */}
      <aside className="hidden lg:flex w-64 bg-[#0B172E] text-white flex-col justify-between shrink-0 sticky top-0 h-screen">
        <div>
          <div className="p-6 flex items-center gap-3 border-b border-slate-800/80">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 9l10 13 10-13-10-7z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20M12 22V9" /></svg>
            </div>
            <div><h2 className="font-extrabold text-sm tracking-wide">INAD RENT CAR</h2><p className="text-[10px] text-blue-400 font-semibold tracking-wider">RENT CAR MANAGEMENT</p></div>
          </div>
          <nav className="p-4 space-y-1.5">
            {menus.map((menu) => (
              <button key={menu} onClick={() => setActiveMenu(menu)} className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition ${activeMenu === menu ? "bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white shadow-md" : "text-slate-300 hover:bg-slate-800/60 hover:text-white"}`}>{renderMenuIcon(menu)}<span>{menu}</span></button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5"><div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center"><span className="text-xs font-bold">A</span></div><div><p className="text-xs font-semibold">Admin</p><p className="text-[10px] text-slate-400">admin@inadrentcar.com</p></div></div>
          <button onClick={handleLogout} className="text-xs text-slate-300 hover:text-red-400 font-medium">Keluar</button>
        </div>
      </aside>

      {/* HEADER HP */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 bg-[#0B172E] text-white px-4 py-3.5 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 9l10 13 10-13-10-7z" /></svg></div>
          <div className="leading-none"><p className="font-extrabold text-[13px] tracking-wide">INAD RENT CAR</p><p className="text-[9px] text-blue-400 font-semibold tracking-wider mt-0.5">ADMIN PANEL</p></div>
        </div>
        <div className="flex items-center gap-1">
          <button className="relative p-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg><span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2" /></button>
          <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
        </div>
      </header>

      {showMobileMenu && (
        <div className="lg:hidden fixed top-[60px] inset-x-3 z-50 bg-white rounded-2xl shadow-xl border border-slate-100 p-2">
          {["Laporan", "Pengaturan"].map((m) => (
            <button key={m} onClick={() => { setActiveMenu(m); setShowMobileMenu(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${activeMenu === m ? "bg-blue-50 text-blue-700" : "text-slate-700"}`}>{renderMenuIcon(m)} {m}</button>
          ))}
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600">Keluar</button>
        </div>
      )}

      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto w-full max-w-[100vw] pt-[76px] lg:pt-8">
        <header className="hidden lg:flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-slate-900">{activeMenu}</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" /></svg>
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari pesanan, pelanggan..." className="bg-white border border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-blue-500" />
            </div>
            <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 text-sm font-semibold"><span>Admin</span></div>
          </div>
        </header>

        <div className="lg:hidden mb-5">
          <h1 className="text-[22px] font-bold text-slate-900 leading-tight">Halo, Admin</h1>
          <p className="text-[12px] text-slate-500 mt-1">Berikut ringkasan INAD hari ini</p>
          <div className="relative mt-3">
            <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" /></svg>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari pesanan, pelanggan..." className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500" />
          </div>
        </div>

        {activeMenu === "Dashboard" && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 lg:mb-8">
              {[
                { label: "Total Pesanan", value: "248", sub: "+12% dari bulan lalu", color: "bg-blue-600" },
                { label: "Pendapatan Hari Ini", value: "Rp 4.5jt", sub: "+8.2% dari kemarin", color: "bg-emerald-500" },
                { label: "Mobil Tersedia", value: "12", sub: "Dari 18 Unit Mobil", color: "bg-amber-500" },
                { label: "Pelanggan Aktif", value: "89", sub: "+5 pelanggan baru", color: "bg-indigo-500" },
              ].map((c) => (
                <div key={c.label} className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className={`w-9 h-9 lg:w-12 lg:h-12 rounded-xl ${c.color} text-white flex items-center justify-center mb-3 lg:mb-4 text-xs font-bold`}>{c.label[0]}</div>
                  <p className="text-[11px] lg:text-xs text-slate-500 font-medium leading-tight">{c.label}</p>
                  <h3 className="text-[20px] lg:text-3xl font-extrabold my-1">{c.value}</h3>
                  <p className="text-[10px] lg:text-xs text-emerald-600 font-semibold">{c.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mb-6">
              <div className="lg:col-span-7 bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4"><h2 className="text-[16px] lg:text-lg font-bold">Pesanan Terbaru</h2><button onClick={() => setActiveMenu("Pesanan")} className="text-xs font-semibold text-blue-600">Lihat Semua</button></div>
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full text-left"><thead><tr className="bg-slate-50 text-slate-500 text-xs font-semibold"><th className="py-3 px-4 rounded-l-lg">Nama</th><th className="py-3 px-4">Mobil</th><th className="py-3 px-4">Tanggal</th><th className="py-3 px-4 rounded-r-lg">Status</th></tr></thead>
                    <tbody className="divide-y divide-slate-100 text-sm">{filteredPesanan.map((item) => (
                      <tr key={item.id}><td className="py-3.5 px-4 font-semibold">{item.nama}</td><td className="py-3.5 px-4 text-slate-700">{item.mobil}</td><td className="py-3.5 px-4 text-slate-500">{item.tanggal}</td><td className="py-3.5 px-4"><button onClick={() => cycleStatusPesanan(item.id)} className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusPesananCls(item.status)}`}>{item.status}</button></td></tr>))}
                    </tbody></table>
                </div>
                <div className="lg:hidden space-y-3">
                  {filteredPesanan.map((item) => (
                    <div key={item.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex items-start justify-between gap-3">
                      <div className="min-w-0"><p className="font-bold text-[14px] truncate">{item.nama}</p><p className="text-[11px] text-slate-500 mt-0.5">{item.mobil} • {item.tanggal} • {item.durasi}</p><p className="text-[11px] font-semibold mt-1">{item.total}</p></div>
                      <button onClick={() => cycleStatusPesanan(item.id)} className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white ${statusPesananCls(item.status)}`}>{item.status}</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <h2 className="text-[16px] lg:text-lg font-bold mb-2">Pendapatan Mingguan</h2>
                <svg viewBox="0 0 360 180" className="w-full h-40 overflow-visible"><defs><linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" /><stop offset="100%" stopColor="#2563EB" stopOpacity="0" /></linearGradient></defs>
                  {[30, 65, 100, 135].map((y, i) => <line key={i} x1="35" y1={y} x2="345" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />)}
                  <path d="M 45 120 L 95 102 L 145 85 L 195 95 L 245 72 L 295 72 L 335 28 L 335 145 L 45 145 Z" fill="url(#chartGrad)" />
                  <path d="M 45 120 L 95 102 L 145 85 L 195 95 L 245 72 L 295 72 L 335 28" fill="none" stroke="#1E40AF" strokeWidth="2.5" strokeLinecap="round" />
                  {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d, i) => <text key={i} x={45 + i * 48.3} y="165" textAnchor="middle" fontSize="11" fill="#475569">{d}</text>)}
                </svg>
                <p className="text-xs text-slate-500 pt-3 border-t border-slate-100 mt-2">Total minggu ini • <strong className="text-slate-900">Rp 28.6jt</strong> • <span className="text-emerald-600 font-semibold">+15.3%</span></p>
              </div>
            </div>

            <div className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-4"><h2 className="text-[16px] lg:text-lg font-bold">Status Unit</h2><button onClick={() => setActiveMenu("Armada")} className="text-xs font-semibold text-blue-600">Kelola Armada</button></div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                {armadaList.map((m) => (
                  <div key={m.id} className="p-3.5 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-start gap-2"><span className="text-[10px] font-mono bg-slate-100 px-1.5 py-0.5 rounded">{m.plat}</span><button onClick={() => toggleStatusMobil(m.id)} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${m.status === "Ready" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{m.status}</button></div>
                    <h4 className="font-bold text-[13px] lg:text-sm mt-2 leading-tight">{m.nama}</h4><p className="text-[11px] text-slate-500 mt-1">Rp {m.harga.toLocaleString("id-ID")}/hari</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeMenu === "Armada" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            <div className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 h-fit shadow-sm">
              <h2 className="text-lg font-bold mb-4">{editingMobil ? "Edit Mobil" : "Tambah Armada"}</h2>
              <form onSubmit={handleSaveMobil} className="space-y-3.5">
                <input required value={formMobil.nama} onChange={(e) => setFormMobil({ ...formMobil, nama: e.target.value })} placeholder="Nama Mobil - Toyota Fortuner" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <input required value={formMobil.plat} onChange={(e) => setFormMobil({ ...formMobil, plat: e.target.value })} placeholder="Plat - N 1234 AB" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <input type="number" required value={formMobil.harga} onChange={(e) => setFormMobil({ ...formMobil, harga: e.target.value })} placeholder="Harga / Hari - 850000" className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm" />
                <select value={formMobil.status} onChange={(e) => setFormMobil({ ...formMobil, status: e.target.value as any })} className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm"><option value="Ready">Ready</option><option value="Disewa">Disewa</option></select>
                <div className="flex gap-2"><button className="flex-1 bg-blue-600 text-white font-semibold py-2.5 rounded-lg text-sm">{editingMobil ? "Simpan" : "Tambah Mobil"}</button>{editingMobil && <button type="button" onClick={() => { setEditingMobil(null); setFormMobil({ nama: "", plat: "", harga: "", kapasitas: "7 Kursi", status: "Ready" }); }} className="px-3 py-2 bg-slate-200 rounded-lg text-sm font-semibold">Batal</button>}</div>
              </form>
            </div>
            <div className="lg:col-span-2 bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h2 className="text-lg font-bold mb-4">Daftar Armada ({armadaList.length})</h2>
              <div className="hidden lg:block overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="bg-slate-50 text-slate-500 text-xs"><th className="py-3 px-4">Mobil</th><th className="py-3 px-4">Plat</th><th className="py-3 px-4">Harga</th><th className="py-3 px-4">Status</th><th className="py-3 px-4">Aksi</th></tr></thead><tbody className="divide-y divide-slate-100">{filteredArmada.map((m) => (<tr key={m.id}><td className="py-3.5 px-4 font-semibold">{m.nama}</td><td className="py-3.5 px-4 font-mono text-xs">{m.plat}</td><td className="py-3.5 px-4">Rp {m.harga.toLocaleString("id-ID")}</td><td className="py-3.5 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${m.status === "Ready" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{m.status}</span></td><td className="py-3.5 px-4"><button onClick={() => startEditMobil(m)} className="text-blue-600 font-semibold text-xs">Edit</button></td></tr>))}</tbody></table></div>
              <div className="lg:hidden space-y-3">{filteredArmada.map((m) => (
                <div key={m.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 flex justify-between gap-3"><div><p className="font-bold text-[14px]">{m.nama}</p><p className="text-[11px] text-slate-500 font-mono mt-0.5">{m.plat} • {m.kapasitas}</p><p className="text-[12px] font-semibold mt-1">Rp {m.harga.toLocaleString("id-ID")}/hari</p></div><div className="flex flex-col items-end gap-2 shrink-0"><span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${m.status === "Ready" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{m.status}</span><button onClick={() => startEditMobil(m)} className="text-blue-600 font-semibold text-xs px-2">Edit</button></div></div>))}
              </div>
            </div>
          </div>
        )}

        {activeMenu === "Pesanan" && (
          <div className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Manajemen Pesanan</h2>
            <div className="hidden lg:block overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="bg-slate-50 text-slate-500 text-xs"><th className="py-3 px-4">Kode</th><th className="py-3 px-4">Pelanggan</th><th className="py-3 px-4">Mobil</th><th className="py-3 px-4">Tanggal</th><th className="py-3 px-4">Total</th><th className="py-3 px-4">Status</th><th className="py-3 px-4">Detail</th></tr></thead><tbody className="divide-y divide-slate-100">{filteredPesanan.map((p) => (<tr key={p.id}><td className="py-3.5 px-4 font-mono text-xs font-semibold">{p.id}</td><td className="py-3.5 px-4 font-semibold">{p.nama}</td><td className="py-3.5 px-4">{p.mobil}</td><td className="py-3.5 px-4">{p.tanggal} ({p.durasi})</td><td className="py-3.5 px-4 font-semibold">{p.total}</td><td className="py-3.5 px-4"><button onClick={() => cycleStatusPesanan(p.id)} className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${statusPesananCls(p.status)}`}>{p.status}</button></td><td className="py-3.5 px-4"><button onClick={() => setSelectedPesanan(p)} className="text-blue-600 font-semibold text-xs">Detail</button></td></tr>))}</tbody></table></div>
            <div className="lg:hidden space-y-3">{filteredPesanan.map((p) => (
              <div key={p.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50"><div className="flex justify-between gap-2"><div className="min-w-0"><p className="font-bold text-[14px]">{p.nama}</p><p className="text-[11px] text-slate-500">{p.id} • {p.mobil}</p></div><button onClick={() => cycleStatusPesanan(p.id)} className={`h-fit shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white ${statusPesananCls(p.status)}`}>{p.status}</button></div><p className="text-[12px] mt-2">{p.tanggal} ({p.durasi}) • <b>{p.total}</b></p><button onClick={() => setSelectedPesanan(p)} className="text-blue-600 font-semibold text-xs mt-2">Lihat Detail →</button></div>))}
            </div>
            {selectedPesanan && (<div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200"><div className="flex justify-between gap-3"><div><h3 className="font-bold text-sm">Detail {selectedPesanan.id}</h3><p className="text-[13px] text-slate-600 mt-1">{selectedPesanan.nama} • {selectedPesanan.mobil} • {selectedPesanan.total}</p></div><button onClick={() => setSelectedPesanan(null)} className="text-xs font-semibold shrink-0">Tutup ✕</button></div></div>)}
          </div>
        )}

        {activeMenu === "Pelanggan" && (
          <div className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Pelanggan Aktif (89)</h2>
            <div className="hidden lg:block"><table className="w-full text-left text-sm"><thead><tr className="bg-slate-50 text-slate-500 text-xs"><th className="py-3 px-4">Nama</th><th className="py-3 px-4">Mobil Terakhir</th><th className="py-3 px-4">Status</th></tr></thead><tbody className="divide-y divide-slate-100">{pesananList.map((p) => (<tr key={p.id}><td className="py-3.5 px-4 font-semibold">{p.nama}</td><td className="py-3.5 px-4">{p.mobil}</td><td className="py-3.5 px-4"><span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">Terverifikasi</span></td></tr>))}</tbody></table></div>
            <div className="lg:hidden space-y-3">{pesananList.map((p) => (<div key={p.id} className="p-3.5 rounded-xl border border-slate-100 flex justify-between gap-2"><div><p className="font-bold text-[14px]">{p.nama}</p><p className="text-[12px] text-slate-500">{p.mobil}</p></div><span className="h-fit shrink-0 px-2 py-1 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">Terverifikasi</span></div>))}</div>
          </div>
        )}

        {activeMenu === "Laporan" && (
          <div className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold mb-4">Laporan Keuangan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100"><p className="text-xs text-blue-600 font-semibold">Pendapatan Kotor</p><p className="text-xl lg:text-2xl font-bold mt-1">Rp 94.500.000</p></div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-100"><p className="text-xs text-amber-600 font-semibold">Biaya Operasional</p><p className="text-xl lg:text-2xl font-bold mt-1">Rp 18.200.000</p></div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100"><p className="text-xs text-emerald-600 font-semibold">Laba Bersih</p><p className="text-xl lg:text-2xl font-bold mt-1">Rp 76.300.000</p></div>
            </div>
          </div>
        )}

        {activeMenu === "Pengaturan" && (
          <div className="bg-white p-4 lg:p-6 rounded-2xl border border-slate-100 shadow-sm max-w-xl">
            <h2 className="text-lg font-bold mb-4">Pengaturan</h2>
            <div className="space-y-3 text-sm text-slate-600"><p><strong>Nama Usaha:</strong> INAD RENT CAR</p><p><strong>Username Admin:</strong> INAD</p><p><strong>Status:</strong> Aktif & Terproteksi</p></div>
            <button onClick={handleLogout} className="mt-6 w-full lg:w-auto bg-red-500 text-white font-semibold py-2.5 px-5 rounded-lg text-sm">Keluar Akun</button>
          </div>
        )}
      </main>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-2 py-2 flex justify-around items-center shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        {bottomMenus.map((menu) => (
          <button key={menu} onClick={() => setActiveMenu(menu)} className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl min-w-[64px] ${activeMenu === menu ? "text-[#0B172E] bg-blue-50 font-bold" : "text-slate-400"}`}>{renderMenuIcon(menu)}<span className="text-[11px]">{menu === "Pelanggan" ? "Profil" : menu}</span></button>
        ))}
      </nav>
    </div>
  );
}