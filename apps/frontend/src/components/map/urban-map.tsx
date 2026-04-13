'use client'

import { useRef, useCallback, useState } from 'react'
import Map, { Layer, Source, MapRef } from 'react-map-gl'
import { useUrbanStore, useMapLayersStore } from '@/lib/store'
import { buildings3DLayer, skyLayer, sensorHeatmapLayer, sensorPointLayer } from './layers'
import { MapToolbar } from './map-toolbar'
import 'mapbox-gl/dist/mapbox-gl.css'

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

// Empty GeoJSON for layers that need a source but have no live data yet
const EMPTY_GEOJSON: GeoJSON.FeatureCollection = { type: 'FeatureCollection', features: [] }

// Mock sensor points for visual demo
const MOCK_SENSORS: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [13.405, 52.52] }, properties: { type: 'air_quality', value: 42 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [13.415, 52.515] }, properties: { type: 'traffic', value: 120 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [13.395, 52.525] }, properties: { type: 'noise', value: 65 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [13.41, 52.51] }, properties: { type: 'temperature', value: 18 } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [13.42, 52.53] }, properties: { type: 'air_quality', value: 78 } },
  ],
}

export function UrbanMap() {
  const mapRef = useRef<MapRef>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const { setSelectedBuilding } = useUrbanStore()
  const { activeLayers } = useMapLayersStore()

  const onBuildingClick = useCallback((e: any) => {
    const feature = e.features?.[0]
    if (feature?.properties) {
      setSelectedBuilding(feature.properties.building_id ?? String(feature.id))
    }
  }, [setSelectedBuilding])

  if (!MAPBOX_TOKEN) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-950">
        <div className="text-center space-y-2">
          <p className="text-amber-400 font-medium">Mapbox token not configured</p>
          <p className="text-gray-500 text-sm">Add <code className="text-gray-300">NEXT_PUBLIC_MAPBOX_TOKEN</code> to <code className="text-gray-300">apps/frontend/.env.local</code></p>
        </div>
      </div>
    )
  }

  const showBuildings = mapLoaded && activeLayers.includes('buildings')
  const showSensors = mapLoaded && (
    activeLayers.includes('airQuality') ||
    activeLayers.includes('noise') ||
    activeLayers.includes('temperature') ||
    activeLayers.includes('traffic')
  )

  return (
    <div className="relative w-full h-full">
      <Map
        ref={mapRef}
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={{
          longitude: 13.405,
          latitude: 52.52,
          zoom: 14,
          pitch: 45,
          bearing: -17,
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        terrain={mapLoaded ? { source: 'mapbox-dem', exaggeration: 1.5 } : undefined}
        onClick={onBuildingClick}
        interactiveLayerIds={showBuildings ? ['buildings-3d'] : []}
        onLoad={() => setMapLoaded(true)}
      >
        {mapLoaded && (
          <>
            <Source id="mapbox-dem" type="raster-dem" url="mapbox://mapbox.mapbox-terrain-dem-v1" tileSize={512} />
            <Source id="sensors" type="geojson" data={showSensors ? MOCK_SENSORS : EMPTY_GEOJSON} />
          </>
        )}

        <Layer {...skyLayer} />
        {showBuildings && <Layer {...buildings3DLayer} />}
        {showSensors && (
          <>
            <Layer {...sensorHeatmapLayer} />
            <Layer {...sensorPointLayer} />
          </>
        )}
      </Map>
      <MapToolbar />
    </div>
  )
}
