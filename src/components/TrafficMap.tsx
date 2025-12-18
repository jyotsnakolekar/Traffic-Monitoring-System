import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { TrafficPoint } from '@/hooks/useTrafficData';

interface TrafficMapProps {
  points: TrafficPoint[];
  isDark: boolean;
  center?: { lat: number; lng: number };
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

const TrafficMap = ({ points, isDark, center }: TrafficMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);
  const [isMapReady, setIsMapReady] = useState(false);

  const defaultCenter = center || { lat: 40.7128, lng: -74.006 };

  const getTileUrl = (dark: boolean) =>
    dark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  // Initialize map once
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    mapRef.current = L.map(mapContainer.current, {
      zoomControl: true,
    }).setView([defaultCenter.lat, defaultCenter.lng], 12);

    tileLayerRef.current = L.tileLayer(getTileUrl(isDark), {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(mapRef.current);

    setIsMapReady(true);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        tileLayerRef.current = null;
      }
    };
  }, []);

  // Update map center when location changes
  useEffect(() => {
    if (!mapRef.current || !center) return;
    mapRef.current.flyTo([center.lat, center.lng], 12, { duration: 1.5 });
  }, [center?.lat, center?.lng]);

  // Update tile layer when theme changes
  useEffect(() => {
    if (!mapRef.current || !tileLayerRef.current) return;

    tileLayerRef.current.setUrl(getTileUrl(isDark));
  }, [isDark]);

  // Update markers when points change
  useEffect(() => {
    if (!mapRef.current || !isMapReady) return;

    // Remove existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    // Add new markers
    points.forEach((point) => {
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

      marker.addTo(mapRef.current!);
      markersRef.current.push(marker);
    });
  }, [points, isMapReady]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden">
      <div ref={mapContainer} className="w-full h-full rounded-xl" />
      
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
