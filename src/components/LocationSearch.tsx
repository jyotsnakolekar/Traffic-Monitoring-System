import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, MapPin, Globe, Navigation, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { countries, getAllCities, type City } from '@/data/locations';

interface LocationSearchProps {
  onLocationSelect: (lat: number, lng: number, name: string) => void;
  onLiveLocation: () => void;
  isLoadingLocation: boolean;
}

const LocationSearch = ({ onLocationSelect, onLiveLocation, isLoadingLocation }: LocationSearchProps) => {
  const [scope, setScope] = useState<'world' | string>('world');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const availableCities = useMemo(() => {
    if (scope === 'world') {
      return getAllCities();
    }
    const country = countries.find(c => c.code === scope);
    return country ? country.cities.map(city => ({ ...city, country: country.name })) : [];
  }, [scope]);

  const filteredCities = useMemo(() => {
    if (!searchQuery) return availableCities.slice(0, 10);
    return availableCities.filter(city =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.country.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 10);
  }, [availableCities, searchQuery]);

  const handleCitySelect = (city: City & { country: string }) => {
    onLocationSelect(city.lat, city.lng, `${city.name}, ${city.country}`);
    setSearchQuery('');
    setIsDropdownOpen(false);
  };

  return (
    <div className="glass-card p-4 md:p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-primary" />
        Location Search
      </h3>
      
      <div className="flex flex-col md:flex-row gap-4">
        {/* Scope Selector */}
        <div className="w-full md:w-48">
          <label className="text-sm text-muted-foreground mb-1.5 block">Region</label>
          <Select value={scope} onValueChange={(val) => { setScope(val); setSearchQuery(''); }}>
            <SelectTrigger className="w-full bg-background border-border">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border z-50">
              <SelectItem value="world">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>World</span>
                </div>
              </SelectItem>
              {countries.map(country => (
                <SelectItem key={country.code} value={country.code}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* City Search */}
        <div className="flex-1 relative" ref={dropdownRef}>
          <label className="text-sm text-muted-foreground mb-1.5 block">
            {scope === 'world' ? 'Search any city' : `Search cities in ${countries.find(c => c.code === scope)?.name || ''}`}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Type to search cities..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setIsDropdownOpen(true); }}
                onFocus={() => setIsDropdownOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredCities.length > 0) {
                    handleCitySelect(filteredCities[0]);
                  }
                }}
                className="pl-10 bg-background border-border"
              />
              {isDropdownOpen && filteredCities.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
                  {filteredCities.map((city, idx) => (
                    <button
                      key={`${city.name}-${city.country}-${idx}`}
                      onClick={() => handleCitySelect(city)}
                      className="w-full px-4 py-3 text-left hover:bg-accent/50 flex items-center justify-between transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      <div>
                        <span className="font-medium">{city.name}</span>
                        <span className="text-muted-foreground text-sm ml-2">{city.country}</span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-muted-foreground rotate-[-90deg]" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Button
              onClick={() => {
                if (filteredCities.length > 0) {
                  handleCitySelect(filteredCities[0]);
                }
              }}
              disabled={filteredCities.length === 0 || !searchQuery}
              className="shrink-0"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>

        {/* Live Location Button */}
        <div className="md:self-end">
          <label className="text-sm text-muted-foreground mb-1.5 block md:opacity-0">Action</label>
          <Button
            onClick={onLiveLocation}
            disabled={isLoadingLocation}
            variant="outline"
            className="w-full md:w-auto gap-2 border-primary/50 hover:bg-primary/10 hover:text-primary"
          >
            <Navigation className={`w-4 h-4 ${isLoadingLocation ? 'animate-pulse' : ''}`} />
            {isLoadingLocation ? 'Getting location...' : 'Use My Location'}
          </Button>
        </div>
      </div>

      {/* Quick Select Popular Cities */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground mb-2">Quick select:</p>
        <div className="flex flex-wrap gap-2">
          {[
            { name: 'New York', lat: 40.7128, lng: -74.006, country: 'USA' },
            { name: 'London', lat: 51.5074, lng: -0.1278, country: 'UK' },
            { name: 'Tokyo', lat: 35.6762, lng: 139.6503, country: 'Japan' },
            { name: 'Mumbai', lat: 19.076, lng: 72.8777, country: 'India' },
            { name: 'Paris', lat: 48.8566, lng: 2.3522, country: 'France' },
          ].map(city => (
            <Button
              key={city.name}
              variant="ghost"
              size="sm"
              onClick={() => onLocationSelect(city.lat, city.lng, `${city.name}, ${city.country}`)}
              className="text-xs hover:bg-primary/10 hover:text-primary"
            >
              {city.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationSearch;
