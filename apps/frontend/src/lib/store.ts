import { create } from 'zustand'

// Urban map state
interface UrbanStore {
  selectedBuildingId: string | null
  setSelectedBuilding: (id: string | null) => void
}

export const useUrbanStore = create<UrbanStore>((set) => ({
  selectedBuildingId: null,
  setSelectedBuilding: (id) => set({ selectedBuildingId: id }),
}))

// Map layer toggles
export type LayerId = 'buildings' | 'traffic' | 'airQuality' | 'noise' | 'temperature'

interface MapLayersStore {
  activeLayers: LayerId[]
  toggleLayer: (id: LayerId) => void
}

export const useMapLayersStore = create<MapLayersStore>((set) => ({
  activeLayers: ['buildings'],
  toggleLayer: (id) =>
    set((state) => ({
      activeLayers: state.activeLayers.includes(id)
        ? state.activeLayers.filter((l) => l !== id)
        : [...state.activeLayers, id],
    })),
}))

// Auth state
export type UserRole = 'admin' | 'city_official' | 'citizen'

interface AuthUser {
  id: string
  name: string
  email: string
}

interface AuthStore {
  token: string | null
  role: UserRole | null
  user: AuthUser | null
  setAuth: (token: string, role: UserRole, user: AuthUser) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  role: null,
  user: null,
  setAuth: (token, role, user) => set({ token, role, user }),
  logout: () => set({ token: null, role: null, user: null }),
}))

// Alert notifications
export type AlertSeverity = 'info' | 'warning' | 'error' | 'success'

export interface Alert {
  id: string
  title: string
  message: string
  severity: AlertSeverity
  timestamp: Date
  read: boolean
}

interface AlertStore {
  alerts: Alert[]
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'read'>) => void
  markRead: (id: string) => void
  clearAll: () => void
}

export const useAlertStore = create<AlertStore>((set) => ({
  alerts: [],
  addAlert: (alert) =>
    set((state) => ({
      alerts: [
        { ...alert, id: crypto.randomUUID(), timestamp: new Date(), read: false },
        ...state.alerts,
      ],
    })),
  markRead: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) => (a.id === id ? { ...a, read: true } : a)),
    })),
  clearAll: () => set({ alerts: [] }),
}))
