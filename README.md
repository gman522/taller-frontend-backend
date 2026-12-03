# Monitor de Sismos en Chile - Backend

Taller de Desarrollo Frontend y Backend for Frontend (BFF).

Universidad Técnica Federico Santa María - Campus Viña del Mar.

## Integrantes

- German Echeverri
- Benjamín Díaz

## Descripción

Servicio Backend for Frontend desarrollado con NestJS y TypeScript,
encargado de consumir, transformar y entregar los últimos registros
sísmicos de Chile obtenidos desde la API pública de Gael Cloud.

El servicio desacopla el frontend de la API externa e incorpora
mecanismos de resiliencia ante fallos de comunicación.

## Tecnologías

- Node.js 24
- NestJS 12
- TypeScript
- Axios
- Dayjs
- Vitest
- Oxlint

## Instalación

```bash
npm ci
```

## Ejecución

```bash
npm run start:dev
```

El servidor estará disponible en http://localhost:3000.

## API externa

https://api.gael.cloud/general/public/sismos

## Endpoint

GET /api/sismos

Retorna los registros sísmicos procesados, junto con el estado
de disponibilidad del servicio externo y el total de registros.

## Arquitectura

```text
src/
├── modules/
│   └── sismos/
│       ├── dto/
│       │   ├── sismos-api.dto.ts
│       │   ├── sismos-client.dto.ts
│       │   └── sismos-response.dto.ts
│       ├── mapper/
│       │   ├── sismos.mapper.ts
│       │   └── sismos.mapper.spec.ts
│       ├── sismos.controller.ts
│       ├── sismos.service.ts
│       └── sismos.module.ts
├── app.module.ts
└── main.ts
```

## Funcionalidades

- Consumo de la API externa mediante Axios.
- Separación de DTO externo y DTO cliente.
- Transformación de datos mediante Mapper.
- Formateo de fechas y horas.
- Conversión de atributos numéricos.
- Generación de identificadores.
- Clasificación de severidad según magnitud.
- Normalización del nivel visual entre 1 y 5.
- Cálculo del tiempo transcurrido desde cada sismo.
- Manejo de errores y fallback estructurado.
- Configuración CORS para el cliente web.

## Resiliencia

Ante un fallo de la API externa, el BFF entrega una respuesta
controlada sin interrumpir su funcionamiento.

```json
{
  "disponible": false,
  "mensaje": "La API externa no está disponible temporalmente",
  "total": 0,
  "datos": []
}
```

## Pruebas

Ejecutar las pruebas unitarias:

```bash
npm run test
```

Resultados obtenidos:

- 10 pruebas unitarias aprobadas.
- 9 pruebas correspondientes al Mapper.
- 1 prueba correspondiente al controlador principal.

Revisión estática del código:

```bash
npm run lint
```

Resultado: 0 errores y 0 advertencias.

## Compilación

```bash
npm run build
```

## Frontend

El cliente web se desarrolla en un repositorio independiente
utilizando React 19, Vite y Material UI.

Para ejecutar el sistema completo, ambos servicios deben estar
activos simultáneamente.

- Backend: http://localhost:3000
- Frontend: http://localhost:5173