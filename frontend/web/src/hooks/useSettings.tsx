import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import api from '../api';
import { fetchMaintenanceFlag } from '../firebase';

interface SettingsContextType {
    settings: Record<string, string>;
    maintenance: boolean;
    loaded: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [settings, setSettings] = useState<Record<string, string>>({});
    const [maintenance, setMaintenance] = useState(false);
    const [settingsReady, setSettingsReady] = useState(false);
    const [maintenanceReady, setMaintenanceReady] = useState(false);

    useEffect(() => {
        const fetchSettings = () => {
            api.get('/settings')
                .then(res => setSettings(res.data || {}))
                .catch(err => {
                    console.error('Failed to fetch settings:', err);
                })
                .finally(() => setSettingsReady(true));
        };

        fetchSettings();
        const interval = setInterval(fetchSettings, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const refreshMaintenance = () => {
            fetchMaintenanceFlag()
                .then(setMaintenance)
                .catch(() => setMaintenance(false))
                .finally(() => setMaintenanceReady(true));
        };

        refreshMaintenance();
        const interval = setInterval(refreshMaintenance, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <SettingsContext.Provider value={{ settings, maintenance, loaded: settingsReady && maintenanceReady }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = (): SettingsContextType => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
