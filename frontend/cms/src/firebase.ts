import { initializeApp, getApps, getApp } from 'firebase/app';
import { getRemoteConfig, fetchAndActivate, getValue } from 'firebase/remote-config';

const firebaseConfig = {
  apiKey: 'AIzaSyD4hNVzBRRvK6GNv4-O8qg6wKA1l-c2QhQ',
  authDomain: 'gtfs-8cd46.firebaseapp.com',
  projectId: 'gtfs-8cd46',
  storageBucket: 'gtfs-8cd46.firebasestorage.app',
  messagingSenderId: '423005370767',
  appId: '1:423005370767:web:60c4a553f8ae252d5e33fa',
  measurementId: 'G-ZVWCWHY1KC',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const remoteConfig = getRemoteConfig(app);

// Keep the poll short enough to react to maintenance switches quickly,
// while avoiding repeated fetches on every render.
remoteConfig.settings = {
  minimumFetchIntervalMillis: 30000,
  fetchTimeoutMillis: 8000,
};
remoteConfig.defaultConfig = { is_maintenance: false };

export async function fetchMaintenanceFlag(): Promise<boolean> {
  try {
    await fetchAndActivate(remoteConfig);
  } catch (err) {
    console.warn('Firebase Remote Config fetch failed:', err);
  }

  const value = getValue(remoteConfig, 'is_maintenance');
  const raw = value.asString().trim().toLowerCase();
  return value.asBoolean() || raw === 'true' || raw === '1' || raw === 'yes';
}
