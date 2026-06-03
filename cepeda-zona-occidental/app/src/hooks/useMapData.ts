import { useState, useEffect } from 'react';
import type { PuestoVotacion, ZonaOccidental, StrategyItem } from '@/types';

export function useMapData() {
  const [puestos, setPuestos] = useState<PuestoVotacion[]>([]);
  const [zonas, setZonas] = useState<ZonaOccidental[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/data/suba_puestos.json').then(r => r.json()),
      fetch('/data/zona_occidental_all.json').then(r => r.json()),
    ])
      .then(([puestosData, zonasData]) => {
        setPuestos(puestosData);
        setZonas(zonasData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading data:', err);
        setLoading(false);
      });
  }, []);

  return { puestos, zonas, loading };
}

export function generateStrategies(zonas: ZonaOccidental[]): StrategyItem[] {
  const strategies: StrategyItem[] = [];
  let id = 1;

  zonas.forEach(z => {
    let tipo: StrategyItem['tipo'];
    let estrategia: string;
    let mensajeClave: string;
    let segmento: string;

    if (z.cepeda >= 50) {
      tipo = 'CONSOLIDAR';
      estrategia = 'Fortalecer base electoral, incrementar participación';
      mensajeClave = 'Continuidad del cambio, logros del gobierno';
      segmento = 'Estratos 1-2, jóvenes 18-25';
    } else if (z.cepeda >= 40) {
      tipo = 'PRIORIDAD';
      estrategia = 'Captura de votantes indecisos, ataque a derecha';
      mensajeClave = 'Propuestas económicas, seguridad, empleo';
      segmento = 'Estrato 3, independientes, desencantados';
    } else if (z.cepeda >= 30) {
      tipo = 'RECUPERAR';
      estrategia = 'Reconquista de votantes del 2022, contrarrestar desinformación';
      mensajeClave = 'Diferenciación con Petro, propuestas concretas';
      segmento = 'Estrato 3-4, votantes de Claudia López 2022';
    } else {
      tipo = 'DEFENDER';
      estrategia = 'Minimizar pérdidas, buscar votantes de centro';
      mensajeClave = 'Democracia, equilibrio, propuestas moderadas';
      segmento = 'Estrato 4-5, votantes anti-derecha';
    }

    strategies.push({
      id: id++,
      zona: z.nombre,
      localidad: z.localidad,
      estrategia,
      tipo,
      impacto: Math.round(z.votantes / 1000),
      mensajeClave,
      segmento,
    });
  });

  return strategies.sort((a, b) => {
    const order = { PRIORIDAD: 0, RECUPERAR: 1, CONSOLIDAR: 2, DEFENDER: 3 };
    return order[a.tipo] - order[b.tipo];
  });
}
