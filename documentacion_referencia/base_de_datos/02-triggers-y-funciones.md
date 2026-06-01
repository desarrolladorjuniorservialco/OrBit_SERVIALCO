# Triggers y Funciones

Inventario completo de funciones PL/pgSQL y triggers del esquema. Todos son `SECURITY DEFINER` salvo las vistas que usan `security_invoker`.

---

## Funciones auxiliares RLS

Definidas en `002_RLS.sql`. Son `STABLE` y se invocan dentro de las políticas RLS.

### `get_rol() → TEXT`

```sql
SELECT perfiles.rol FROM perfiles WHERE id = auth.uid();
```

Devuelve el rol del usuario autenticado. Usada en casi todas las políticas como condición de acceso.

### `get_contrato_id() → TEXT`

```sql
SELECT perfiles.contrato_id FROM perfiles WHERE id = auth.uid();
```

Devuelve el `contrato_id` del usuario autenticado. Usada para aislar datos entre contratos (multi-tenant).

---

## Triggers de sincronización contractual

Definidos en `001_TABLAS.sql`. Se ejecutan **AFTER INSERT/UPDATE/DELETE** en las tablas hijas del contrato y mantienen las columnas denormalizadas en `contratos`.

### `sync_contrato_prorrogas()` — trigger `trg_sync_prorrogas`

**Tabla:** `contratos_prorrogas`  
**Evento:** `AFTER INSERT OR UPDATE OR DELETE`

Recalcula en `contratos`:
- `prorrogas` → COUNT de filas para ese `contrato_id`
- `plazo_actual` → MAX(`fecha_fin`) de todas las prórrogas

```
contratos_prorrogas (INSERT/UPDATE/DELETE)
        ↓
contratos.prorrogas  = COUNT(*)
contratos.plazo_actual = MAX(fecha_fin)
```

### `sync_contrato_adiciones()` — trigger `trg_sync_adiciones`

**Tabla:** `contratos_adiciones`  
**Evento:** `AFTER INSERT OR UPDATE OR DELETE`

Recalcula en `contratos`:
- `adiciones` → COUNT de filas para ese `contrato_id`
- `valor_actual` → valor de la adición más reciente (último `numero`)

---

## Triggers de formularios

Definidos en `003_FUNCIONES_TRIGGERS.sql`. Se aplican a las 6 tablas de formularios principales:
`f01_encuestas`, `f02_infraestructura`, `f03_tss_nodos`, `f04_pruebas_maat`, `f06_enrutamiento`, `f07_instalaciones`.

### `marcar_inmutable()` — trigger `tg_inmutable`

**Evento:** `BEFORE UPDATE`  
**Condición:** siempre evalúa el estado nuevo

Si `NEW.estado = 'APROBADO'`:
- Fija `NEW.inmutable = TRUE`
- Fija `NEW.fecha_encargado = NOW()`

Esto convierte el registro en de solo lectura para el sync y para las políticas RLS de operativos. Una vez marcado `inmutable`, el trigger `marcar_inmutable` no tiene forma de revertirse automáticamente — solo el rol `admin` puede hacerlo con una actualización directa.

### `log_cambio_estado()` — trigger `tg_historial`

**Evento:** `AFTER UPDATE`  
**Condición:** `WHEN (OLD.estado IS DISTINCT FROM NEW.estado)`

Inserta una fila en `historial_estados` con:

| Campo | Valor |
|-------|-------|
| `contrato_id` | `NEW.contrato_id` |
| `registro_id` | `NEW.id` |
| `tabla_origen` | nombre de la tabla (vía `TG_TABLE_NAME`) |
| `estado_anterior` | `OLD.estado` |
| `estado_nuevo` | `NEW.estado` |
| `cambiado_por` | `auth.uid()` o `NEW.creado_por` como fallback |
| `observacion` | `obs_supervision` o `obs_encargado` según el estado nuevo |

### `crear_notificacion()` — trigger `tg_notificacion`

**Evento:** `AFTER INSERT OR UPDATE`  
**Condición:** en UPDATE, solo si el estado cambió

Determina `tipo_notif`:

| Evento | Tipo |
|--------|------|
| INSERT | `'nuevo_registro'` |
| UPDATE → DEVUELTO | `'devuelto'` |
| UPDATE → REVISADO | `'revisado'` |
| UPDATE → APROBADO | `'aprobado'` |

Luego inserta una fila en `notificaciones` por cada perfil activo del mismo `contrato_id`. El destinatario ve la notificación en la app cuando consulta `notificaciones WHERE enviado = FALSE AND destinatario = auth.uid()`.

---

## Trigger especial — anotaciones

### `tg_ag_identity` — función anónima (BEFORE INSERT)

**Tabla:** `anotaciones_generales`  
**Evento:** `BEFORE INSERT`

Llena automáticamente desde el perfil del usuario autenticado (`auth.uid()`):
- `usuario_nombre`
- `usuario_rol`
- `usuario_empresa`
- `contrato_id`

Esto impide que el cliente pueda falsificar la identidad del autor de una anotación. El cliente solo necesita enviar `contenido`; el resto lo rellena el trigger.

---

## Resumen de dependencias

```
001_TABLAS.sql
  └── trg_sync_prorrogas    (requiere tabla contratos)
  └── trg_sync_adiciones    (requiere tabla contratos)

002_RLS.sql
  └── get_rol()             (requiere tabla perfiles)
  └── get_contrato_id()     (requiere tabla perfiles)

003_FUNCIONES_TRIGGERS.sql  (requiere 001_TABLAS.sql)
  └── tg_inmutable          (BEFORE UPDATE en 6 formularios)
  └── tg_historial          (AFTER UPDATE en 6 formularios → INSERT en historial_estados)
  └── tg_notificacion       (AFTER INSERT/UPDATE en 6 formularios → INSERT en notificaciones)
  └── tg_ag_identity        (BEFORE INSERT en anotaciones_generales)
```

**Orden obligatorio de ejecución:** `001 → 002 → 003`
