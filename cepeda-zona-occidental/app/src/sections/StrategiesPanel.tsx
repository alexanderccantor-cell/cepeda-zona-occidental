import { Flag, Target, Shield, AlertCircle, Users, Hash, Share2, Megaphone } from 'lucide-react';
import type { StrategyItem } from '@/types';

interface StrategiesPanelProps {
  strategies: StrategyItem[];
}

const tipoConfig = {
  PRIORIDAD: { icon: Target, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', label: 'Prioridad Alta' },
  RECUPERAR: { icon: Flag, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', label: 'Recuperar' },
  CONSOLIDAR: { icon: Shield, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', label: 'Consolidar' },
  DEFENDER: { icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', label: 'Defender' },
};

export default function StrategiesPanel({ strategies }: StrategiesPanelProps) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Estrategias para Redes Sociales</h3>
            <p className="text-xs text-white/50">Segmentación de zonas y mensajes clave por territorio</p>
          </div>
        </div>
      </div>

      {/* Strategy cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {strategies.map(s => {
          const config = tipoConfig[s.tipo];
          return (
            <div
              key={s.id}
              className={`bg-[#141428] border ${config.border} rounded-xl p-4 hover:bg-white/[0.02] transition-all group`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg ${config.bg} flex items-center justify-center`}>
                    <config.icon className={`w-3.5 h-3.5 ${config.color}`} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{s.zona}</div>
                    <div className="text-[11px] text-white/40">{s.localidad}</div>
                  </div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                  {config.label}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Target className="w-3.5 h-3.5 text-white/30 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">Estrategia</div>
                    <div className="text-xs text-white/70">{s.estrategia}</div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Hash className="w-3.5 h-3.5 text-white/30 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">Mensaje Clave</div>
                    <div className="text-xs text-violet-300">{s.mensajeClave}</div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Users className="w-3.5 h-3.5 text-white/30 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">Segmento Objetivo</div>
                    <div className="text-xs text-amber-300">{s.segmento}</div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Share2 className="w-3.5 h-3.5 text-white/30 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">Impacto Potencial</div>
                    <div className="text-xs text-emerald-300">~{s.impacto}K votantes</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="bg-[#141428] border border-white/[0.06] rounded-2xl p-4">
        <h4 className="text-sm font-semibold text-white mb-3">Recomendaciones de Contenido</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: Megaphone, title: 'Fortines', desc: 'Contenido de motivación al voto, logros del gobierno, testimoniales', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            { icon: Target, title: 'Zonas Prioritarias', desc: 'Propuestas concretas, comparativas, videos cortos con propuestas', color: 'text-violet-400', bg: 'bg-violet-500/10' },
            { icon: Flag, title: 'Zonas a Recuperar', desc: 'Desmontar mentiras, diferenciación con Petro, propuestas económicas', color: 'text-amber-400', bg: 'bg-amber-500/10' },
            { icon: AlertCircle, title: 'Zonas Derecha', desc: 'Democracia vs autoritarismo, equilibrio, mensajes anti-derecha suaves', color: 'text-rose-400', bg: 'bg-rose-500/10' },
          ].map(item => (
            <div key={item.title} className={`${item.bg} border border-white/5 rounded-lg p-3`}>
              <div className="flex items-center gap-2 mb-1.5">
                <item.icon className={`w-4 h-4 ${item.color}`} />
                <span className={`text-xs font-semibold ${item.color}`}>{item.title}</span>
              </div>
              <p className="text-[11px] text-white/50">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
