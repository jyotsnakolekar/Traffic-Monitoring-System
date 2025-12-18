export interface City {
  name: string;
  lat: number;
  lng: number;
}

export interface Country {
  name: string;
  code: string;
  cities: City[];
}

export const countries: Country[] = [
  {
    name: 'United States',
    code: 'US',
    cities: [
      { name: 'New York', lat: 40.7128, lng: -74.006 },
      { name: 'Los Angeles', lat: 34.0522, lng: -118.2437 },
      { name: 'Chicago', lat: 41.8781, lng: -87.6298 },
      { name: 'Houston', lat: 29.7604, lng: -95.3698 },
      { name: 'San Francisco', lat: 37.7749, lng: -122.4194 },
      { name: 'Phoenix', lat: 33.4484, lng: -112.074 },
      { name: 'Philadelphia', lat: 39.9526, lng: -75.1652 },
      { name: 'San Antonio', lat: 29.4241, lng: -98.4936 },
      { name: 'San Diego', lat: 32.7157, lng: -117.1611 },
      { name: 'Dallas', lat: 32.7767, lng: -96.797 },
      { name: 'Seattle', lat: 47.6062, lng: -122.3321 },
      { name: 'Miami', lat: 25.7617, lng: -80.1918 },
      { name: 'Boston', lat: 42.3601, lng: -71.0589 },
      { name: 'Denver', lat: 39.7392, lng: -104.9903 },
      { name: 'Atlanta', lat: 33.749, lng: -84.388 },
    ],
  },
  {
    name: 'United Kingdom',
    code: 'UK',
    cities: [
      { name: 'London', lat: 51.5074, lng: -0.1278 },
      { name: 'Manchester', lat: 53.4808, lng: -2.2426 },
      { name: 'Birmingham', lat: 52.4862, lng: -1.8904 },
      { name: 'Edinburgh', lat: 55.9533, lng: -3.1883 },
      { name: 'Glasgow', lat: 55.8642, lng: -4.2518 },
      { name: 'Liverpool', lat: 53.4084, lng: -2.9916 },
      { name: 'Bristol', lat: 51.4545, lng: -2.5879 },
      { name: 'Leeds', lat: 53.8008, lng: -1.5491 },
    ],
  },
  {
    name: 'India',
    code: 'IN',
    cities: [
      { name: 'Mumbai', lat: 19.076, lng: 72.8777 },
      { name: 'Delhi', lat: 28.6139, lng: 77.209 },
      { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
      { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
      { name: 'Hyderabad', lat: 17.385, lng: 78.4867 },
      { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
      { name: 'Pune', lat: 18.5204, lng: 73.8567 },
      { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
      { name: 'Jaipur', lat: 26.9124, lng: 75.7873 },
      { name: 'Lucknow', lat: 26.8467, lng: 80.9462 },
      { name: 'Surat', lat: 21.1702, lng: 72.8311 },
      { name: 'Nagpur', lat: 21.1458, lng: 79.0882 },
      { name: 'Indore', lat: 22.7196, lng: 75.8577 },
      { name: 'Bhopal', lat: 23.2599, lng: 77.4126 },
      { name: 'Chandigarh', lat: 30.7333, lng: 76.7794 },
    ],
  },
  {
    name: 'Germany',
    code: 'DE',
    cities: [
      { name: 'Berlin', lat: 52.52, lng: 13.405 },
      { name: 'Munich', lat: 48.1351, lng: 11.582 },
      { name: 'Frankfurt', lat: 50.1109, lng: 8.6821 },
      { name: 'Hamburg', lat: 53.5511, lng: 9.9937 },
      { name: 'Cologne', lat: 50.9375, lng: 6.9603 },
      { name: 'Stuttgart', lat: 48.7758, lng: 9.1829 },
    ],
  },
  {
    name: 'Japan',
    code: 'JP',
    cities: [
      { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
      { name: 'Osaka', lat: 34.6937, lng: 135.5023 },
      { name: 'Kyoto', lat: 35.0116, lng: 135.7681 },
      { name: 'Yokohama', lat: 35.4437, lng: 139.638 },
      { name: 'Nagoya', lat: 35.1815, lng: 136.9066 },
      { name: 'Sapporo', lat: 43.0618, lng: 141.3545 },
    ],
  },
  {
    name: 'Australia',
    code: 'AU',
    cities: [
      { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
      { name: 'Melbourne', lat: -37.8136, lng: 144.9631 },
      { name: 'Brisbane', lat: -27.4698, lng: 153.0251 },
      { name: 'Perth', lat: -31.9505, lng: 115.8605 },
      { name: 'Adelaide', lat: -34.9285, lng: 138.6007 },
      { name: 'Gold Coast', lat: -28.0167, lng: 153.4 },
    ],
  },
  {
    name: 'Canada',
    code: 'CA',
    cities: [
      { name: 'Toronto', lat: 43.6532, lng: -79.3832 },
      { name: 'Vancouver', lat: 49.2827, lng: -123.1207 },
      { name: 'Montreal', lat: 45.5017, lng: -73.5673 },
      { name: 'Calgary', lat: 51.0447, lng: -114.0719 },
      { name: 'Ottawa', lat: 45.4215, lng: -75.6972 },
      { name: 'Edmonton', lat: 53.5461, lng: -113.4938 },
    ],
  },
  {
    name: 'France',
    code: 'FR',
    cities: [
      { name: 'Paris', lat: 48.8566, lng: 2.3522 },
      { name: 'Lyon', lat: 45.764, lng: 4.8357 },
      { name: 'Marseille', lat: 43.2965, lng: 5.3698 },
      { name: 'Nice', lat: 43.7102, lng: 7.262 },
      { name: 'Toulouse', lat: 43.6047, lng: 1.4442 },
      { name: 'Bordeaux', lat: 44.8378, lng: -0.5792 },
    ],
  },
  {
    name: 'China',
    code: 'CN',
    cities: [
      { name: 'Beijing', lat: 39.9042, lng: 116.4074 },
      { name: 'Shanghai', lat: 31.2304, lng: 121.4737 },
      { name: 'Guangzhou', lat: 23.1291, lng: 113.2644 },
      { name: 'Shenzhen', lat: 22.5431, lng: 114.0579 },
      { name: 'Chengdu', lat: 30.5728, lng: 104.0668 },
      { name: 'Hong Kong', lat: 22.3193, lng: 114.1694 },
    ],
  },
  {
    name: 'Brazil',
    code: 'BR',
    cities: [
      { name: 'São Paulo', lat: -23.5505, lng: -46.6333 },
      { name: 'Rio de Janeiro', lat: -22.9068, lng: -43.1729 },
      { name: 'Brasília', lat: -15.7975, lng: -47.8919 },
      { name: 'Salvador', lat: -12.9714, lng: -38.5014 },
    ],
  },
  {
    name: 'UAE',
    code: 'AE',
    cities: [
      { name: 'Dubai', lat: 25.2048, lng: 55.2708 },
      { name: 'Abu Dhabi', lat: 24.4539, lng: 54.3773 },
      { name: 'Sharjah', lat: 25.3463, lng: 55.4209 },
    ],
  },
  {
    name: 'Singapore',
    code: 'SG',
    cities: [
      { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
    ],
  },
];

export const getAllCities = (): (City & { country: string })[] => {
  return countries.flatMap(country => 
    country.cities.map(city => ({ ...city, country: country.name }))
  );
};
