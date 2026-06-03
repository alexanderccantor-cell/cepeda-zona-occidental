import { useMemo } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { PuestoVotacion, ZonaOccidental, LocalidadFilter, CategoriaFilter } from '@/types';

interface ComparativaSectionProps {
  puestos: PuestoVotacion[];
  zonas: ZonaOccidental[];
  selectedLocalidad: LocalidadFilter;
  selectedCategoria: CategoriaFilter;
  onSelectZona: (zona: string) => void;
}

export default function ComparativaSection({ puestos, zonas, selectedLocalidad, selectedCategoria, onSelectZona }: ComparativaSectionProps) {
  const data = useMemo(() => {
    let items: Array<{
      nombre: string;
      localidad: string;
      cepeda: number;
      derecha: number;
      centro: number;
      totalVotos: number;
      diferencia: number;
      categoria: string;
      color: string;
    }> = [];

    // Add Suba puestos
    const filteredPuestos = selectedLocalidad === 'TODAS'
      ? puestos.filter(p => zonas.find(z => z.nombre === p.zona)?.localidad === 'Suba')
      : puestos.filter(p => zonas.find(z => z.nombre === p.zona)?.localidad === selectedLocalidad);

    filteredPuestos.forEach(p => {
      items.push({
        nombre: p.nombre,
        localidad: p.zona,
        cepeda: p.pctCepeda,
        derecha: p.pctDerecha,
        centro: p.pctCentro,
        totalVotos: p.totalVotos,
        diferencia: p.pctCepeda - p.pctDerecha,
        categoria: p.categoria,
        color: p.color,
      });
    });

    // Add non-Suba zonas
    const nonSuba = selectedLocalidad === 'TODAS'
      ? zonas.filter(z => z.localidad !== 'Suba')
      : zonas.filter(z => z.localidad === selectedLocalidad && z.localidad !== 'Suba');

    nonSuba.forEach(z => {
      const cat = z.cepeda >= 50 ? 'FORTIN' : z.cepeda >= 40 ? 'COMPETITIVO_CEPEGA' : z.cepeda >= 30 ? 'COMPETITIVO_DERECHA' : 'DERECHA_FUERTE';
      const color = cat === 'FORTIN' ? '#10B981' : cat === 'COMPETITIVO_CEPEGA' ? '#8B5CF6' : cat === 'COMPETITIVO_DERECHA' ? '#F59E0B' : '#EF4444';
      items.push({
        nombre: z.nombre,
        localidad: z.localidad,
        cepeda: z.cepeda,
        derecha: z.derecha,
        centro: z.centro,
        totalVotos: z.votantes,
        diferencia: z.cepeda - z.derecha,
        categoria: cat,
        color,
      });
    });

    // Apply category filter
    if (selectedCategoria !== 'TODAS') {
      items = items.filter(i => i.categoria === selectedCategoria);
    }

    // Sort by difference (Cepeda - Derecha) descending
    return items.sort((a, b) => b.diferencia - a.diferencia);
  }, [puestos, zonas, selectedLocalidad, selectedCategoria]);

  const summary = useMemo(() => {
    const ganaCepeda = data.filter(d => d.diferencia > 0).length;
    const ganaDerecha = data.filter(d => d.diferencia < 0).length;
    const empate = data.filter(d => d.diferencia === 0).length;
    const avgDiff = data.length > 0 ? data.reduce((s, d) => s + d.diferencia, 0) / data.length : 0;
    return { ganaCepeda, ganaDerecha, empate, avgDiff };
  }, [data]);

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#141428] border border-white/[0.06] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Gana Cepeda</span>
          </div>
          <div className="text-2xl font-bold text-white">{summary.ganaCepeda}</div>
          <div className="text-[11px] text-white/40">puestos/zonas</div>
        </div>
        <div className="bg-[#141428] border border-white/[0.06] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown className="w-4 h-4 text-rose-400" />
            <span className="text-xs text-rose-400 font-medium">Gana Derecha</span>
          </div>
          <div className="text-2xl font-bold text-white">{summary.ganaDerecha}</div>
          <div className="text-[11px] text-white/40">puestos/zonas</div>
        </div>
        <div className="bg-[#141428] border border-white/[0.06] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <Minus className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-amber-400 font-medium">Empate</span>
          </div>
          <div className="text-2xl font-bold text-white">{summary.empate}</div>
          <div className="text-[11px] text-white/40">puestos/zonas</div>
        </div>
        <div className="bg-[#141428] border border-white/[0.06] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <ArrowRight className="w-4 h-4 text-violet-400" />
            <span className="text-xs text-violet-400 font-medium">Brecha Prom.</span>
          </div>
          <div className={`text-2xl font-bold ${summary.avgDiff >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {summary.avgDiff > 0 ? '+' : ''}{summary.avgDiff.toFixed(1)}pp
          </div>
          <div className="text-[11px] text-white/40">Cepeda vs Derecha</div>
        </div>
      </div>

      {/* Comparison bars */}
      <div className="bg-[#141428] border border-white/[0.06] rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-white/[0.06]">
          <h3 className="text-sm font-semibold text-white">Comparativa Cepeda vs Derecha</h3>
          <p className="text-xs text-white/40 mt-0.5">{data.length} puestos/zonas · Ordenados por diferencia</p>
        </div>

        <div className="divide-y divide-white/[0.03]">
          {data.map((item, i) => {
            const maxVal = Math.max(item.cepeda, item.derecha);
            const scale = maxVal > 0 ? 100 / maxVal : 0;

            return (
              <div
                key={`${item.nombre}-${i}`}
                className="px-4 py-3 hover:bg-white/[0.02] transition-colors cursor-pointer group"
                onClick={() => onSelectZona(item.nombre)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: item.color, boxShadow: `0 0 6px ${item.color}60` }}
                    />
                    <span className="text-sm font-medium text-white">{item.nombre}</span>
                    <span className="text-[11px] text-white/30">{item.localidad}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold ${item.diferencia >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {item.diferencia > 0 ? '+' : ''}{item.diferencia.toFixed(1)}pp
                    </span>
                    <span className="text-[10px] text-white/30">{item.totalVotos.toLocaleString()} votos</span>
                  </div>
                </div>

                {/* Bars */}
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-violet-400 w-10 text-right font-medium">Cepeda</span>
                  <div className="flex-1 h-5 bg-white/5 rounded-md overflow-hidden relative">
                    <div
                      className="h-full rounded-md transition-all duration-500"
                      style={{
                        width: `${item.cepeda * scale * 0.5}%`,
                        background: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
                        maxWidth: '50%',
                      }}
                    />
                    <span
                      className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white"
                      style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
                    >
                      {item.cepeda.toFixed(1)}%
                    </span>
                  </div>

                  <span className="text-[10px] text-rose-400 w-10 text-right font-medium">Derecha</span>
                  <div className="flex-1 h-5 bg-white/5 rounded-md overflow-hidden relative">
                    <div
                      className="h-full rounded-md transition-all duration-500"
                      style={{
                        width: `${item.derecha * scale * 0.5}%`,
                        background: 'linear-gradient(90deg, #dc2626, #f87171)',
                        maxWidth: '50%',
                      }}
                    />
                    <span
                      className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white"
                      style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
                    >
                      {item.derecha.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Center bar */}
                {item.centro > 15 && (
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] text-amber-400 w-10 text-right font-medium">Centro</span>
                    <div className="flex-[2] h-3 bg-white/5 rounded-md overflow-hidden">
                      <div
                        className="h-full rounded-md"
                        style={{
                          width: `${item.centro}%`,
                          background: 'linear-gradient(90deg, #d97706, #fbbf24)',
                          maxWidth: '100%',
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {data.length === 0 && (
          <div className="px-4 py-12 text-center">
            <p className="text-sm text-white/30">No hay datos para los filtros seleccionados</p>
          </div>
        )}
      </div>
    </div>
  );
}
