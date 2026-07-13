import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import { Navigation } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ============================
// Fix Leaflet Marker Icons
// ============================

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function PropertyMap({ address, title }) {
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCoordinates = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            address
          )}`
        );

        const data = await response.json();

        if (data.length > 0) {
          setPosition([
            Number(data[0].lat),
            Number(data[0].lon),
          ]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (address) {
      getCoordinates();
    }
  }, [address]);

  if (loading) {
    return (
      <div className="property-map-loading">
        Loading map...
      </div>
    );
  }

  if (!position) {
    return (
      <div className="property-map-error">
        Unable to locate this property.
      </div>
    );
  }

  return (
    <div className="property-map">
      <MapContainer
        center={position}
        zoom={15}
        scrollWheelZoom={true}
        style={{
          width: "100%",
          height: "450px",
          borderRadius: "12px",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>
            <strong>{title}</strong>
            <br />
            {address}
          </Popup>
        </Marker>
      </MapContainer>

      <div className="map-actions">
        <a
          href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(
            address
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="directions-btn"
        >
          <Navigation size={15} strokeWidth={2} />
          <span>Open in OpenStreetMap</span>
        </a>
      </div>
    </div>
  );
}

export default PropertyMap;