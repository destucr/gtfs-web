import React from 'react';
import { RefreshCw, Wrench } from 'lucide-react';

const MaintenancePage: React.FC = () => {
  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      backgroundColor: '#f4f4f5',
      color: '#111827',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box',
      fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '520px',
        backgroundColor: '#ffffff',
        border: '1px solid #e4e4e7',
        borderRadius: '16px',
        padding: '34px',
        boxShadow: '0 18px 45px rgba(0, 0, 0, 0.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            backgroundColor: '#111827',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Wrench size={20} />
          </div>
          <div>
            <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#71717a' }}>
              GTFS-Web
            </div>
            <div style={{ fontSize: '16px', fontWeight: 900, color: '#111827' }}>
              TRANSIT MAP
            </div>
          </div>
        </div>

        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '4px 10px',
          borderRadius: '6px',
          backgroundColor: '#fef3c7',
          border: '1px solid #fde68a',
          color: '#92400e',
          fontSize: '10px',
          fontWeight: 800,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}>
          Maintenance
        </span>

        <h1 style={{ margin: '20px 0 0', fontSize: '26px', lineHeight: 1.2, fontWeight: 900, color: '#111827' }}>
          Layanan sedang dalam pemeliharaan
        </h1>
        <p style={{ margin: '12px 0 0', fontSize: '14px', lineHeight: 1.6, color: '#52525b' }}>
          Kami sedang melakukan pembaruan pada portal GTFS-Web untuk meningkatkan kualitas layanan.
          Peta dan informasi rute akan segera tersedia kembali.
        </p>

        <div style={{
          marginTop: '24px',
          borderRadius: '12px',
          backgroundColor: '#fafafa',
          border: '1px solid #e4e4e7',
          padding: '16px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
        }}>
          <RefreshCw size={17} style={{ marginTop: '2px', color: '#71717a', flexShrink: 0 }} />
          <div>
            <p style={{ margin: 0, fontSize: '12px', fontWeight: 800, color: '#18181b' }}>
              Status akan diperbarui otomatis
            </p>
            <p style={{ margin: '4px 0 0', fontSize: '11px', lineHeight: 1.5, color: '#71717a' }}>
              Halaman ini mengecek status layanan secara berkala. Anda dapat mencoba memuat ulang setelah beberapa saat.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            marginTop: '24px',
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            borderRadius: '12px',
            border: 'none',
            backgroundColor: '#111827',
            color: '#ffffff',
            padding: '13px 16px',
            fontSize: '12px',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          <RefreshCw size={15} />
          Muat Ulang Halaman
        </button>
      </div>
    </div>
  );
};

export default MaintenancePage;
