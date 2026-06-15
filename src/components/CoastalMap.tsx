import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { COASTAL_CITIES } from "../data";
import { Anchor, MapPin, Eye, Compass } from "lucide-react";
import "leaflet/dist/leaflet.css";

interface CoastalMapProps {
  selectedCity: string;
  onSelectCity: (city: string) => void;
  propertyCounts: Record<string, number>;
}

// مكون فرعي للتحكم بموقع الكاميرا تلقائياً عند اختيار مدينة
function ChangeMapView({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

export default function CoastalMap({
  selectedCity,
  onSelectCity,
  propertyCounts,
}: CoastalMapProps) {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  // إيجاد المدينة النشطة حالياً لتوجيه الخريطة إليها (الافتراضي: كاليفورنيا)
  const activeCityObj = COASTAL_CITIES.find((c) => c.name === selectedCity);
  const defaultCenter: [number, number] = activeCityObj
    ? [activeCityObj.latitude, activeCityObj.longitude]
    : [36.7783, -119.4179]; // سنتر ولاية كاليفورنيا

  // دالة لتوليد أيقونة مخصصة لكل مدينة تحتوي على عدد العقارات داخلها
  const createCustomIcon = (cityName: string, count: number) => {
    const isSelected = selectedCity === cityName;

    return L.divIcon({
      className: "custom-leaflet-icon",
      html: `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-8 h-8 rounded-full ${isSelected ? "bg-sky-400/40 animate-ping" : "bg-sky-500/20 group-hover:bg-sky-400/30"} transition-all"></div>
          <div class="relative flex items-center gap-1 px-2 py-1 rounded-full border shadow-lg text-[10px] font-bold font-mono transition-all
            ${isSelected ? "bg-sky-400 text-slate-900 border-white" : "bg-slate-950 text-slate-200 border-slate-700"}">
            <span class="w-1.5 h-1.5 rounded-full ${isSelected ? "bg-slate-900" : "bg-sky-400"}"></span>
            ${count}
          </div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
  };

  return (
    <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-hidden shadow-2xl h-full flex flex-col justify-between">
      {/* الـ Header الخاص بالخريطة */}
      <div className="relative z-20 flex items-center justify-between pointer-events-none mb-3">
        <div>
          <h3 className="font-sans font-medium tracking-tight text-white flex items-center gap-1.5 text-base">
            <Anchor className="w-4.5 h-4.5 text-sky-400" />
            Coastal Navigator
          </h3>
          <p className="text-slate-400 text-xs font-sans mt-0.5">
            Real-time Satellite Data
          </p>
        </div>
        <div className="bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          <span className="font-mono text-[10px] text-sky-400 tracking-wider font-semibold">
            LIVE MAP
          </span>
        </div>
      </div>

      {/* حاوية الخريطة الحقيقية */}
      <div className="relative flex-1 min-h-[360px] rounded-xl overflow-hidden border border-slate-800 z-10">
        <MapContainer
          center={defaultCenter}
          zoom={6}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%" }} // كود ذهبي يجبر Leaflet على ملء الحاوية بالكامل
          zoomControl={false}
        >
          {/* تحويل الخريطة للـ Dark Mode باستخدام ثيم مرئي من CartoDB */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png"
          />

          {/* تحديث فيو الخريطة عند تغيير المدينة الفلتر */}
          {activeCityObj && (
            <ChangeMapView
              center={[activeCityObj.latitude, activeCityObj.longitude]}
            />
          )}

          {/* إسقاط المدن الحقيقية وعقاراتها على الخريطة */}
          {COASTAL_CITIES.map((city) => {
            const count = propertyCounts[city.name] || 0;
            return (
              <Marker
                key={city.name}
                position={[city.latitude, city.longitude]}
                icon={createCustomIcon(city.name, count)}
                eventHandlers={{
                  click: () =>
                    onSelectCity(selectedCity === city.name ? "" : city.name),
                  mouseover: () => setHoveredCity(city.name),
                  mouseout: () => setHoveredCity(null),
                }}
              />
            );
          })}
        </MapContainer>

        {/* لوحة البيانات العائمة (Legend Sidebar) مدمجة في الأسفل */}
        <div className="absolute bottom-3 right-3 left-3 bg-slate-950/80 backdrop-blur-md rounded-xl p-3 border border-slate-800/80 z-[1000] pointer-events-auto">
          {hoveredCity || selectedCity ? (
            <div>
              {(() => {
                const cityObj = COASTAL_CITIES.find(
                  (c) => c.name === (hoveredCity || selectedCity),
                );
                if (!cityObj) return null;
                const count = propertyCounts[cityObj.name] || 0;
                return (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-xs font-semibold font-sans flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        {cityObj.name}
                      </span>
                      <span className="text-[10px] bg-sky-500/10 text-sky-400 px-1.5 py-0.5 rounded font-mono font-medium">
                        {count} {count === 1 ? "listing" : "listings"}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[10px] leading-relaxed line-clamp-2">
                      {cityObj.desc}
                    </p>
                    <div className="text-[9px] text-slate-500 mt-1 font-mono">
                      LAT: {cityObj.latitude}°N | LNG:{" "}
                      {Math.abs(cityObj.longitude)}°W
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-1">
              <Eye className="w-4 h-4 text-slate-500 mb-1" />
              <p className="text-slate-400 text-[10px] font-sans">
                Interact with live pins to filters shoreline rentals.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* زر إلغاء الفلتر السفلي */}
      {selectedCity && (
        <button
          onClick={() => onSelectCity("")}
          className="relative z-20 text-center w-full mt-3 bg-slate-800 hover:bg-slate-750 text-white font-sans text-xs py-1.5 px-3 rounded-lg border border-slate-700/65 transition-all cursor-pointer font-medium"
        >
          Clear Map Filter
        </button>
      )}
    </div>
  );
}
