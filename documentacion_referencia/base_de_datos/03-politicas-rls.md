# Políticas RLS

Row Level Security activo en todas las tablas públicas. Dos funciones auxiliares son la base de todas las políticas:

- `get_rol()` → devuelve `perfiles.rol` del usuario autenticado
- `get_contrato_id()` → devuelve `perfiles.contrato_id` del usuario autenticado

El rol `service_role` (usado por el sync Python) tiene política `TRUE/TRUE` en todas las tablas — acceso irrestricto.

---

## Matriz de permisos por tabla y rol

`S` = SELECT · `I` = INSERT · `U` = UPDATE · `D` = DELETE · `—` = sin acceso

| Tabla | operativo | supervisión | encargado | visualizador | admin |
|-------|-----------|-------------|-----------|--------------|-------|
| **perfiles** | S (propio), I (propio) | S, U (propio) | S, U (propio) | S (propio) | S I U D |
| **contratos** | S | S | S | S | S I U D |
| **contratos_prorrogas** | S | S | S | S | S I U D |
| **contratos_adiciones** | S | S | S | S | S I U D |
| **f01_encuestas** | S I U (BORRADOR/DEVUELTO) | S U (→REVISADO/DEVUELTO) | S U (REVISADO→APROBADO/DEVUELTO) | S | S U D |
| **f02_infraestructura** | S I U (BORRADOR/DEVUELTO) | S U (→REVISADO/DEVUELTO) | S U (REVISADO→APROBADO/DEVUELTO) | S | S U D |
| **f03_tss_nodos** | S I U (BORRADOR/DEVUELTO) | S U (→REVISADO/DEVUELTO) | S U (REVISADO→APROBADO/DEVUELTO) | S | S U D |
| **f04_pruebas_maat** | S I U (BORRADOR/DEVUELTO) | S U (→REVISADO/DEVUELTO) | S U (REVISADO→APROBADO/DEVUELTO) | S | S U D |
| **f06_enrutamiento** | S I U (BORRADOR/DEVUELTO) | S U (→REVISADO/DEVUELTO) | S U (REVISADO→APROBADO/DEVUELTO) | S | S U D |
| **f07_instalaciones** | S I U (BORRADOR/DEVUELTO) | S U (→REVISADO/DEVUELTO) | S U (REVISADO→APROBADO/DEVUELTO) | S | S U D |
| **f0X_firmas / equipos / contacto / detalles** | S | S | S | S | S |
| **f0X_registro_fotografico** | S | S | S | S | S |
| **novedades** | S I | S | S | S | S |
| **historial_estados** | — | S I | S I | S | S I |
| **cierres_semanales** | — | S | S I | S | S I |
| **cierre_registros** | — | S | S I | S | S I |
| **notificaciones** | S (propias) | S (propias) | S (propias) | S (propias) | S |
| **proyectos / tramos_aux_* / presupuesto_aux_*** | S | S | S | S | S |
| **tramos_bd** | S | S U | S | S | S U |
| **tramos_bd_historial** | S | S I | S | S | S I |
| **presupuesto_bd** | S | S | S | S | S |
| **bd_departamentos / bd_municipios / bd_veredas** | S | S | S | S | S |
| **anotaciones_generales** | S I | S I | S I | S I | S I D |
| **correspondencia** | S | S I U | S I U | S | S I U D |
| **Storage `Registro_Obra`** | S (propio contrato) | S (propio contrato) | S (propio contrato) | S (propio contrato) | — |

---

## Detalle por tabla

### `perfiles`

| Política | Rol | Operación | Condición |
|----------|-----|-----------|-----------|
| `usuario_lee_su_perfil` | todos | SELECT | `id = auth.uid()` |
| `admin_lee_perfiles` | admin | SELECT | `get_rol() = 'admin'` |
| `usuario_inserta_perfil` | todos | INSERT | `id = auth.uid()` |
| `usuario_actualiza_su_perfil` | todos | UPDATE | `id = auth.uid()` y rol no cambia |
| `admin_gestiona_perfiles` | admin | ALL | `get_rol() = 'admin'` |

### `contratos` / `contratos_prorrogas` / `contratos_adiciones`

| Política | Rol | Operación | Condición |
|----------|-----|-----------|-----------|
| `todos_leen_contratos` | todos | SELECT | `id = get_contrato_id()` |
| `admin_escribe_contratos` | admin | ALL | `get_rol() = 'admin'` |
| `service_contratos` | service_role | ALL | TRUE |

### Formularios principales (F01–F07)

El mismo patrón de 8 políticas se replica en los 6 formularios.

**operativo:**
- INSERT: `get_rol() = 'operativo'`
- SELECT: `get_rol() = 'operativo' AND contrato_id = get_contrato_id()`
- UPDATE: `creado_por = auth.uid() AND estado IN ('BORRADOR','DEVUELTO') AND inmutable = FALSE`

**supervisión (nivel 1 de aprobación):**
- SELECT: `get_rol() = 'supervisión' AND contrato_id = get_contrato_id()`
- UPDATE USING: `estado IN ('BORRADOR','DEVUELTO')`
- UPDATE WITH CHECK: `estado IN ('REVISADO','DEVUELTO')`

**encargado (nivel 2 de aprobación):**
- SELECT: `get_rol() = 'encargado' AND contrato_id = get_contrato_id()`
- UPDATE USING: `estado = 'REVISADO'`
- UPDATE WITH CHECK: `estado IN ('APROBADO','DEVUELTO')`

**visualizador:**
- SELECT solo: `get_rol() = 'visualizador' AND contrato_id = get_contrato_id()`

**admin:**
- SELECT: `get_rol() = 'admin' AND contrato_id = get_contrato_id()`
- UPDATE: `get_rol() = 'admin' AND contrato_id = get_contrato_id() AND inmutable = FALSE`
- DELETE: `EXISTS (SELECT 1 FROM perfiles WHERE id = auth.uid() AND rol = 'admin')`

**service_role:**
- ALL: TRUE / TRUE

### Tablas hijas de formularios

`f01_firmas`, `f01_registro_fotografico`, `f02_equipos`, `f02_registro_fotografico`, `f03_contacto_sitio`, `f03_registro_fotografico`, `f04_maat_detalles`, `f06_detalle_empalmes`, `f07_registro_fotografico`

Sólo dos políticas:
- `{tabla}_select`: `contrato_id = get_contrato_id()`
- `{tabla}_service`: service_role ALL

### `historial_estados`

| Política | Rol | Operación | Condición |
|----------|-----|-----------|-----------|
| `ver_historial` | supervisión, encargado, visualizador, admin | SELECT | `get_rol() IN (...) AND contrato_id = get_contrato_id()` |
| `insertar_historial_supervision` | supervisión | INSERT | `get_rol() = 'supervisión'` |
| `insertar_historial_encargado` | encargado | INSERT | `get_rol() = 'encargado'` |
| `insertar_historial_admin` | admin | INSERT | `get_rol() = 'admin'` |
| `insertar_historial_service` | service_role | ALL | TRUE |

### `notificaciones`

Cada usuario solo ve las dirigidas a él:
- SELECT: `destinatario = auth.uid() AND contrato_id = get_contrato_id()`
- Índice parcial `WHERE enviado = FALSE` para queries de bandeja de entrada.

### `tramos_bd`

Solo supervisión y admin pueden actualizar (`meta_fisica_ejec`):
- SELECT: `contrato_id = get_contrato_id()`
- UPDATE: `get_rol() IN ('supervisión','admin') AND contrato_id = get_contrato_id()`

### `anotaciones_generales`

Cualquier usuario autenticado puede leer e insertar anotaciones del mismo contrato. El trigger `tg_ag_identity` rellena la identidad automáticamente — el cliente no puede suplantar a otro usuario.

### Storage — bucket `Registro_Obra`

```sql
-- SELECT
bucket_id = 'Registro_Obra'
AND (storage.foldername(name))[1] = get_contrato_id()
```

Las fotos están organizadas como `Registro_Obra/{contrato_id}/{record_id}/{filename}`. La política garantiza que cada contrato solo ve sus propias fotos.

---

## Notas importantes

- **`inmutable = TRUE`** bloquea el UPDATE para todos los roles excepto admin. Lo activa automáticamente el trigger `tg_inmutable` cuando `estado = 'APROBADO'`.
- **service_role** siempre tiene acceso irrestricto — es el rol que usa el sync Python. Nunca exponer la `SUPABASE_KEY` (service_role) al cliente.
- Las políticas de DELETE en formularios solo existen en `007_ADMIN_DELETE_POLICES.sql` (admin) y no se definen para otros roles.
