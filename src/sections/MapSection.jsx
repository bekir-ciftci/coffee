import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const MapSection = () => {
  const position = [48.1351, 11.5820];
  return (
    <section className="py-16 bg-light" id="map">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
          {/* Text links auf großem Bildschirm */}
          <div className="lg:w-1/2" data-aos="fade-right">
            <h2 className="text-5xl font-bold font-cursive text-brandDark mb-4">
              Find Us
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed montserrat text-2xl">
              Visit our cozy café in the heart of the city.
            </p>
            <div className="text-gray-700 text-lg space-y-2">
              <p><strong>Adresse:</strong> Marienplatz 1, 80331 München</p>
              <p><strong>Telefon:</strong> +49 89 1234567</p>
              <p><strong>Opening times:</strong> Mo-Fr 8:00 - 18:00</p>
              <p><strong>Email:</strong> kontakt@coffeeshop.de</p>
            </div>
          </div>

          {/* Map rechts auf großem Bildschirm */}
          <div
            className="lg:w-1/2 rounded-xl overflow-hidden shadow-lg h-[400px] w-full"
            data-aos="zoom-in"
          >
            <MapContainer
              center={position}
              zoom={13}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={position}>
                <Popup>
                  Our Coffee Shop<br />📍 Munich Center
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
