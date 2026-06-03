import { useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, MapPin } from 'lucide-react';
import type { ZonaOccidental, LocalidadFilter } from '@/types';

interface ZonesTableProps {
  zonas: ZonaOccidental[];
  selectedLocalidad: LocalidadFilter;
  onSelectZona: (zona: string) => void;
}

type SortKey = 'nombre' | 'localidad' | 'cepeda' | 'derecha' | 'votantes';
type SortDir = 'asc' | 'desc';

export default function ZonesTable({ zonas, selectedLocalidad, onSelectZona }: ZonesTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('cepeda');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const filtered = selectedLocalidad === 'TODAS'
    ? zonas
    : zonas.filter(z => z.localidad === selectedLocalidad);

  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    }
    return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
  });

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="w-3 h-3 text-white/20" />;
    return sortDir === 'asc'
      ? <ArrowUp className="w-3 h-3 text-violet-400" />
      : <ArrowDown className="w-3 h-3 text-violet-400" />;
  }

  const localidadColors: Record<string, string> = {
    Suba: 'text-violet-400',
    Engativá: 'text-cyan-400',
    Fontibón: 'text-amber-400',
    Kennedy: 'text-pink-400',
  };

  return (
    <div className="bg-[#141428] border border-white/[0.06] rounded-2xl overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.06]">
        <h3 className="text-sm font-semibold text-white">Zonas y UPZs</h3>
        <p className="text-xs text-white/40 mt-0.5">{filtered.length} zonas analizadas · Clic para ver en mapa</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {[
                { key: 'nombre' as SortKey, label: 'Zona', className: 'text-left' },
                { key: 'localidad' as SortKey, label: 'Localidad', className: 'text-left' },
                { key: 'votantes' as SortKey, label: 'Votantes', className: 'text-right' },
                { key: 'cepeda' as SortKey, label: 'Cepeda %', className: 'text-right' },
                { key: 'derecha' as SortKey, label: 'Derecha %', className: 'text-right' },
              ].map(col => (
                <th
                  key={col.key}
                  className={`px-4 py-2.5 font-medium text-white/40 text-xs uppercase tracking-wider cursor-pointer hover:text-white/60 transition-colors ${col.className}`}
                  onClick={() => toggleSort(col.key)}
                >
                  <div className={`flex items-center gap-1 ${col.className === 'text-right' ? 'justify-end' : ''}`}>
                    {col.label}
                    <SortIcon col={col.key} />
                  </div>
                </th>
              ))}
              <th className="px-4 py-2.5 text-right font-medium text-white/40 text-xs uppercase tracking-wider">Estado</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((z, i) => {
              const statusColor = z.cepeda >= 50 ? 'bg-emerald-500' : z.cepeda >= 40 ? 'bg-violet-500' : z.cepeda >= 30 ? 'bg-amber-500' : 'bg-rose-500';
              const statusLabel = z.cepeda >= 50 ? 'Fortín' : z.cepeda >= 40 ? 'Favorable' : z.cepeda >= 30 ? 'Disputa' : 'Derecha';

              return (
                <tr
                  key={`${z.nombre}-${i}`}
                  className="border-b border-white/[0.03] hover:bg-white/[0.03] transition-colors cursor-pointer group"
                  onClick={() => onSelectZona(z.nombre)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-white/20 group-hover:text-violet-400 transition-colors" />
                      <span className="text-white font-medium">{z.nombre}</span>
                    </div>
                  </td>
                  <td className={`px-4 py-3 ${localidadColors[z.localidad] || 'text-white/60'}`}>{z.localidad}</td>
                  <td className="px-4 py-3 text-right text-white/70">{z.votantes.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-violet-500"
                          style={{ width: `${z.cepeda}%` }}
                        />
                      </div>
                      <span className="text-violet-400 font-medium w-10 text-right">{z.cepeda.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-rose-500"
                          style={{ width: `${z.derecha}%` }}
                        />
                      </div>
                      <span className="text-rose-400 font-medium w-10 text-right">{z.derecha.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${statusColor}`} />
                      <span className="text-xs text-white/50">{statusLabel}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
