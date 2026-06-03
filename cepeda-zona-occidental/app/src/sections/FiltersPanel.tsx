import { Filter, BarChart3, Map, MessageSquare, GitCompare } from 'lucide-react';
import type { CategoriaFilter } from '@/types';

interface FiltersPanelProps {
  selectedCategoria: CategoriaFilter;
  onCategoriaChange: (c: CategoriaFilter) => void;
  activeView: 'mapa' | 'zonas' | 'comparativa' | 'estrategias';
  onViewChange: (v: 'mapa' | 'zonas' | 'comparativa' | 'estrategias') => void;
}

const categorias: { value: CategoriaFilter; label: string; color: string }[] = [
  { value: 'TODAS', label: 'Todas', color: '#8B5CF6' },
  { value: 'FORTIN', label: 'Fortines', color: '#10B981' },
  { value: 'COMPETITIVO_CEPEGA', label: 'Favorables', color: '#8B5CF6' },
  { value: 'COMPETITIVO_DERECHA', label: 'Disputa', color: '#F59E0B' },
  { value: 'DERECHA_FUERTE', label: 'Derecha', color: '#EF4444' },
];

const views = [
  { value: 'mapa' as const, label: 'Mapa', icon: Map },
  { value: 'zonas' as const, label: 'Zonas', icon: BarChart3 },
  { value: 'comparativa' as const, label: 'Comparativa', icon: GitCompare },
  { value: 'estrategias' as const, label: 'Estrategias', icon: MessageSquare },
];

export default function FiltersPanel({ selectedCategoria, onCategoriaChange, activeView, onViewChange }: FiltersPanelProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      {/* View switcher */}
      <div className="flex items-center gap-1 bg-[#141428] border border-white/[0.06] rounded-xl p-1">
        {views.map(view => (
          <button
            key={view.value}
            onClick={() => onViewChange(view.value)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === view.value
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            <view.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{view.label}</span>
          </button>
        ))}
      </div>

      {/* Category filters */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-white/30 mr-1" />
        {categorias.map(cat => (
          <button
            key={cat.value}
            onClick={() => onCategoriaChange(cat.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              selectedCategoria === cat.value
                ? 'text-white shadow-lg'
                : 'bg-transparent text-white/40 border-white/10 hover:text-white/70 hover:border-white/20'
            }`}
            style={selectedCategoria === cat.value ? {
              backgroundColor: `${cat.color}20`,
              borderColor: `${cat.color}60`,
              color: cat.color,
              boxShadow: `0 0 12px ${cat.color}20`,
            } : {}}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
