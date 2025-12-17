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
    ],
  },
];

export const getAllCities = (): (City & { country: string })[] => {
  return countries.flatMap(country => 
    country.cities.map(city => ({ ...city, country: country.name }))
  );
};
