import { useState, useEffect, useCallback } from 'react';

export interface TrafficPoint {
  id: string;
  lat: number;
  lng: number;
  speed: number;
  congestion: 'low' | 'medium' | 'heavy';
  roadName: string;
}

export interface TrafficData {
  points: TrafficPoint[];
  averageSpeed: number;
  overallCongestion: 'low' | 'medium' | 'heavy';
  lastUpdated: Date;
  locationName: string;
}

const roadNames: Record<string, string[]> = {
  default: ['Main Street', 'Highway 1', 'Central Avenue', 'Park Road', 'Market Street', 'Bridge Road', 'Station Way', 'Commerce Blvd'],
  'New York': ['Broadway', 'Times Square', '5th Avenue', 'Central Park', 'Wall Street', 'Queens Blvd', 'Brooklyn Bridge', 'Upper West Side'],
  'London': ['Oxford Street', 'Piccadilly', 'Kings Road', 'The Mall', 'Abbey Road', 'Baker Street', 'Fleet Street', 'Tower Bridge'],
  'Tokyo': ['Shibuya Crossing', 'Ginza Street', 'Omotesando', 'Akihabara', 'Shinjuku Ave', 'Harajuku', 'Roppongi', 'Ueno Park'],
  'Mumbai': ['Marine Drive', 'Linking Road', 'SV Road', 'Western Express', 'Eastern Express', 'Colaba Causeway', 'Juhu Beach Road', 'Bandra'],
  'Paris': ['Champs-Élysées', 'Rue de Rivoli', 'Boulevard Saint-Germain', 'Avenue Montaigne', 'Rue du Faubourg', 'Place Vendôme', 'Pont Neuf', 'Tuileries'],
};

const generateMockTrafficData = (centerLat: number, centerLng: number, locationName: string): TrafficData => {
  const cityKey = Object.keys(roadNames).find(key => locationName.includes(key)) || 'default';
  const roads = roadNames[cityKey];
  
  const points: TrafficPoint[] = roads.map((roadName, index) => {
    const latOffset = (Math.random() - 0.5) * 0.08;
    const lngOffset = (Math.random() - 0.5) * 0.08;
    const speed = Math.floor(Math.random() * 60) + 10;
    
    let congestion: 'low' | 'medium' | 'heavy';
    if (speed > 40) congestion = 'low';
    else if (speed > 20) congestion = 'medium';
    else congestion = 'heavy';

    return {
      id: `${index + 1}`,
      lat: centerLat + latOffset,
      lng: centerLng + lngOffset,
      speed,
      congestion,
      roadName,
    };
  });

  const averageSpeed = Math.round(points.reduce((sum, p) => sum + p.speed, 0) / points.length);

  let overallCongestion: 'low' | 'medium' | 'heavy';
  if (averageSpeed > 40) overallCongestion = 'low';
  else if (averageSpeed > 25) overallCongestion = 'medium';
  else overallCongestion = 'heavy';

  return {
    points,
    averageSpeed,
    overallCongestion,
    lastUpdated: new Date(),
    locationName,
  };
};

interface LocationParams {
  lat: number;
  lng: number;
  name: string;
}

export const useTrafficData = (refreshInterval = 30000, location?: LocationParams) => {
  const [data, setData] = useState<TrafficData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<LocationParams>(
    location || { lat: 40.7128, lng: -74.006, name: 'New York, USA' }
  );

  const fetchData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setData(generateMockTrafficData(currentLocation.lat, currentLocation.lng, currentLocation.name));
      setIsLoading(false);
    }, 500);
  }, [currentLocation]);

  const updateLocation = useCallback((lat: number, lng: number, name: string) => {
    setCurrentLocation({ lat, lng, name });
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchData, refreshInterval]);

  return { data, isLoading, refresh: fetchData, updateLocation, currentLocation };
};
