import { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { TrafficPoint } from '@/hooks/useTrafficData';

interface TrafficMapProps {
  points: TrafficPoint[];
  isDark: boolean;
  center?: { lat: number; lng: number };
  userLocation?: { lat: number; lng: number } | null;
}

const getTrafficColor = (congestion: 'low' | 'medium' | 'heavy') => {
  switch (congestion) {
    case 'low':
      return '#22c55e';
    case 'medium':
      return '#f59e0b';
    case 'heavy':
      return '#ef4444';
  }
};

const TrafficMap = ({ points, isDark, center, userLocation }: TrafficMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const [mapKey, setMapKey] = useState(0);

  const defaultCenter = center || { lat: 40.7128, lng: -74.006 };

  const getTileUrl = useCallback((dark: boolean) =>
    dark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
  []);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    // Clean up existing map if any
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(mapContainer.current, {
      zoomControl: true,
      center: [defaultCenter.lat, defaultCenter.lng],
      zoom: 12,
    });

    tileLayerRef.current = L.tileLayer(getTileUrl(isDark), {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mapRef.current = map;

    // Force a resize after a short delay to ensure proper rendering
    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        tileLayerRef.current = null;
      }
    };
  }, [mapKey, getTileUrl, isDark]);

  // Update map center when location changes
  useEffect(() => {
    if (!mapRef.current || !center) return;
    
    const map = mapRef.current;
    
    // Check if map is still valid
    try {
      map.flyTo([center.lat, center.lng], 12, { duration: 1.5 });
    } catch (e) {
      // If flyTo fails, reinitialize the map
      setMapKey(prev => prev + 1);
    }
  }, [center?.lat, center?.lng]);

  // Update tile layer when theme changes
  useEffect(() => {
    if (!mapRef.current || !tileLayerRef.current) return;
    tileLayerRef.current.setUrl(getTileUrl(isDark));
  }, [isDark, getTileUrl]);

  // Update markers when points change
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Remove existing markers
    markersRef.current.forEach((marker) => {
      try {
        marker.remove();
      } catch (e) {
        // Marker might already be removed
      }
    });
    markersRef.current = [];

    // Add new markers
    points.forEach((point) => {
      try {
        const marker = L.circleMarker([point.lat, point.lng], {
          radius: 12,
          color: getTrafficColor(point.congestion),
          fillColor: getTrafficColor(point.congestion),
          fillOpacity: 0.6,
          weight: 2,
        });

        marker.bindPopup(`
          <div style="padding: 8px; min-width: 120px;">
            <h3 style="font-weight: 600; font-size: 14px; margin: 0; color: #0f172a;">${point.roadName}</h3>
            <p style="font-size: 12px; margin: 4px 0 0; color: #475569;">Speed: ${point.speed} km/h</p>
            <p style="font-size: 12px; margin: 4px 0 0; text-transform: capitalize; color: #475569;">Congestion: ${point.congestion}</p>
          </div>
        `);

        marker.addTo(map);
        markersRef.current.push(marker);
      } catch (e) {
        // Handle marker creation errors
      }
    });
  }, [points]);

  // Add user location marker and fly to it
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    // Remove existing user marker
    if (userMarkerRef.current) {
      try {
        userMarkerRef.current.remove();
      } catch (e) {}
      userMarkerRef.current = null;
    }

    if (userLocation) {
      // Fly to user location
      try {
        map.flyTo([userLocation.lat, userLocation.lng], 14, { duration: 1.5 });
      } catch (e) {
        setMapKey(prev => prev + 1);
      }

      const userIcon = L.divIcon({
        className: 'user-location-marker',
        html: `
          <div style="position: relative;">
            <div style="width: 24px; height: 24px; background: #3b82f6; border: 4px solid white; border-radius: 50%; box-shadow: 0 2px 10px rgba(59, 130, 246, 0.6);"></div>
            <div style="position: absolute; top: -4px; left: -4px; width: 32px; height: 32px; background: rgba(59, 130, 246, 0.3); border-radius: 50%; animation: pulse 2s infinite;"></div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .bindPopup(`
          <div style="padding: 10px; min-width: 140px;">
            <h3 style="font-weight: 600; font-size: 14px; margin: 0; color: #0f172a;">📍 Your Location</h3>
            <p style="font-size: 12px; margin: 6px 0 0; color: #475569;">Lat: ${userLocation.lat.toFixed(4)}</p>
            <p style="font-size: 12px; margin: 4px 0 0; color: #475569;">Lng: ${userLocation.lng.toFixed(4)}</p>
          </div>
        `)
        .addTo(map);
      
      userMarkerRef.current = marker;
      
      // Open popup automatically
      marker.openPopup();
    }
  }, [userLocation?.lat, userLocation?.lng]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden">
      <div key={mapKey} ref={mapContainer} className="w-full h-full rounded-xl" />
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass-card px-4 py-3 z-[1000]">
        <p className="text-xs font-medium mb-2 text-foreground">Traffic Level</p>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="traffic-indicator traffic-low"></span>
            <span className="text-xs text-muted-foreground">Low</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="traffic-indicator traffic-medium"></span>
            <span className="text-xs text-muted-foreground">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="traffic-indicator traffic-heavy"></span>
            <span className="text-xs text-muted-foreground">Heavy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficMap;
