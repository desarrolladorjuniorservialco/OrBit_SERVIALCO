// Types definition for OrBit database schema

export type UserRole =
  | "operativo"
  | "supervisión"
  | "encargado"
  | "visualizador"
  | "admin";

export type FormStatus = "BORRADOR" | "REVISADO" | "APROBADO" | "DEVUELTO";

export interface Perfil {
  id: string; // UUID de auth.users
  nombre: string;
  rol: UserRole;
  empresa: string;
  contrato_id: string;
  creado_en?: string;
}

export interface Contrato {
  id: string; // Identificador único
  nombre: string;
  cliente: string;
  plazo_inicial: string; // Date
  plazo_actual: string; // Date (calculado por trigger)
  valor_inicial: number;
  valor_actual: number; // Calculado por trigger
  prorrogas: number; // Count (calculado por trigger)
  adiciones: number; // Count (calculado por trigger)
  creado_en?: string;
}

export interface ContratoProrroga {
  id: string;
  contrato_id: string;
  numero: number;
  fecha_fin: string;
  observaciones?: string;
  creado_en?: string;
}

export interface ContratoAdicion {
  id: string;
  contrato_id: string;
  numero: number;
  valor: number;
  observaciones?: string;
  creado_en?: string;
}

// Interfaz base común para todos los formularios principales F01–F07
export interface FormularioBase {
  id: string;
  contrato_id: string;
  folio: string; // Clave de agrupación principal
  estado: FormStatus;
  inmutable: boolean;
  creado_por: string; // UUID del perfil
  creado_en: string;
  fecha_encargado?: string; // Estampado al ser aprobado
  obs_supervision?: string; // Comentarios de aprobación Nivel 1
  obs_encargado?: string; // Comentarios de aprobación Nivel 2
}

// F01: Encuestas de viabilidad social/técnica
export interface FormularioF01 extends FormularioBase {
  tramo_via: string;
  propietario: string;
  contacto: string;
  viabilidad_tecnica: boolean;
  viabilidad_social: boolean;
  observaciones_campo?: string;
}

// F02: Levantamiento de Infraestructura
export interface FormularioF02 extends FormularioBase {
  zona: string;
  direccion: string;
  tipo_poste?: string;
  altura_poste?: number;
  canalizacion_existente: boolean;
  estado_infraestructura: string;
}

// F03: TSS Nodos (Technical Site Survey)
export interface FormularioF03 extends FormularioBase {
  nombre_sitio: string;
  tipo_sitio: string; // GreenField, RoofTop, Nodo Central
  coordenadas_gps: string;
  viabilidad_electrica: boolean;
  espacio_disponible: boolean;
  altura_torre_requerida?: number;
}

// F04: Pruebas MAAT (Malla a Tierra / Puesta a Tierra)
export interface FormularioF04 extends FormularioBase {
  sitio_id: string;
  resistencia_ohm: number; // Valor principal
  calibracion_telurometro: string;
  suelo_tipo: string; // Orgánico, Arcilloso, Rocoso
  aprobado_maat: boolean;
}

// F06: Enrutamiento de Fibra Óptica
export interface FormularioF06 extends FormularioBase {
  segmento: string;
  origen_nodo: string;
  destino_nodo: string;
  hilos_cantidad: number;
  tipo_tendido: "AÉREO" | "CANALIZADO" | "SUBTERRÁNEO";
  longitud_m: number;
}

// F07: Instalación de Equipamiento
export interface FormularioF07 extends FormularioBase {
  sitio_id: string;
  gabinete_modelo?: string;
  equipos_instalados: string[]; // Antenas, Routers, Rectificadores
  energizado: boolean;
  pruebas_conectividad: boolean;
}

// Tablas secundarias / Hijas de los formularios
export interface FotoRegistro {
  id: string;
  contrato_id: string;
  folio: string; // Vincula a F01–F07
  foto_url: string; // URL en Google Drive
  observaciones?: string;
  creado_en?: string;
}

export interface FirmaRegistro {
  id: string;
  contrato_id: string;
  folio: string;
  nombre_firmante: string;
  documento_firmante: string;
  firma_url: string;
  creado_en?: string;
}

export interface DetalleEmpalmeF06 {
  id: string;
  folio: string;
  hilo_numero: number;
  atenuacion_db: number;
  fusionador_nombre: string;
  creado_en?: string;
}

export interface HistorialEstado {
  id: string;
  contrato_id: string;
  registro_id: string;
  tabla_origen: string;
  estado_anterior: string;
  estado_nuevo: string;
  cambiado_por: string; // UUID perfil
  observacion?: string;
  creado_en: string;
}

export interface Notificacion {
  id: string;
  contrato_id: string;
  destinatario: string; // UUID perfil
  tipo: "nuevo_registro" | "devuelto" | "revisado" | "aprobado";
  mensaje: string;
  leido: boolean;
  creado_en: string;
}

export interface AnotacionGeneral {
  id: string;
  contrato_id: string;
  contenido: string;
  usuario_nombre: string;
  usuario_rol: UserRole;
  usuario_empresa: string;
  creado_en: string;
}
