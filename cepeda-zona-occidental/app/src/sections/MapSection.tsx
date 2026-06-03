import { useEffect, useRef, useMemo } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { PuestoVotacion, ZonaOccidental, LocalidadFilter, CategoriaFilter } from '@/types';
import { Crosshair } from 'lucide-react';

interface MapSectionProps {
  puestos: PuestoVotacion[];
  zonas: ZonaOccidental[];
  selectedLocalidad: LocalidadFilter;
  selectedCategoria: CategoriaFilter;
  onSelectZona: (zona: string) => void;
}

const localidadCenters: Record<string, [number, number, number]> = {
  TODAS: [4.70, -74.10, 12],
  Suba: [4.735, -74.07, 13],
  Engativá: [4.705, -74.10, 13],
  Fontibón: [4.685, -74.14, 13],
  Kennedy: [4.635, -74.17, 13],
};

function getCategoryColor(cat: string): string {
  switch (cat) {
    case 'FORTIN': return '#10B981';
    case 'COMPETITIVO_CEPEGA': return '#8B5CF6';
    case 'COMPETITIVO_DERECHA': return '#F59E0B';
    case 'DERECHA_FUERTE': return '#EF4444';
    default: return '#8B5CF6';
  }
}

function getZonaCategory(pctCepeda: number): { cat: string; color: string } {
  if (pctCepeda >= 50) return { cat: 'FORTIN', color: '#10B981' };
  if (pctCepeda >= 40) return { cat: 'COMPETITIVO_CEPEGA', color: '#8B5CF6' };
  if (pctCepeda >= 30) return { cat: 'COMPETITIVO_DERECHA', color: '#F59E0B' };
  return { cat: 'DERECHA_FUERTE', color: '#EF4444' };
}

function createCustomIcon(color: string, size: number = 12): L.DivIcon {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: ${size}px; 
      height: ${size}px; 
      background: ${color}; 
      border: 2px solid rgba(255,255,255,0.8); 
      border-radius: 50%; 
      box-shadow: 0 0 10px ${color}80, 0 0 20px ${color}40;
      cursor: pointer;
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export default function MapSection({ puestos, zonas, selectedLocalidad, selectedCategoria, onSelectZona }: MapSectionProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize map - only once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [4.735, -74.07],
      zoom: 13,
      zoomControl: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapRef.current = map;
    layerGroupRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Update view when localidad changes
  useEffect(() => {
    if (!mapRef.current) return;
    const center = localidadCenters[selectedLocalidad] || localidadCenters.TODAS;
    mapRef.current.flyTo([center[0], center[1]], center[2], {
      duration: 1.2,
      easeLinearity: 0.25,
    });
  }, [selectedLocalidad]);

  // Compute filtered data
  const filteredData = useMemo(() => {
    // Filter by localidad
    const localFiltered = selectedLocalidad === 'TODAS'
      ? puestos.filter(p => {
          const loc = zonas.find(z => z.nombre === p.zona)?.localidad;
          return loc === 'Suba';
        })
      : puestos.filter(p => {
          const loc = zonas.find(z => z.nombre === p.zona)?.localidad;
          return loc === selectedLocalidad;
        });

    // Filter by category
    const catFiltered = selectedCategoria === 'TODAS'
      ? localFiltered
      : localFiltered.filter(p => p.categoria === selectedCategoria);

    // For non-Suba areas, add zone-level data
    const nonSubaZonas = selectedLocalidad === 'TODAS'
      ? zonas.filter(z => z.localidad !== 'Suba')
      : zonas.filter(z => z.localidad === selectedLocalidad && z.localidad !== 'Suba');

    // Filter non-Suba by category
    const filteredNonSuba = selectedCategoria === 'TODAS'
      ? nonSubaZonas
      : nonSubaZonas.filter(z => {
          const { cat } = getZonaCategory(z.cepeda);
          return cat === selectedCategoria;
        });

    return { subaPuestos: catFiltered, nonSubaZonas: filteredNonSuba };
  }, [puestos, zonas, selectedLocalidad, selectedCategoria]);

  // Update markers whenever filters change
  useEffect(() => {
    if (!mapRef.current || !layerGroupRef.current) return;

    // Clear all existing markers
    layerGroupRef.current.clearLayers();

    const { subaPuestos, nonSubaZonas } = filteredData;

    // Add Suba puestos
    subaPuestos.forEach(p => {
      const size = p.totalVotos > 8000 ? 18 : p.totalVotos > 5000 ? 14 : 10;
      const marker = L.marker([p.lat, p.lng], {
        icon: createCustomIcon(getCategoryColor(p.categoria), size),
      });

      marker.bindPopup(`
        <div style="min-width: 220px; padding: 4px;">
          <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
            <div style="width: 10px; height: 10px; border-radius: 50%; background: ${p.color}; box-shadow: 0 0 6px ${p.color}80;"></div>
            <h3 style="font-size: 14px; font-weight: 700; color: #e2e8f0; margin: 0;">${p.nombre}</h3>
          </div>
          <div style="font-size: 11px; color: #64748b; margin-bottom: 2px;">${p.zona}</div>
          <div style="font-size: 11px; color: #64748b; margin-bottom: 10px;">${p.totalVotos.toLocaleString()} votos</div>
          <div style="display: flex; flex-direction: column; gap: 5px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <span style="font-size: 11px; color: #a78bfa; width: 50px;">Cepeda</span>
              <div style="flex: 1; height: 6px; background: #1e293b; border-radius: 3px; overflow: hidden;">
                <div style="width: ${p.pctCepeda}%; height: 100%; background: linear-gradient(90deg, #7c3aed, #a78bfa); border-radius: 3px;"></div>
              </div>
              <span style="font-size: 11px; font-weight: 600; color: #a78bfa; width: 36px; text-align: right;">${p.pctCepeda}%</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <span style="font-size: 11px; color: #f87171; width: 50px;">Derecha</span>
              <div style="flex: 1; height: 6px; background: #1e293b; border-radius: 3px; overflow: hidden;">
                <div style="width: ${p.pctDerecha}%; height: 100%; background: linear-gradient(90deg, #dc2626, #f87171); border-radius: 3px;"></div>
              </div>
              <span style="font-size: 11px; font-weight: 600; color: #f87171; width: 36px; text-align: right;">${p.pctDerecha}%</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <span style="font-size: 11px; color: #fbbf24; width: 50px;">Centro</span>
              <div style="flex: 1; height: 6px; background: #1e293b; border-radius: 3px; overflow: hidden;">
                <div style="width: ${p.pctCentro}%; height: 100%; background: linear-gradient(90deg, #d97706, #fbbf24); border-radius: 3px;"></div>
              </div>
              <span style="font-size: 11px; font-weight: 600; color: #fbbf24; width: 36px; text-align: right;">${p.pctCentro}%</span>
            </div>
          </div>
        </div>
      `, { maxWidth: 300 });

      marker.on('click', () => onSelectZona(p.zona));
      layerGroupRef.current?.addLayer(marker);
    });

    // Add non-Suba zonas
    nonSubaZonas.forEach(z => {
      const { color } = getZonaCategory(z.cepeda);
      const size = z.votantes > 20000 ? 22 : z.votantes > 10000 ? 18 : 14;
      const marker = L.marker([z.lat, z.lng], {
        icon: createCustomIcon(color, size),
      });

      marker.bindPopup(`
        <div style="min-width: 200px; padding: 4px;">
          <h3 style="font-size: 14px; font-weight: 700; color: #e2e8f0; margin-bottom: 4px;">${z.nombre}</h3>
          <div style="font-size: 11px; color: #64748b; margin-bottom: 8px;">${z.localidad} · ${z.votantes.toLocaleString()} votantes</div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span style="font-size: 12px; color: #a78bfa;">Cepeda: ${z.cepeda.toFixed(1)}%</span>
            <span style="font-size: 12px; color: #f87171;">Derecha: ${z.derecha.toFixed(1)}%</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="font-size: 12px; color: #fbbf24;">Centro: ${z.centro.toFixed(1)}%</span>
          </div>
        </div>
      `, { maxWidth: 260 });

      marker.on('click', () => onSelectZona(z.nombre));
      layerGroupRef.current?.addLayer(marker);
    });

  }, [filteredData, onSelectZona]);

  return (
    <div className="relative w-full h-full min-h-[500px] lg:min-h-0">
      <div ref={containerRef} className="absolute inset-0 rounded-2xl overflow-hidden" />

      {/* Active filter indicator */}
      {selectedCategoria !== 'TODAS' && (
        <div className="absolute top-4 right-4 z-[500] bg-[#1a1a2e]/90 backdrop-blur-md rounded-xl border border-white/10 px-3 py-2">
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background: getCategoryColor(selectedCategoria),
                boxShadow: `0 0 8px ${getCategoryColor(selectedCategoria)}60`,
              }}
            />
            <span className="text-xs text-white font-medium">
              {selectedCategoria === 'FORTIN' && 'Fortines'}
              {selectedCategoria === 'COMPETITIVO_CEPEGA' && 'Competitivo Favorable'}
              {selectedCategoria === 'COMPETITIVO_DERECHA' && 'En Disputa'}
              {selectedCategoria === 'DERECHA_FUERTE' && 'Derecha Fuerte'}
            </span>
            <span className="text-[10px] text-white/40">
              ({filteredData.subaPuestos.length + filteredData.nonSubaZonas.length} puntos)
            </span>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[500] bg-[#1a1a2e]/90 backdrop-blur-md rounded-xl border border-white/10 p-3">
        <div className="text-[10px] text-white/50 mb-2 font-medium uppercase tracking-wider">Categorías</div>
        <div className="space-y-1.5">
          {[
            { label: 'Fortín (>50%)', color: '#10B981' },
            { label: 'Competitivo Favorable', color: '#8B5CF6' },
            { label: 'En Disputa', color: '#F59E0B' },
            { label: 'Derecha Fuerte', color: '#EF4444' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color, boxShadow: `0 0 6px ${item.color}60` }} />
              <span className="text-[11px] text-white/70">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Center button */}
      <button
        onClick={() => {
          const center = localidadCenters[selectedLocalidad] || localidadCenters.TODAS;
          mapRef.current?.flyTo([center[0], center[1]], center[2], { duration: 1 });
        }}
        className="absolute bottom-4 right-4 z-[500] w-9 h-9 bg-[#1a1a2e]/90 backdrop-blur-md rounded-lg border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
      >
        <Crosshair className="w-4 h-4" />
      </button>
    </div>
  );
}
