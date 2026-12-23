import React, { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { BUSINESS } from '../data/revescord';
import { useTheme, type Theme } from '../context/ThemeContext';

maplibregl.setWorkerUrl(workerUrl);

// Libertad 190, Centro, Córdoba Capital ([lng, lat] for MapLibre)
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

function applyRevesCordBrandStyle(map: maplibregl.Map, theme: Theme) {
  if (theme === 'light') {
    // Warm architectural parchment & travertine palette matching RevesCord Light Mode
    safePaint(map, 'background', 'background-color', '#F6F1E9');
    safePaint(map, 'landuse_residential', 'fill-color', '#EFE7DA');
    safePaint(map, 'landuse_residential', 'fill-opacity', 0.85);
    safePaint(map, 'aeroway-area', 'fill-color', '#EAE1D2');

    safePaint(map, 'park', 'fill-color', '#D6E2CF');
    safePaint(map, 'park', 'fill-opacity', 0.9);
    safePaint(map, 'landcover_wood', 'fill-color', '#CBD9C3');
    safePaint(map, 'landcover_wood', 'fill-opacity', 0.85);

    safePaint(map, 'water', 'fill-color', '#BBD2DB');
    safePaint(map, 'waterway', 'line-color', '#9BBAC7');

    safePaint(map, 'building', 'fill-color', '#E6DDD0');
    safePaint(map, 'building', 'fill-outline-color', '#D4C7B6');
    safePaint(map, 'building', 'fill-opacity', 0.95);

    safePaint(map, 'highway_minor', 'line-color', '#FFFFFF');
    safePaint(map, 'highway_path', 'line-color', '#E0D5C5');

    safePaint(map, 'highway_major_casing', 'line-color', '#F6F1E9');
    safePaint(map, 'highway_major_inner', 'line-color', '#C8332B');
    safePaint(map, 'highway_major_subtle', 'line-color', '#D4574F');
    safePaint(map, 'highway_motorway_casing', 'line-color', '#F6F1E9');
    safePaint(map, 'highway_motorway_inner', 'line-color', '#B52B23');
    safePaint(map, 'highway_motorway_subtle', 'line-color', '#C8332B');
    safePaint(map, 'highway_motorway_bridge_casing', 'line-color', '#F6F1E9');
    safePaint(map, 'highway_motorway_bridge_inner', 'line-color', '#B52B23');
    safePaint(map, 'tunnel_motorway_casing', 'line-color', '#EAE1D2');
    safePaint(map, 'tunnel_motorway_inner', 'line-color', '#C96F68');

    safePaint(map, 'railway', 'line-color', '#B5A695');
    safePaint(map, 'railway_dashline', 'line-color', '#F6F1E9');
    safePaint(map, 'railway_service', 'line-color', '#B5A695');
    safePaint(map, 'boundary_2', 'line-color', '#B5A695');
    safePaint(map, 'boundary_3', 'line-color', '#C9BBA8');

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
      safePaint(map, id, 'text-color', '#2A2018');
      safePaint(map, id, 'text-halo-color', '#FCF9F4');
      safePaint(map, id, 'text-halo-width', 1.7);
    });

    safePaint(map, 'highway-name-major', 'text-color', '#8E2019');
    safePaint(map, 'highway-name-major', 'text-halo-color', '#FCF9F4');
    safePaint(map, 'highway-name-major', 'text-halo-width', 1.9);

    ['waterway_line_label', 'water_name_point_label', 'water_name_line_label'].forEach((id) => {
      safePaint(map, id, 'text-color', '#3C6B7C');
      safePaint(map, id, 'text-halo-color', '#FCF9F4');
    });
    return;
  }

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
  const [useFallback, setUseFallback] = useState(false);
  const { theme } = useTheme();
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (mapRef.current && mapReady) {
      applyRevesCordBrandStyle(mapRef.current, theme);
    }
  }, [theme, mapReady]);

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
    if (useFallback || !mapContainerRef.current || mapRef.current) return;

    let cancelled = false;
    let loaded = false;

    // If MapLibre doesn't finish loading within 6s (e.g. mobile WebView blocking worker/tiles), switch to reliable embed
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !loaded) {
        setUseFallback(true);
      }
    }, 6000);

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: OPENFREEMAP_STYLE,
        center: STORE_COORDS,
        zoom: 15.8,
        pitch: 0,
        bearing: 0,
        attributionControl: false,
        cooperativeGestures: true,
        locale: {
          'CooperativeGesturesHandler.WindowsHelpText': 'Usá Ctrl + rueda para hacer zoom en el mapa',
          'CooperativeGesturesHandler.MacHelpText': 'Usá ⌘ + rueda para hacer zoom en el mapa',
          'CooperativeGesturesHandler.MobileHelpText': 'Usá dos dedos para mover el mapa',
        },
      });
    } catch {
      window.clearTimeout(fallbackTimer);
      setUseFallback(true);
      return;
    }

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
    markerBtn.setAttribute('aria-label', 'RevesCord — Libertad 190, Córdoba');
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
      loaded = true;
      window.clearTimeout(fallbackTimer);
      applyRevesCordBrandStyle(map, themeRef.current);
      map.resize();
      setMapReady(true);
    });

    map.on('error', () => {
      if (!loaded && !cancelled) {
        window.clearTimeout(fallbackTimer);
        setUseFallback(true);
      }
    });

    map.on('click', () => {
      setShowCard(false);
    });

    // Ensure WebGL canvas resizes cleanly after mobile layout settles
    const ro = new ResizeObserver(() => {
      map.resize();
    });
    ro.observe(mapContainerRef.current);

    mapRef.current = map;

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      markerElRef.current = null;
    };
  }, [useFallback]);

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
      className="reves-map-shell relative w-full h-full min-h-[360px] sm:min-h-[480px] rounded-3xl overflow-hidden border border-[#C99B63]/35 bg-[#140F0C] shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
    >
      {useFallback ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#140F0C] overflow-hidden">
          {/* Stylized dark architectural Córdoba street-grid backdrop */}
          <svg
            viewBox="0 0 600 480"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
            aria-hidden="true"
          >
            <g stroke="#2B211A" strokeWidth="1.5">
              <line x1="0" y1="80" x2="600" y2="80" />
              <line x1="0" y1="160" x2="600" y2="160" />
              <line x1="0" y1="240" x2="600" y2="240" />
              <line x1="0" y1="320" x2="600" y2="320" />
              <line x1="0" y1="400" x2="600" y2="400" />
              <line x1="100" y1="0" x2="100" y2="480" />
              <line x1="200" y1="0" x2="200" y2="480" />
              <line x1="300" y1="0" x2="300" y2="480" />
              <line x1="400" y1="0" x2="400" y2="480" />
              <line x1="500" y1="0" x2="500" y2="480" />
            </g>
            {/* Libertad & Gral. Alvear highlighted in subtle RevesCord crimson */}
            <line x1="0" y1="240" x2="600" y2="240" stroke="#C8332B" strokeWidth="4" strokeOpacity="0.65" />
            <line x1="300" y1="0" x2="300" y2="480" stroke="#C99B63" strokeWidth="2.5" strokeOpacity="0.45" />
            <text x="18" y="229" fill="#E2C193" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
              LIBERTAD
            </text>
            <text x="312" y="138" fill="#E2C193" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2" opacity="0.7">
              GRAL. ALVEAR
            </text>
          </svg>

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,51,43,0.16),rgba(20,15,12,0.88)_70%)]" />

          <div className="relative z-10 flex flex-col items-center gap-4 max-w-xs">
            <div className="w-16 h-16 rounded-full bg-[#0E0B09] border-2 border-[#C99B63] shadow-[0_0_32px_rgba(200,51,43,0.45)] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path
                  d="M11 8L49 15L35.5 32L53 56L15 49L28.5 32L11 8Z"
                  fill="#C8332B"
                  stroke="#E0443B"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div>
              <p className="font-serif text-2xl text-[#F6F1E9]">{BUSINESS.name}</p>
              <p className="mt-1 text-sm font-medium text-[#E2C193]">{BUSINESS.address}</p>
              <p className="mt-0.5 text-xs text-[#F6F1E9]/60">{BUSINESS.coords.label}</p>
            </div>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F6F1E9] shadow-[0_12px_28px_rgba(200,51,43,0.38)] transition-colors"
            >
              <span>Abrir en Google Maps</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      ) : (
        <div
          ref={mapContainerRef}
          className="absolute inset-0 w-full h-full"
          aria-label="Mapa interactivo de RevesCord en Libertad 190, Centro, Córdoba"
        />
      )}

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
                    Libertad 190 · Córdoba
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
