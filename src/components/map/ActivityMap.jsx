import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const categoryIcons = {
  adventure: '🧗',
  nature: '🌿',
  food_wine: '🍷',
  beach: '🏖️',
  family: '👨‍👩‍👧‍👦',
  culture: '🎭',
  wellness: '🧘',
  market: '🛍️',
};

const priceLabels = {
  free: 'Free',
  budget: '$',
  moderate: '$$',
  premium: '$$$',
};

function createCustomIcon(category) {
  const emoji = categoryIcons[category] || '⭐';
  return L.divIcon({
    html: `<div style="
      background: white;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      border: 2px solid hsl(192, 70%, 38%);
    ">${emoji}</div>`,
    className: 'custom-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

function FlyToActivity({ selectedActivity }) {
  const map = useMap();
  useEffect(() => {
    if (selectedActivity) {
      map.flyTo([selectedActivity.latitude, selectedActivity.longitude], 14, { duration: 1 });
    }
  }, [selectedActivity, map]);
  return null;
}

function InvalidateSize() {
  const map = useMap();
  useEffect(() => {
    // Give the container one frame to reach its final dimensions, then fix the tile grid
    const id = setTimeout(() => map.invalidateSize(), 0);

    // Also watch for container resizes (e.g. sidebar open/close)
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());

    return () => {
      clearTimeout(id);
      observer.disconnect();
    };
  }, [map]);
  return null;
}

export default function ActivityMap({ activities, selectedActivity }) {
  const center = [-38.35, 145.0];
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative isolate w-full h-full rounded-xl overflow-hidden shadow-lg border border-border">
      <MapContainer
        center={center}
        zoom={11}
        className="w-full h-full"
        style={{ height: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <InvalidateSize />
        <FlyToActivity selectedActivity={selectedActivity} />
        {activities.map((activity) => (
          <Marker
            key={activity.id}
            position={[activity.latitude, activity.longitude]}
            icon={createCustomIcon(activity.category)}
          >
            <Popup>
              <div className="p-1 min-w-[180px]">
                <h3 className="font-semibold text-sm mb-1">{activity.name}</h3>
                <p className="text-xs text-gray-600 mb-2">{activity.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {activity.location_name && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {activity.location_name}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                  {activity.duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {activity.duration}
                    </span>
                  )}
                  {activity.price_range && (
                    <span>{priceLabels[activity.price_range]}</span>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}