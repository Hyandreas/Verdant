import { useState, useEffect, useRef, useCallback } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface LocationPickerProps {
  latitude: number | null;
  longitude: number | null;
  locationName: string;
  onLocationChange: (lat: number, lng: number, name: string) => void;
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function MapController({ center }: { center: [number, number] | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.flyTo(center, 10, { duration: 1 });
    }
  }, [center, map]);
  
  return null;
}

export function LocationPicker({ latitude, longitude, locationName, onLocationChange }: LocationPickerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);
  
  const defaultCenter: [number, number] = [39.8283, -98.5795];
  const defaultZoom = 4;

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setSearchError("");
    
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1`,
        {
          headers: {
            "User-Agent": "TreeSim Educational App"
          }
        }
      );
      
      const results = await response.json();
      
      if (results.length > 0) {
        const { lat, lon, display_name } = results[0];
        const parsedLat = parseFloat(lat);
        const parsedLon = parseFloat(lon);
        onLocationChange(parsedLat, parsedLon, display_name);
        setMapCenter([parsedLat, parsedLon]);
      } else {
        setSearchError("Location not found. Try a different search term.");
      }
    } catch (error) {
      setSearchError("Failed to search. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleMapClick = useCallback(async (lat: number, lng: number) => {
    onLocationChange(lat, lng, "");
    
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
        {
          headers: {
            "User-Agent": "TreeSim Educational App"
          }
        }
      );
      const result = await response.json();
      if (result.display_name) {
        onLocationChange(lat, lng, result.display_name);
      }
    } catch {
      // Keep coordinates even if reverse geocode fails
    }
  }, [onLocationChange]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder="Search for a city, address, or place..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pr-10"
            data-testid="input-location-search"
          />
          <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
        <Button
          onClick={handleSearch}
          disabled={isSearching || !searchQuery.trim()}
          data-testid="button-search-location"
        >
          {isSearching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </Button>
      </div>

      {searchError && (
        <p className="text-sm text-destructive">{searchError}</p>
      )}

      <Card className="overflow-hidden">
        <div className="h-64 w-full relative">
          <MapContainer
            center={defaultCenter}
            zoom={defaultZoom}
            style={{ height: "100%", width: "100%" }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapClickHandler onMapClick={handleMapClick} />
            <MapController center={mapCenter} />
            {latitude !== null && longitude !== null && (
              <Marker position={[latitude, longitude]} icon={markerIcon} />
            )}
          </MapContainer>
        </div>
      </Card>

      {latitude !== null && longitude !== null && (
        <div className="rounded-md bg-muted p-3">
          <p className="text-sm font-medium text-foreground">Selected Location</p>
          <p className="text-sm text-muted-foreground mt-1">
            {locationName || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Lat: {latitude.toFixed(4)}, Lon: {longitude.toFixed(4)}
          </p>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Click on the map or search for a location to select where your tree will be planted.
      </p>
    </div>
  );
}
