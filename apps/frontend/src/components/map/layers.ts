import type { LayerProps } from 'react-map-gl'

export const buildings3DLayer: LayerProps = {
  id: 'buildings-3d',
  type: 'fill-extrusion',
  source: 'composite',
  'source-layer': 'building',
  filter: ['==', 'extrude', 'true'],
  paint: {
    'fill-extrusion-color': [
      'interpolate', ['linear'], ['get', 'height'],
      0, '#1a1a2e', 50, '#16213e', 100, '#0f3460',
    ],
    'fill-extrusion-height': ['get', 'height'],
    'fill-extrusion-base': ['get', 'min_height'],
    'fill-extrusion-opacity': 0.85,
  },
}

export const skyLayer: LayerProps = {
  id: 'sky',
  type: 'sky',
  paint: {
    'sky-type': 'atmosphere',
    'sky-atmosphere-sun': [0.0, 90.0],
    'sky-atmosphere-sun-intensity': 15,
  },
}

export const trafficFlowLayer: LayerProps = {
  id: 'traffic-flow',
  type: 'line',
  source: 'traffic',
  paint: {
    'line-color': [
      'match', ['get', 'congestion'],
      'low', '#22c55e',
      'moderate', '#f59e0b',
      'heavy', '#ef4444',
      'severe', '#7f1d1d',
      '#6b7280',
    ],
    'line-width': 3,
    'line-opacity': 0.8,
  },
}

export const sensorHeatmapLayer: LayerProps = {
  id: 'sensor-heatmap',
  type: 'heatmap',
  source: 'sensors',
  paint: {
    'heatmap-weight': ['interpolate', ['linear'], ['get', 'value'], 0, 0, 100, 1],
    'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 1, 15, 3],
    'heatmap-color': [
      'interpolate', ['linear'], ['heatmap-density'],
      0, 'rgba(0,0,255,0)',
      0.2, 'rgb(0,255,255)',
      0.4, 'rgb(0,255,0)',
      0.6, 'rgb(255,255,0)',
      0.8, 'rgb(255,128,0)',
      1, 'rgb(255,0,0)',
    ],
    'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 2, 15, 20],
    'heatmap-opacity': 0.7,
  },
}

export const sensorPointLayer: LayerProps = {
  id: 'sensor-points',
  type: 'circle',
  source: 'sensors',
  paint: {
    'circle-radius': 6,
    'circle-color': [
      'match', ['get', 'type'],
      'air_quality', '#22d3ee',
      'traffic', '#f59e0b',
      'noise', '#a78bfa',
      'temperature', '#f87171',
      '#6b7280',
    ],
    'circle-stroke-width': 1.5,
    'circle-stroke-color': '#fff',
    'circle-opacity': 0.9,
  },
}
