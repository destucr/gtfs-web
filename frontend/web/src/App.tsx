import React from 'react'
import MapComponent from './components/MapComponent'
import MaintenancePage from './components/MaintenancePage'
import { SettingsProvider, useSettings } from './hooks/useSettings'
import './App.css'

const AppContent: React.FC = () => {
  const { maintenance, loaded } = useSettings()

  if (!loaded) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f4f4f5',
        color: '#52525b',
        fontSize: '13px',
        fontWeight: 600,
      }}>
        Memuat layanan...
      </div>
    )
  }

  if (maintenance) return <MaintenancePage />

  return <MapComponent />
}

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  )
}

export default App
