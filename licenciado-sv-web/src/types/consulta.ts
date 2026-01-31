export type TipoUsuario = 'empleado' | 'empleador' | 'consulta_general'
export type TipoContratoAmbito = 'individual' | 'colectivo'
export type TipoContratoSector = 'publico' | 'privado'
export type TipoProyecto = 'indefinido' | 'tiempo_determinado'

export interface ConsultaFormData {
  tipoUsuario: TipoUsuario
  tipoContratoAmbito: TipoContratoAmbito
  tipoContratoSector: TipoContratoSector
  tipoProyecto: TipoProyecto
  archivos: File[]
}

export interface ResultadoAnalisis {
  tipoContrato: string
  tipoProyecto: string
  cumplimiento: { articulo: string; porcentaje: number; estado: string }[]
  normativa: string[]
  beneficios: string[]
  obligaciones: string[]
  responsabilidades: string[]
  riesgos: string[]
  cumplimientoGlobal: number
}
