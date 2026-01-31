import type { ResultadoAnalisis } from '@/types/consulta'

function labelAmbito(a: string) {
  return a === 'individual' ? 'Individual' : 'Colectivo'
}
function labelSector(s: string) {
  return s === 'publico' ? 'Público' : 'Privado'
}

export function getSimulatedResult(
  tipoContratoAmbito: string,
  tipoContratoSector: string,
  tipoProyecto: string
): ResultadoAnalisis {
  return {
    tipoContrato: `Contrato ${labelAmbito(tipoContratoAmbito)} - Sector ${labelSector(tipoContratoSector)}`,
    tipoProyecto: tipoProyecto === 'indefinido' ? 'Indefinido' : 'Tiempo Determinado',
    cumplimiento: [
      { articulo: 'Art. 17-23 Código de Trabajo (Contrato individual)', porcentaje: 92, estado: 'Cumple' },
      { articulo: 'Art. 268 Código de Trabajo', porcentaje: 88, estado: 'Cumple' },
      { articulo: 'Art. 275 Código de Trabajo', porcentaje: 85, estado: 'Cumple' },
      { articulo: 'Art. 277 Código de Trabajo', porcentaje: 78, estado: 'Revisar' },
    ],
    normativa: [
      'Constitución de la República de El Salvador',
      'Código de Trabajo (Decreto Legislativo No. 15)',
      'Ley de Servicio Civil',
      'Reglamento General de la Ley de Servicio Civil',
      'Convenios internacionales ratificados (OIT)',
    ],
    beneficios: [
      'Derecho a vacaciones anuales remuneradas (15 días hábiles).',
      'Aguinaldo proporcional según tiempo laborado.',
      'Descanso semanal remunerado (24 horas).',
      'Indemnización por despido sin causa justificada (30 días por año, mínimo 15 días).',
      'Jornada máxima 8h diarias / 44h semanales con pago de horas extras.',
    ],
    obligaciones: [
      'Constancia del contrato por escrito en tres ejemplares (Art. 18).',
      'Registro ante Dirección General de Trabajo en 8 días (Art. 18).',
      'Contenido mínimo: identificación, labor, plazo, salario, horario, lugar de pago (Art. 23).',
      'Respeto al salario mínimo y forma de pago en moneda de curso legal.',
    ],
    responsabilidades: [
      'Patrono: pagar salario a tiempo, proporcionar herramientas, no discriminar, cumplir reglamento interno.',
      'Trabajador: desempeñar la labor convenida, guardar reserva de secretos de empresa, obedecer instrucciones legítimas.',
      'Ambas partes: cumplir las fuentes de obligaciones laborales (Código, reglamentos, convenciones colectivas).',
    ],
    riesgos: [
      'Cláusula de confidencialidad excesiva que limite derechos del trabajador.',
      'Falta de especificación del puesto o de la duración del contrato cuando es a plazo.',
      'Salario por debajo del mínimo o no contemplado pago de horas extras.',
    ],
    cumplimientoGlobal: 86,
  }
}
