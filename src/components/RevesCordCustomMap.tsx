import React, { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ArrowUpRight, Clock, MapPin, X } from 'lucide-react';
import { BUSINESS } from '../data/revescord';

maplibregl.setWorkerUrl(workerUrl);

// Libertad 194, Centro, Córdoba Capital ([lng, lat] for MapLibre)
const STORE_COORDS: [number, number] = [BUSINESS.coords.lng, BUSINESS.coords.lat];
const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';

function safePaint(
  map: maplibregl.Map,
  layerId: string,
  prop: Parameters<maplibregl.Map['setPaintProperty']>[1],
  value: Parameters<maplibregl.Map['setPaintProperty']>[2]
) {
  if (!map.getLayer(layerId)) return;
  try {
    map.setPaintProperty(layerId, prop, value);
  } catch {
    // Ignore incompatible paint properties on style updates
  }
}

function applyRevesCordBrandStyle(map: maplibregl.Map) {
  // Base land & blocks (deep obsidian-walnut)
  safePaint(map, 'background', 'background-color', '#140F0C');
  safePaint(map, 'landuse_residential', 'fill-color', '#1B1410');
  safePaint(map, 'landuse_residential', 'fill-opacity', 0.85);
  safePaint(map, 'aeroway-area', 'fill-color', '#1A130F');

  // Parks & greenery (muted pine-olive harmonizing with walnut & brass)
  safePaint(map, 'park', 'fill-color', '#242E21');
  safePaint(map, 'park', 'fill-opacity', 0.92);
  safePaint(map, 'landcover_wood', 'fill-color', '#1C261A');
  safePaint(map, 'landcover_wood', 'fill-opacity', 0.85);

  // Water (deep slate teal)
  safePaint(map, 'water', 'fill-color', '#18262C');
  safePaint(map, 'waterway', 'line-color', '#20333B');

  // Buildings (smoked oak blocks with subtle warm edge)
  safePaint(map, 'building', 'fill-color', '#251C16');
  safePaint(map, 'building', 'fill-outline-color', '#36281F');
  safePaint(map, 'building', 'fill-opacity', 0.95);

  // Minor streets & paths (warm dark timber line)
  safePaint(map, 'highway_minor', 'line-color', '#352920');
  safePaint(map, 'highway_path', 'line-color', '#2A2018');

  // Major avenues & motorways (signature RevesCord Crimson)
  safePaint(map, 'highway_major_casing', 'line-color', '#140F0C');
  safePaint(map, 'highway_major_inner', 'line-color', '#C8332B');
  safePaint(map, 'highway_major_subtle', 'line-color', '#9E2A24');
  safePaint(map, 'highway_motorway_casing', 'line-color', '#140F0C');
  safePaint(map, 'highway_motorway_inner', 'line-color', '#E0443B');
  safePaint(map, 'highway_motorway_subtle', 'line-color', '#C8332B');
  safePaint(map, 'highway_motorway_bridge_casing', 'line-color', '#140F0C');
  safePaint(map, 'highway_motorway_bridge_inner', 'line-color', '#E0443B');
  safePaint(map, 'tunnel_motorway_casing', 'line-color', '#1A1410');
  safePaint(map, 'tunnel_motorway_inner', 'line-color', '#8C2722');

  // Subtle railways & administrative boundaries
  safePaint(map, 'railway', 'line-color', '#493B2F');
  safePaint(map, 'railway_dashline', 'line-color', '#1B1410');
  safePaint(map, 'railway_service', 'line-color', '#493B2F');
  safePaint(map, 'boundary_2', 'line-color', '#574637');
  safePaint(map, 'boundary_3', 'line-color', '#413428');

  // Typography matching ivory ink & espresso halo
  const labelLayers = [
    'highway-name-minor',
    'highway-name-path',
    'label_other',
    'label_village',
    'label_town',
    'label_city',
    'label_city_capital',
    'label_state',
  ];
  labelLayers.forEach((id) => {
    safePaint(map, id, 'text-color', '#E5DAC8');
    safePaint(map, id, 'text-halo-color', '#120D0A');
    safePaint(map, id, 'text-halo-width', 1.6);
  });

  // Major avenues highlighted in warm brass
  safePaint(map, 'highway-name-major', 'text-color', '#E2C193');
  safePaint(map, 'highway-name-major', 'text-halo-color', '#120D0A');
  safePaint(map, 'highway-name-major', 'text-halo-width', 1.8);

  ['waterway_line_label', 'water_name_point_label', 'water_name_line_label'].forEach((id) => {
    safePaint(map, id, 'text-color', '#8BA7B2');
    safePaint(map, id, 'text-halo-color', '#120D0A');
  });
}

export const RevesCordCustomMap: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerElRef = useRef<HTMLButtonElement | null>(null);
  const [showCard, setShowCard] = useState(false);
  const [pinDropped, setPinDropped] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  // Trigger bounce-drop when map scrolls into view
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPinDropped(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: OPENFREEMAP_STYLE,
      center: STORE_COORDS,
      zoom: 15.8,
      pitch: 0,
      bearing: 0,
      attributionControl: false,
      cooperativeGestures: false,
    });

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      'top-right'
    );
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      'bottom-right'
    );

    // Custom circular marker — animation applies to inner <span> so MapLibre root transform stays untouched
    const markerBtn = document.createElement('button');
    markerBtn.type = 'button';
    markerBtn.className = 'reves-map-marker';
    markerBtn.setAttribute('aria-label', 'RevesCord — Libertad 194, Córdoba');
    markerBtn.innerHTML = `
      <span class="reves-map-marker-inner">
        <span class="reves-map-marker-pulse" aria-hidden="true"></span>
        <span class="reves-map-marker-circle">
          <span class="reves-map-marker-core">
            <svg width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M11 8L49 15L35.5 32L53 56L15 49L28.5 32L11 8Z" fill="#C8332B" stroke="#E0443B" stroke-width="1.5" />
              <path d="M28.5 32H35.5" stroke="#F6F1E9" stroke-width="1.4" stroke-opacity="0.5" />
            </svg>
          </span>
        </span>
        <span class="reves-map-marker-tip" aria-hidden="true"></span>
      </span>
    `;

    markerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setShowCard((prev) => !prev);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      map.easeTo({ center: STORE_COORDS, duration: reduced ? 0 : 420 });
    });
    markerBtn.addEventListener('mouseenter', () => {
      setShowCard(true);
    });

    markerElRef.current = markerBtn;

    new maplibregl.Marker({ element: markerBtn, anchor: 'bottom' })
      .setLngLat(STORE_COORDS)
      .addTo(map);

    map.on('load', () => {
      applyRevesCordBrandStyle(map);
      setMapReady(true);
    });

    map.on('click', () => {
      setShowCard(false);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markerElRef.current = null;
    };
  }, []);

  useEffect(() => {
    const el = markerElRef.current;
    if (!el) return;
    if (pinDropped && mapReady) {
      el.classList.add('is-dropped');
    }
  }, [pinDropped, mapReady]);

  return (
    <div
      ref={wrapperRef}
      className="reves-map-shell relative w-full h-full min-h-[430px] sm:min-h-[480px] rounded-3xl overflow-hidden border border-[#C99B63]/35 bg-[#140F0C] shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
    >
      {/* Interactive MapLibre Canvas */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 w-full h-full"
        aria-label="Mapa interactivo de RevesCord en Libertad 194, Centro, Córdoba"
      />

      {/* Minimal Top-Left Brand Pill + Small Palette Legend (away from attribution) */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex flex-col items-start gap-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140F0C]/92 backdrop-blur-md border border-[#C99B63]/35 shadow-lg">
          <MapPin className="w-3.5 h-3.5 text-[#C8332B]" />
          <span className="font-semibold text-xs text-[#F6F1E9] whitespace-nowrap">
            Centro · Córdoba
          </span>
        </div>

        <div className="hidden sm:inline-flex items-center gap-3 px-3 py-1 rounded-full bg-[#140F0C]/88 backdrop-blur-md border border-[#F6F1E9]/12 text-[10px] font-medium text-[#E5DAC8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C8332B]" />
            Avenidas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3A4B35]" />
            Parques
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#36281F] border border-[#5B4535]" />
            Edificios
          </span>
        </div>
      </div>

      {/* Editorial Info Card (opens on hover or click of the marker) */}
      {showCard && (
        <div
          className="reves-map-card-in absolute left-3.5 right-3.5 sm:right-auto sm:w-[305px] bottom-11 z-20 rounded-2xl bg-[#15100D]/96 backdrop-blur-xl text-[#F6F1E9] border border-[#C99B63]/45 shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden"
          role="dialog"
          aria-label="Ubicación y horarios de RevesCord"
        >
          <div className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#0E0B09] border-2 border-[#C99B63] flex items-center justify-center shrink-0">
                  <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path
                      d="M11 8L49 15L35.5 32L53 56L15 49L28.5 32L11 8Z"
                      fill="#C8332B"
                      stroke="#E0443B"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="font-serif font-semibold text-base leading-tight text-[#F6F1E9] truncate">
                    {BUSINESS.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#E2C193] font-medium">
                    Libertad 194 · Córdoba
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCard(false)}
                className="p-1 rounded-lg text-[#F6F1E9]/60 hover:text-[#F6F1E9] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Cerrar tarjeta del mapa"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-[#F6F1E9]/80 space-y-1.5">
              <p className="font-semibold text-[#F6F1E9]">
                {BUSINESS.address} · {BUSINESS.postalCode}
              </p>
              <p className="text-[11px] text-[#F6F1E9]/60">A pasos de Mercado Norte</p>
              <div className="flex items-start gap-1.5 text-[11px] text-[#E2C193] pt-0.5">
                <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>Lun–Vie 9:00–13:30 / 14:00–17:30 · Sáb 9:00–11:00</span>
              </div>
            </div>

            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#C8332B] hover:bg-[#E0443B] text-[#F6F1E9] text-xs font-semibold transition-colors"
            >
              <span>Cómo llegar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
