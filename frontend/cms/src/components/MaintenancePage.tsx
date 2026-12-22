import React from 'react';
import { RefreshCw, Wrench } from 'lucide-react';

const MaintenancePage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-zinc-50 text-zinc-900 flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white border border-zinc-200 rounded-2xl shadow-sm p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
            <Wrench size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">GTFS-Web CMS</p>
            <p className="text-sm font-bold text-zinc-900">Maintenance Mode</p>
          </div>
        </div>

        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
          Sedang Pemeliharaan
        </span>

        <h1 className="mt-5 text-2xl font-black tracking-tight text-zinc-900">
          Sistem sedang dalam pemeliharaan
        </h1>
        <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-600">
          Kami sedang melakukan pembaruan pada layanan GTFS-Web. Akses ke CMS Dashboard
          untuk sementara ditutup agar data tetap aman dan konsisten.
        </p>

        <div className="mt-6 rounded-xl bg-zinc-50 border border-zinc-200 p-4">
          <div className="flex items-start gap-3">
            <RefreshCw size={16} className="mt-0.5 text-zinc-500" />
            <div>
              <p className="text-xs font-bold text-zinc-900">Halaman ini akan mengecek status secara otomatis</p>
              <p className="mt-1 text-[11px] font-medium text-zinc-500">
                Layanan akan tersedia kembali setelah mode pemeliharaan dinonaktifkan. Anda tidak perlu menutup halaman ini.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 text-white px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 active:scale-[0.99] transition-all"
        >
          <RefreshCw size={14} />
          Muat Ulang Halaman
        </button>
      </div>
    </div>
  );
};

export default MaintenancePage;
