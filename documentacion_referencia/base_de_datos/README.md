# SQL-SERVIALCO — Base de datos en Supabase

Scripts DDL para el esquema PostgreSQL del sistema de gestión de contratos de redes neutras de fibra óptica. Se ejecutan directamente en el SQL Editor de Supabase.

## Orden de ejecución

| # | Archivo | Qué hace |
|---|---------|----------|
| 1 | `001_TABLAS.sql` | Crea las 42 tablas, triggers de sincronización contractual y constraints |
| 2 | `002_RLS.sql` | Habilita RLS y crea todas las políticas de acceso por rol |
| 3 | `003_FUNCIONES_TRIGGERS.sql` | Funciones y triggers de los formularios (inmutabilidad, historial, notificaciones) |
| 4 | `004_INDICES.sql` | 59 índices de rendimiento |
| 5 | `006_MULTI_TENANT_UNIQUE.sql` | Constraints UNIQUE multi-tenant en formularios principales |
| 6 | `007_ADMIN_DELETE_POLICES.sql` | Políticas DELETE exclusivas para rol admin |
| 7 | `008_VISTAS_EJECUCION.sql` | Vistas calculadas de avance (tramos y presupuesto) |
| — | `005_USUARIOS.sql` | Plantilla de perfiles de usuario (ajustar UUIDs antes de ejecutar) |
| — | `000_DROP_ALL.sql` | Reset total — elimina todo en cascada (solo para reinstalación) |

**No ejecutar** `000_DROP_ALL.sql` en producción salvo que se quiera reinstalar el esquema completo desde cero.

## Primera instalación

1. Crear un proyecto nuevo en [Supabase](https://supabase.com).
2. Ir a **SQL Editor** → **New query**.
3. Ejecutar los scripts en el orden de la tabla anterior (uno por uno).
4. Verificar que no haya errores antes de continuar al siguiente script.
5. Ajustar `005_USUARIOS.sql` con los UUIDs reales de `auth.users` y ejecutarlo para crear los perfiles iniciales.
6. Configurar el bucket de Storage llamado `Registro_Obra` (las políticas de fotos lo referencian por nombre exacto).

### Verificación rápida

```sql
-- Contar tablas creadas
SELECT count(*) FROM information_schema.tables
WHERE table_schema = 'public';
-- Esperado: 42

-- Verificar que RLS está activo
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND rowsecurity = true;

-- Verificar triggers
SELECT trigger_name, event_object_table FROM information_schema.triggers
WHERE trigger_schema = 'public';
```

## Cómo aplicar parches (migraciones)

Cuando se modifica el esquema después de la instalación inicial:

1. **Agregar columna:** `ALTER TABLE nombre_tabla ADD COLUMN col tipo;`
2. **Nuevo índice:** copiar el patrón de `004_INDICES.sql` y ejecutar directamente.
3. **Nueva política RLS:** usar el patrón de `002_RLS.sql`, ejecutar en SQL Editor.
4. **Cambio en trigger:** recrear la función en `003_FUNCIONES_TRIGGERS.sql` con `CREATE OR REPLACE FUNCTION`.
5. **Nueva constraint UNIQUE:** ver patrón en `006_MULTI_TENANT_UNIQUE.sql` (DROP IF EXISTS + ADD).

Registrar cada parche en el historial del proyecto (`CHANGELOG.md` en la raíz del repo).

## Documentación detallada

| Documento | Contenido |
|-----------|-----------|
| [docs/01-esquema-bd.md](docs/01-esquema-bd.md) | 42 tablas con columnas, tipos, PKs y FKs |
| [docs/02-triggers-y-funciones.md](docs/02-triggers-y-funciones.md) | Todas las funciones y triggers con su lógica |
| [docs/03-politicas-rls.md](docs/03-politicas-rls.md) | Políticas RLS por tabla y rol, matriz de permisos |
