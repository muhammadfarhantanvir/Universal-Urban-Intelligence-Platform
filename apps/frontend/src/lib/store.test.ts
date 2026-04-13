import { describe, it, expect, beforeEach } from 'vitest'
import { useUrbanStore, useMapLayersStore, useAlertStore } from './store'

describe('useUrbanStore', () => {
  beforeEach(() => useUrbanStore.setState({ selectedBuildingId: null }))

  it('sets selected building', () => {
    useUrbanStore.getState().setSelectedBuilding('building-123')
    expect(useUrbanStore.getState().selectedBuildingId).toBe('building-123')
  })

  it('clears selected building', () => {
    useUrbanStore.getState().setSelectedBuilding('building-123')
    useUrbanStore.getState().setSelectedBuilding(null)
    expect(useUrbanStore.getState().selectedBuildingId).toBeNull()
  })
})

describe('useMapLayersStore', () => {
  beforeEach(() => useMapLayersStore.setState({ activeLayers: ['buildings'] }))

  it('toggles layer on', () => {
    useMapLayersStore.getState().toggleLayer('traffic')
    expect(useMapLayersStore.getState().activeLayers).toContain('traffic')
  })

  it('toggles layer off', () => {
    useMapLayersStore.getState().toggleLayer('buildings')
    expect(useMapLayersStore.getState().activeLayers).not.toContain('buildings')
  })
})

describe('useAlertStore', () => {
  beforeEach(() => useAlertStore.setState({ alerts: [] }))

  it('adds alert', () => {
    useAlertStore.getState().addAlert({ title: 'Test', message: 'msg', severity: 'info' })
    expect(useAlertStore.getState().alerts).toHaveLength(1)
  })

  it('marks alert as read', () => {
    useAlertStore.getState().addAlert({ title: 'Test', message: 'msg', severity: 'warning' })
    const id = useAlertStore.getState().alerts[0].id
    useAlertStore.getState().markRead(id)
    expect(useAlertStore.getState().alerts[0].read).toBe(true)
  })
})
