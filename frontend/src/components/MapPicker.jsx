
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const customIcon = new L.Icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function MapClick({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect(event.latlng);
    }
  });

  return null;
}

function MapPicker({ onLocationSelect }) {
  const [position, setPosition] = useState(null);
  const [message, setMessage] = useState(
    "Click on the map to select the pickup location."
  );

  async function selectLocation(coords) {
    setPosition(coords);
    setMessage("Finding city and area...");

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.lat}&lon=${coords.lng}&addressdetails=1`
      );

      if (!response.ok) {
        throw new Error("Location lookup failed");
      }

      const data = await response.json();
      const address = data.address || {};

      const city =
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        address.county ||
        "";

      const area =
        address.suburb ||
        address.neighbourhood ||
        address.residential ||
        address.quarter ||
        address.city_district ||
        "";

      onLocationSelect({
        city,
        area,
        pickupLocation: data.display_name || "",
        pickupCoordinates: {
          latitude: coords.lat,
          longitude: coords.lng
        }
      });

      setMessage(
        city
          ? "Location selected successfully."
          : "Coordinates selected. Please enter the city and area manually."
      );
    } catch (error) {
      console.error("Map location error:", error);

      onLocationSelect({
        city: "",
        area: "",
        pickupLocation: "",
        pickupCoordinates: {
          latitude: coords.lat,
          longitude: coords.lng
        }
      });

      setMessage(
        "Coordinates selected. Please enter city, area and address manually."
      );
    }
  }

  return (
    <div>
      <p className="map-picker-status">{message}</p>

      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "10px"
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClick onSelect={selectLocation} />

        {position && (
          <Marker position={position} icon={customIcon} />
        )}
      </MapContainer>

      {position && (
        <p className="map-picker-coords">
          Latitude: {position.lat.toFixed(6)} | Longitude: {position.lng.toFixed(6)}
        </p>
      )}
    </div>
  );
}

export default MapPicker;
