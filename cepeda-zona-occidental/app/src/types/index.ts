export interface PuestoVotacion {
  id: string;
  nombre: string;
  zona: string;
  lat: number;
  lng: number;
  totalVotos: number;
  cepeda: number;
  derecha: number;
  centro: number;
  pctCepeda: number;
  pctDerecha: number;
  pctCentro: number;
  categoria: 'FORTIN' | 'COMPETITIVO_CEPEGA' | 'COMPETITIVO_DERECHA' | 'DERECHA_FUERTE';
  color: string;
}

export interface ZonaSummary {
  zona: string;
  puestos: number;
  totalVotos: number;
  cepeda: number;
  derecha: number;
  centro: number;
  pctCepeda: number;
  pctDerecha: number;
  pctCentro: number;
  lat: number;
  lng: number;
}

export interface ZonaOccidental {
  nombre: string;
  localidad: string;
  cepeda: number;
  derecha: number;
  centro: number;
  votantes: number;
  lat: number;
  lng: number;
  tipo: string;
}

export type LocalidadFilter = 'TODAS' | 'Suba' | 'Engativá' | 'Fontibón' | 'Kennedy';
export type CategoriaFilter = 'TODAS' | 'FORTIN' | 'COMPETITIVO_CEPEGA' | 'COMPETITIVO_DERECHA' | 'DERECHA_FUERTE';

export interface StrategyItem {
  id: number;
  zona: string;
  localidad: string;
  estrategia: string;
  tipo: 'PRIORIDAD' | 'RECUPERAR' | 'CONSOLIDAR' | 'DEFENDER';
  impacto: number;
  mensajeClave: string;
  segmento: string;
}
