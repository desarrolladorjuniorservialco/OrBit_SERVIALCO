# Arquitectura del sistema CONSTRUSALCO

Sistema de gestión de contratos de obra civil. Captura datos de campo geolocalizados, los sincroniza automáticamente a una base de datos centralizada y los expone a través de una aplicación web con flujo de aprobación por roles.

---

## Repositorios

| Repositorio | Stack | Propósito |
|---|---|---|
| `BOB` | Next.js 15 · React 19 · TypeScript · Vercel | Aplicación web de visualización y aprobación |
| `Sync-CONSTRUSALCO` | Python 3.11 · GitHub Actions | Sincronización QFieldCloud → Supabase + Google Drive |
| `SQL-CONSTRUSALCO` | PostgreSQL 15 · Supabase | Esquema completo: tablas, RLS, triggers, vistas |
| `Documentacion` | Next.js | Sitio de documentación técnica |

---

## Diagrama de arquitectura

```
┌─────────────────────────────────────────────────────────────────────┐
│  CAMPO                                                               │
│  Inspector → QField (Android / iOS / Desktop)                       │
│              · Formularios geolocalizados (GeoPackage .gpkg)        │
│              · Fotos adjuntas                                        │
│              · Excels de catálogo (.xlsx)                           │
└─────────────────────┬───────────────────────────────────────────────┘
                       │  Sync P2P (Wi-Fi / 4G)
                       ▼
┌─────────────────────────────────────────────────────────────────────┐
│  QFIELDCLOUD  (app.qfield.cloud)                                    │
│  · Almacena GPKGs, Excels y fotos como archivos                     │
│  · API REST v1 con Bearer Token                                     │
└─────────────────────┬───────────────────────────────────────────────┘
                       │  Pull HTTPS (cron 5:00 AM y 11:30 AM COT · lun–sáb)
                       ▼
┌─────────────────────────────────────────────────────────────────────┐
│  SYNC-CONSTRUSALCO  (GitHub Actions · ubuntu-latest · Python 3.11) │
│  sync/sync_qfield.py  — orquestador de 5 pasos                     │
│  · Descarga archivos de QFieldCloud                                 │
│  · Transforma GPKG/Excel → dicts Python                            │
│  · Upsert en Supabase (service_role, bypasea RLS)                  │
│  · Sube fotos comprimidas + marca de agua a Google Drive           │
└──────────┬──────────────────────────────┬───────────────────────────┘
           │  supabase-py (PostgREST)      │  Google Drive API v3 (OAuth2)
           ▼                               ▼
┌──────────────────────┐       ┌─────────────────────────┐
│  SUPABASE            │       │  GOOGLE DRIVE            │
│  PostgreSQL 15       │       │  · Fotos comprimidas     │
│  · 28 tablas         │       │  · Documentos adjuntos   │
│  · RLS multitenant   │       │  raíz/{contrato}/{folio}/│
│  · 5 triggers PG     │       └─────────────────────────┘
│  · 2 vistas          │                  ▲
│  · PostgREST API     │                  │ /api/foto proxy (OAuth2)
└──────────┬───────────┘                  │
           │  @supabase/supabase-js (anon key + RLS)
           ▼
┌─────────────────────────────────────────────────────────────────────┐
│  BOB  (Next.js 15 · Vercel)                                        │
│  · SSR / ISR / CSR según la página                                 │
│  · Middleware Edge: autenticación + RBAC por rol                   │
│  · Server Actions: mutaciones de estado y aprobaciones             │
│  · /api/foto: proxy OAuth2 para imágenes de Drive                  │
│                                                                     │
│  Actores:                                                           │
│  Inspector (operativo) → solo lectura en la app                    │
│  Residente (obra)      → aprobación nivel 1                        │
│  Interventoría         → aprobación nivel 2                        │
│  Supervisión IDU       → solo lectura + seguimiento                │
│  Admin                 → acceso total                              │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Flujo de datos

### Campo → Base de datos (automático, 2×/día)

```
Inspector captura en QField
  → GPKG / Excel / fotos en QFieldCloud
  → GitHub Actions ejecuta sync_qfield.py
    → Paso 0: Preparación (contratos base)
    → Paso 1: Catálogos (tipos de infra, tramos, presupuesto)
    → Paso 2: Geo + Presupuesto
    → Paso 3: Formularios principales (cantidades, componentes, reporte diario, PMT)
    → Paso 4: Tablas secundarias + Fotos (personal, clima, maquinaria, SST + rf_*)
  → Datos en Supabase / Fotos en Google Drive
```

### Aprobación (app web)

```
Residente ve registro BORRADOR en /reporte-cantidades
  → Aprueba con cantidad validada
  → Server Action UPDATE estado='REVISADO'
  → Trigger tg_inmutable / tg_historial / tg_notificacion
  → Interventor ve registro REVISADO
  → Aprueba o devuelve
  → UPDATE estado='APROBADO' → inmutable=TRUE
```

---

## Multitenencia

El sistema gestiona múltiples contratos en una sola base de datos Supabase. El aislamiento se implementa con `contrato_id` como discriminador de tenant:

- Todas las tablas de datos tienen columna `contrato_id`.
- Las políticas RLS usan `USING (contrato_id = get_contrato_id())` — cada usuario solo ve datos de su contrato.
- El sync Python usa `service_role` (bypasea RLS) pero filtra por `contrato_id` en todos los upserts.
- `contracts.json` en `Sync-CONSTRUSALCO` define la lista de contratos activos. El workflow de GitHub Actions genera una matrix y ejecuta el sync por cada contrato de forma secuencial.

---

## Decisiones de arquitectura clave

| Decisión | Motivo |
|---|---|
| Google Drive en vez de Supabase Storage | Mayor cuota de almacenamiento para fotos de obra de alto volumen |
| Proxy `/api/foto` en Next.js | Las fotos en Drive requieren OAuth2; los usuarios de la app no tienen acceso directo a Drive |
| FK ausentes en columnas de referencia | Evita error 23503 cuando el sync procesa formularios antes de que sus catálogos terminen |
| Sync incremental con `sync_state` | Reduce el tiempo de ejecución de ~15 min a ~2 min por contrato en ciclos normales |
| Upsert con `inmutable` | Preserva las aprobaciones de interventoría si el inspector corrige un registro en campo |
| Triggers para contadores contractuales | Desnormaliza `prorrogas/adiciones/valor_actual` en `contratos` para evitar JOINs en cada consulta del dashboard |

---

## Tecnologías por capa

| Capa | Tecnología | Versión |
|---|---|---|
| Captura de campo | QField | App multiplataforma |
| Almacenamiento de campo | GeoPackage (SQLite) | Estándar OGC |
| Cloud de campo | QFieldCloud | SaaS, API REST v1 |
| Motor de sync | Python + geopandas + openpyxl + Pillow | 3.11 |
| CI/CD del sync | GitHub Actions | ubuntu-latest |
| Base de datos | PostgreSQL 15 vía Supabase | — |
| BaaS / API | Supabase | PostgREST + RLS |
| Storage de fotos | Google Drive | API v3, OAuth2 |
| Frontend | Next.js + React + TypeScript | 15.x / 19.x / 5.8 |
| Despliegue frontend | Vercel | — |
