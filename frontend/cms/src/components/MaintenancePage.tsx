import React from 'react';

const MaintenancePage: React.FC = () => {
  return (
    <div className="min-h-dvh w-full bg-zinc-50 text-zinc-900 flex items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        <p className="text-xs font-medium text-zinc-500">GTFS-Web CMS</p>
        <h1 className="mt-2 text-base font-semibold text-balance text-zinc-900">
          Sistem sedang dalam pemeliharaan
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-pretty text-zinc-600">
          Kami sedang melakukan pembaruan layanan. Silakan coba beberapa saat lagi.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          Muat ulang
        </button>
        <p className="mt-3 text-[11px] text-zinc-500">Status diperiksa otomatis.</p>
      </div>
    </div>
  );
};

export default MaintenancePage;
