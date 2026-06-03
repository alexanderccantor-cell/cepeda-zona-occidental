import { Users, TrendingUp, TrendingDown, Target, AlertTriangle, Shield, ChevronRight } from 'lucide-react';
import type { PuestoVotacion, ZonaOccidental, LocalidadFilter } from '@/types';

interface StatsPanelProps {
  puestos: PuestoVotacion[];
  zonas: ZonaOccidental[];
  selectedLocalidad: LocalidadFilter;
}

export default function StatsPanel({ puestos, zonas, selectedLocalidad }: StatsPanelProps) {
  const relevantZonas = selectedLocalidad === 'TODAS'
    ? zonas
    : zonas.filter(z => z.localidad === selectedLocalidad);

  const relevantPuestos = selectedLocalidad === 'TODAS'
    ? puestos
    : puestos.filter(p => {
        const loc = zonas.find(z => z.nombre === p.zona)?.localidad;
        return loc === selectedLocalidad;
      });

  const totalVotantes = relevantZonas.reduce((s, z) => s + z.votantes, 0);
  const avgCepeda = relevantZonas.length > 0 ? relevantZonas.reduce((s, z) => s + z.cepeda, 0) / relevantZonas.length : 0;
  const avgDerecha = relevantZonas.length > 0 ? relevantZonas.reduce((s, z) => s + z.derecha, 0) / relevantZonas.length : 0;

  const fortines = relevantPuestos.filter(p => p.categoria === 'FORTIN').length;
  const competitivos = relevantPuestos.filter(p => p.categoria === 'COMPETITIVO_CEPEGA' || p.categoria === 'COMPETITIVO_DERECHA').length;
  const derechaFuerte = relevantPuestos.filter(p => p.categoria === 'DERECHA_FUERTE').length;

  const stats = [
    {
      label: 'Votantes Totales',
      value: totalVotantes.toLocaleString(),
      icon: Users,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
    },
    {
      label: 'Promedio Cepeda',
      value: `${avgCepeda.toFixed(1)}%`,
      icon: avgCepeda >= 40 ? TrendingUp : TrendingDown,
      color: avgCepeda >= 40 ? 'text-emerald-400' : 'text-amber-400',
      bg: avgCepeda >= 40 ? 'bg-emerald-500/10' : 'bg-amber-500/10',
    },
    {
      label: 'Fortines',
      value: fortines.toString(),
      icon: Shield,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
    {
      label: 'Zonas en Disputa',
      value: competitivos.toString(),
      icon: Target,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      label: 'Zonas Derecha',
      value: derechaFuerte.toString(),
      icon: AlertTriangle,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
    },
    {
      label: 'Brecha Derecha',
      value: `${avgDerecha.toFixed(1)}%`,
      icon: TrendingDown,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-[#141428] border border-white/[0.06] rounded-xl p-3 hover:border-white/10 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/40 transition-colors" />
          </div>
          <div className="text-lg font-bold text-white leading-tight">{stat.value}</div>
          <div className="text-[11px] text-white/40 mt-0.5">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
