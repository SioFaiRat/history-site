import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
  ZoomControl,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';
import { cities } from '../data/cities';

const starIcon = L.divIcon({
  className: 'star-marker',
  html: '★',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

// Компонент, который вызывает invalidateSize после монтирования карты
function MapResizer() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);
  return null;
}

export default function HeroMap() {
  const [mapInstance, setMapInstance] = useState(null);

  return (
    <div className="map-container">
      <MapContainer
        center={[54, 35]}
        zoom={4}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        attributionControl={false}
        whenCreated={setMapInstance}
      >
        <MapResizer />

        <LayersControl position="bottomleft">
          <LayersControl.BaseLayer checked name="Современная карта">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>

          <LayersControl.BaseLayer name="Исторические границы (1941–1945)">
            <TileLayer
              attribution="Исторический слой — в разработке"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              opacity={0.6}
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        <ZoomControl position="bottomright" />

        {cities.map((city) => (
          <Marker
            key={city.id}
            position={city.coordinates}
            icon={starIcon}
          >
            <Popup>
              <div className="map-popup">
                <strong>{city.name}</strong>
                {city.modernName && city.modernName !== city.name && (
                  <em> — {city.modernName}</em>
                )}
                <p>{city.shortDescription}</p>
                <Link to={`/cities/${city.id}`} className="popup-link">
                  Открыть раздел →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}

        <div className="leaflet-bottom leaflet-right">
          <div className="leaflet-control-attribution leaflet-control">
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
            >
              © OpenStreetMap
            </a>
          </div>
        </div>
      </MapContainer>
    </div>
  );
}
