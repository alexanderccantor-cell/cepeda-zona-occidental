import { MapPin, Radio, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { LocalidadFilter } from '@/types';

interface HeaderProps {
  selectedLocalidad: LocalidadFilter;
  onLocalidadChange: (l: LocalidadFilter) => void;
}

const localidades: { value: LocalidadFilter; label: string }[] = [
  { value: 'TODAS', label: 'Toda la Zona Occidental' },
  { value: 'Suba', label: 'Suba' },
  { value: 'Engativá', label: 'Engativá' },
  { value: 'Fontibón', label: 'Fontibón' },
  { value: 'Kennedy', label: 'Kennedy' },
];

export default function Header({ selectedLocalidad, onLocalidadChange }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#0f0f1a]/95 backdrop-blur-md border-b border-white/5 sticky top-0 z-[1000]">
      <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">
              Cepeda<span className="text-violet-400">2026</span>
            </h1>
            <p className="text-[11px] text-white/40 leading-tight">Mapa Estratégico · Zona Occidental Bogotá</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white hover:bg-white/10 transition-all"
            >
              <MapPin className="w-4 h-4 text-violet-400" />
              <span>{localidades.find(l => l.value === selectedLocalidad)?.label}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
                {localidades.map(loc => (
                  <button
                    key={loc.value}
                    onClick={() => {
                      onLocalidadChange(loc.value);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                      selectedLocalidad === loc.value
                        ? 'bg-violet-600/20 text-violet-300'
                        : 'text-white/70 hover:bg-white/5'
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-medium">Datos actualizados</span>
          </div>
        </div>
      </div>
    </header>
  );
}
