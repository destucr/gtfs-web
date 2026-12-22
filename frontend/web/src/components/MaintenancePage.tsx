import React from 'react';

const MaintenancePage: React.FC = () => {
  return (
    <div style={{
      minHeight: '100dvh',
      width: '100vw',
      backgroundColor: '#f4f4f5',
      color: '#18181b',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box',
      fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    }}>
      <div style={{ width: '100%', maxWidth: '420px', textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: '12px', fontWeight: 500, color: '#71717a' }}>
          GTFS-Web
        </p>
        <h1 style={{
          margin: '8px 0 0',
          fontSize: '22px',
          lineHeight: 1.25,
          fontWeight: 700,
          color: '#18181b',
          textWrap: 'balance',
        }}>
          Layanan sedang dalam pemeliharaan
        </h1>
        <p style={{
          margin: '10px 0 0',
          fontSize: '14px',
          lineHeight: 1.6,
          color: '#52525b',
          textWrap: 'pretty',
        }}>
          Kami sedang melakukan pembaruan layanan. Silakan coba beberapa saat lagi.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            marginTop: '20px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#18181b',
            color: '#ffffff',
            padding: '10px 16px',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Muat ulang
        </button>
        <p style={{ margin: '12px 0 0', fontSize: '12px', color: '#71717a' }}>
          Status diperiksa otomatis.
        </p>
      </div>
    </div>
  );
};

export default MaintenancePage;
