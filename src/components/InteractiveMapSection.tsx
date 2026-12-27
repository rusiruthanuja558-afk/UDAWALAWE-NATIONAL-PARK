import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Layers, MapPin, Minus, Plus, RotateCcw } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { MAP_LANDMARKS } from '../data/wildlifeData';

interface InteractiveMapSectionProps {
  t: TranslationContent['map'];
}

type MapLayerKey = 'dark' | 'terrain' | 'satellite';

const TILE_URLS: Record<MapLayerKey, { url: string; attribution: string }> = {
  dark: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
  },
  terrain: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
};

export const InteractiveMapSection: React.FC<InteractiveMapSectionProps> = ({ t }) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const [activeLayer, setActiveLayer] = useState<MapLayerKey>('dark');
  const [selectedId, setSelectedId] = useState<string>(MAP_LANDMARKS[0].id);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapInstanceRef.current) return;

    const map = L.map(el, {
      center: [6.451, 80.875],
      zoom: 12,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    const initialLayer = L.tileLayer(TILE_URLS.dark.url, {
      attribution: TILE_URLS.dark.attribution,
      maxZoom: 17,
    });
    initialLayer.addTo(map);
    tileLayerRef.current = initialLayer;

    // Add park boundary ring approximation (non-restrictive orientation indicator)
    L.circle([6.4639, 80.892], {
      radius: 6200,
      color: '#D9B56B',
      weight: 1.5,
      opacity: 0.5,
      fillColor: '#164B35',
      fillOpacity: 0.14,
      dashArray: '6 6',
    }).addTo(map);

    // Add interactive custom markers
    MAP_LANDMARKS.forEach((landmark) => {
      const icon = L.divIcon({
        className: 'udawalawe-marker-wrapper',
        html: `<div style="width:30px;height:30px;border-radius:9999px;background:#07100C;border:2px solid #D9B56B;color:#F5F5EF;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.6);">${landmark.badgeCode}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([landmark.lat, landmark.lng], { icon }).addTo(map);
      marker.on('click', () => {
        setSelectedId(landmark.id);
        map.flyTo([landmark.lat, landmark.lng], 13, { duration: 0.8 });
      });
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
    };
  }, []);

  const switchLayer = (layerKey: MapLayerKey) => {
    setActiveLayer(layerKey);
    const map = mapInstanceRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const nextLayer = L.tileLayer(TILE_URLS[layerKey].url, {
      attribution: TILE_URLS[layerKey].attribution,
      maxZoom: 17,
    });
    nextLayer.addTo(map);
    tileLayerRef.current = nextLayer;
  };

  const handleSelectLandmark = (id: string) => {
    setSelectedId(id);
    const coords = MAP_LANDMARKS.find((l) => l.id === id);
    if (coords && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([coords.lat, coords.lng], 13, { duration: 0.8 });
    }
  };

  const activeLandmarkText =
    t.landmarks.find((l) => l.id === selectedId) ?? t.landmarks[0];
  const activeCoords =
    MAP_LANDMARKS.find((l) => l.id === selectedId) ?? MAP_LANDMARKS[0];

  return (
    <section
      id="explore"
      aria-labelledby="map-heading"
      className="py-20 lg:py-28 bg-[#071B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
              {t.eyebrow}
            </p>
            <h2
              id="map-heading"
              className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5F5EF]/75 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Layer Switcher */}
          <div
            role="group"
            aria-label="Map layer switcher"
            className="flex items-center gap-1.5 p-1 rounded-xl bg-[#07100C] border border-white/10 self-start"
          >
            <Layers className="w-4 h-4 text-[#D9B56B] ml-2 mr-1 shrink-0" aria-hidden="true" />
            {(['dark', 'terrain', 'satellite'] as MapLayerKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => switchLayer(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeLayer === key
                    ? 'bg-[#D9B56B] text-[#07100C]'
                    : 'text-[#F5F5EF]/75 hover:text-[#F5F5EF]'
                }`}
              >
                {t.layers[key]}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-8 text-xs sm:text-sm text-[#82966A]">{t.disclaimer}</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-8 relative min-h-[460px] sm:min-h-[540px] rounded-2xl overflow-hidden border border-white/15 bg-[#07100C]">
            {/* Offline cartographic grid pattern underneath tiles */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(217,181,107,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,181,107,0.18) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            <div
              ref={mapContainerRef}
              data-testid="udawalawe-leaflet-map"
              className={`relative z-10 w-full h-full min-h-[460px] sm:min-h-[540px] ${
                activeLayer === 'dark' ? 'udawalawe-night-tiles' : ''
              }`}
            />

            {/* Custom Zoom & Reset Controls */}
            <div className="absolute top-4 right-4 z-[400] flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => mapInstanceRef.current?.zoomIn()}
                aria-label={t.zoomIn}
                className="w-10 h-10 rounded-xl glass-surface flex items-center justify-center text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapInstanceRef.current?.zoomOut()}
                aria-label={t.zoomOut}
                className="w-10 h-10 rounded-xl glass-surface flex items-center justify-center text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => mapInstanceRef.current?.flyTo([6.451, 80.875], 12)}
                aria-label={t.resetView}
                className="w-10 h-10 rounded-xl glass-surface flex items-center justify-center text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Active Glass Info Card */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-[400] glass-surface rounded-2xl p-4 sm:p-5 shadow-2xl">
              <div className="flex items-center justify-between gap-3 text-xs text-[#D9B56B] mb-1">
                <span>{activeLandmarkText.category}</span>
                <span className="font-mono tabular-nums text-[#82966A]">
                  {activeCoords.lat.toFixed(4)}° N, {activeCoords.lng.toFixed(4)}° E
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#F5F5EF]">
                {activeLandmarkText.name}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#F5F5EF]/80 leading-relaxed">
                {activeLandmarkText.description}
              </p>
              <p className="mt-2 text-xs text-[#D9B56B]/90">{activeLandmarkText.note}</p>
            </div>
          </div>

          {/* Landmark Directory */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {t.landmarks.map((landmark) => {
              const meta = MAP_LANDMARKS.find((m) => m.id === landmark.id);
              const isSelected = selectedId === landmark.id;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  onClick={() => handleSelectLandmark(landmark.id)}
                  className={`text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#164B35]/65 border-[#D9B56B] shadow-lg'
                      : 'glass-card-light hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono tabular-nums text-[#D9B56B]">
                      {meta?.badgeCode} · {landmark.category}
                    </span>
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#D9B56B]' : 'text-[#82966A]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 font-editorial text-xl font-semibold text-[#F5F5EF]">
                    {landmark.name}
                  </p>
                  <p className="mt-1 text-xs text-[#F5F5EF]/70 line-clamp-2">
                    {landmark.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
