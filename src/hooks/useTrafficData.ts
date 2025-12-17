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
}

const generateMockTrafficData = (): TrafficData => {
  const basePoints: Omit<TrafficPoint, 'speed' | 'congestion'>[] = [
    { id: '1', lat: 40.7128, lng: -74.006, roadName: 'Broadway' },
    { id: '2', lat: 40.7589, lng: -73.9851, roadName: 'Times Square' },
    { id: '3', lat: 40.7484, lng: -73.9857, roadName: '5th Avenue' },
    { id: '4', lat: 40.7614, lng: -73.9776, roadName: 'Central Park' },
    { id: '5', lat: 40.7061, lng: -74.0087, roadName: 'Wall Street' },
    { id: '6', lat: 40.7282, lng: -73.7949, roadName: 'Queens Blvd' },
    { id: '7', lat: 40.6892, lng: -74.0445, roadName: 'Brooklyn Bridge' },
    { id: '8', lat: 40.7831, lng: -73.9712, roadName: 'Upper West Side' },
  ];

  const points: TrafficPoint[] = basePoints.map((point) => {
    const speed = Math.floor(Math.random() * 60) + 10;
    let congestion: 'low' | 'medium' | 'heavy';
    if (speed > 40) congestion = 'low';
    else if (speed > 20) congestion = 'medium';
    else congestion = 'heavy';

    return {
      ...point,
      speed,
      congestion,
    };
  });

  const averageSpeed = Math.round(
    points.reduce((sum, p) => sum + p.speed, 0) / points.length
  );

  let overallCongestion: 'low' | 'medium' | 'heavy';
  if (averageSpeed > 40) overallCongestion = 'low';
  else if (averageSpeed > 25) overallCongestion = 'medium';
  else overallCongestion = 'heavy';

  return {
    points,
    averageSpeed,
    overallCongestion,
    lastUpdated: new Date(),
  };
};

export const useTrafficData = (refreshInterval = 30000) => {
  const [data, setData] = useState<TrafficData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(() => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      setData(generateMockTrafficData());
      setIsLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchData, refreshInterval]);

  return { data, isLoading, refresh: fetchData };
};
