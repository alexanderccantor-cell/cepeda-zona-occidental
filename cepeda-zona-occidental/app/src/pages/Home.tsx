import { useState, useMemo, useCallback } from 'react';
import { useMapData, generateStrategies } from '@/hooks/useMapData';
import Header from '@/sections/Header';
import StatsPanel from '@/sections/StatsPanel';
import MapSection from '@/sections/MapSection';
import FiltersPanel from '@/sections/FiltersPanel';
import ZonesTable from '@/sections/ZonesTable';
import ComparativaSection from '@/sections/ComparativaSection';
import StrategiesPanel from '@/sections/StrategiesPanel';
import type { LocalidadFilter, CategoriaFilter } from '@/types';
import { MapPin, X } from 'lucide-react';

export default function Home() {
  const { puestos, zonas, loading } = useMapData();
  const [selectedLocalidad, setSelectedLocalidad] = useState<LocalidadFilter>('TODAS');
  const [selectedCategoria, setSelectedCategoria] = useState<CategoriaFilter>('TODAS');
  const [activeView, setActiveView] = useState<'mapa' | 'zonas' | 'comparativa' | 'estrategias'>('mapa');
  const [selectedZona, setSelectedZona] = useState<string | null>(null);

  const strategies = useMemo(() => generateStrategies(zonas), [zonas]);

  const handleSelectZona = useCallback((zona: string) => {
    setSelectedZona(prev => prev === zona ? null : zona);
  }, []);

  const selectedZonaData = useMemo(() => {
    if (!selectedZona) return null;
    return zonas.find(z => z.nombre === selectedZona) || null;
  }, [selectedZona, zonas]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50 text-sm">Cargando datos estratégicos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      <Header selectedLocalidad={selectedLocalidad} onLocalidadChange={setSelectedLocalidad} />

      <main className="px-4 lg:px-6 py-4 space-y-4">
        {/* Stats */}
        <StatsPanel puestos={puestos} zonas={zonas} selectedLocalidad={selectedLocalidad} />

        {/* Filters */}
        <FiltersPanel
          selectedCategoria={selectedCategoria}
          onCategoriaChange={setSelectedCategoria}
          activeView={activeView}
          onViewChange={setActiveView}
        />

        {/* Selected zone detail */}
        {selectedZonaData && (
          <div className="bg-gradient-to-r from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 rounded-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedZonaData.nombre}</h3>
                  <p className="text-xs text-white/50">{selectedZonaData.localidad} · {selectedZonaData.votantes.toLocaleString()} votantes</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedZona(null)}
                className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-xs text-violet-400 mb-1">Cepeda</div>
                <div className="text-2xl font-bold text-white">{selectedZonaData.cepeda.toFixed(1)}%</div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: `${selectedZonaData.cepeda}%` }} />
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-xs text-rose-400 mb-1">Derecha</div>
                <div className="text-2xl font-bold text-white">{selectedZonaData.derecha.toFixed(1)}%</div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${selectedZonaData.derecha}%` }} />
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-xs text-amber-400 mb-1">Centro</div>
                <div className="text-2xl font-bold text-white">{selectedZonaData.centro.toFixed(1)}%</div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${selectedZonaData.centro}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-3 text-xs text-white/40">
              {selectedZonaData.cepeda >= 50 ? 'Fortín de la campaña · Priorizar movilización del voto' :
               selectedZonaData.cepeda >= 40 ? 'Zona competitiva favorable · Enfocar en captura de indecisos' :
               selectedZonaData.cepeda >= 30 ? 'Zona en disputa · Intensificar presencia en redes sociales' :
               'Zona de derecha · Trabajar mensajes de democracia y equilibrio'}
            </div>
          </div>
        )}

        {/* Main content */}
        {activeView === 'mapa' && (
          <div className="h-[calc(100vh-320px)] min-h-[500px] rounded-2xl overflow-hidden border border-white/[0.06]">
            <MapSection
              puestos={puestos}
              zonas={zonas}
              selectedLocalidad={selectedLocalidad}
              selectedCategoria={selectedCategoria}
              onSelectZona={handleSelectZona}
            />
          </div>
        )}

        {activeView === 'zonas' && (
          <ZonesTable
            zonas={zonas}
            selectedLocalidad={selectedLocalidad}
            onSelectZona={handleSelectZona}
          />
        )}

        {activeView === 'comparativa' && (
          <ComparativaSection
            puestos={puestos}
            zonas={zonas}
            selectedLocalidad={selectedLocalidad}
            selectedCategoria={selectedCategoria}
            onSelectZona={handleSelectZona}
          />
        )}

        {activeView === 'estrategias' && (
          <StrategiesPanel strategies={strategies} />
        )}

        {/* Footer */}
        <footer className="text-center py-4 border-t border-white/[0.04]">
          <p className="text-[11px] text-white/30">
            Cepeda Zona Occidental 2026 · Datos basados en preconteo Registraduría 1ra vuelta · Análisis Instituto de Pensamiento Progresista
          </p>
        </footer>
      </main>
    </div>
  );
}
