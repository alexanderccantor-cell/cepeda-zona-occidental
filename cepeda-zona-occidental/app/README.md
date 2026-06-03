# Cepeda Zona Occidental 2026 - Mapa Estrategico

Aplicacion web interactiva con mapa de calor y segmentacion de votantes para la campana de Ivan Cepeda 2026, enfocada en la zona occidental de Bogota (Suba, Engativa, Fontibon, Kennedy).

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- Leaflet (mapas interactivos)

## Scripts

| Comando | Descripcion |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build para produccion |
| `npm run preview` | Previsualizar build |

## Datos

Los datos de votacion provienen del preconteo oficial de la Registraduria Nacional - 1ra vuelta presidencial 2026.

- **Suba**: Datos completos a nivel de mesa individual (2,369 mesas, 114 puestos)
- **Engativa, Fontibon, Kennedy**: Datos agregados por UPZ del reporte del Instituto de Pensamiento Progresista

## Estructura de categorias

| Categoria | Cepeda % | Color | Estrategia |
|-----------|----------|-------|------------|
| Fortin | > 50% | Verde | Movilizar el voto |
| Competitivo Favorable | 40-50% | Morado | Capturar indecisos |
| En Disputa | 30-40% | Ambar | Intensificar redes |
| Derecha Fuerte | < 30% | Rojo | Minimizar perdidas |

## Deploy en GitHub Pages

La aplicacion se despliega automaticamente via GitHub Actions cada vez que se hace push a la rama `main`.

URL: `https://TU_USUARIO.github.io/cepeda-zona-occidental/`

## Licencia

Privado - Uso exclusivo para la campana.
