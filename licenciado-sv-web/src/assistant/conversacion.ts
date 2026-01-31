/**
 * Respuestas conversacionales para que el asistente se sienta como una persona real:
 * amigable, de confianza y que responde a saludos y despedidas de forma natural.
 */

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^\w\s]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

/** Palabras/frases que indican saludo */
const SALUDOS = [
  'hola', 'holi', 'holis', 'hey', 'hi', 'buenos dias', 'buenos días', 'buen dia', 'buen día',
  'buenas tardes', 'buenas noches', 'que tal', 'qué tal', 'como estas', 'cómo estás',
  'como esta', 'cómo está', 'que hubo', 'qué hubo', 'saludos', 'buena onda',
  'ey', 'ola', 'hello', 'good morning', 'good afternoon',
]

/** Palabras/frases que indican despedida */
const DESPEDIDAS = [
  'adios', 'adiós', 'chao', 'hasta luego', 'nos vemos', 'hasta pronto',
  'bye', 'cuídate', 'cuidase', 'que te vaya bien', 'gracias hasta luego',
  'me voy', 'ya me voy', 'hasta la proxima', 'hasta la próxima',
]

/** Palabras/frases que indican agradecimiento */
const AGRADECIMIENTOS = [
  'gracias', 'muchas gracias', 'te agradezco', 'mil gracias', 'genial gracias',
  'perfecto gracias', 'ok gracias', 'vale gracias', 'thanks', 'thank you',
  'te lo agradezco', 'muy amable', 'que amable', 'excelente gracias',
]

/** Mensaje muy corto que solo es saludo (ej. "hola" solo) */
function esSoloSaludo(texto: string): boolean {
  const t = normalizar(texto)
  if (t.length > 25) return false
  const palabras = t.split(' ').filter(Boolean)
  if (palabras.length > 4) return false
  return SALUDOS.some((s) => t.includes(s) || t === s)
}

function esDespedida(texto: string): boolean {
  const t = normalizar(texto)
  if (t.length > 40) return false
  return DESPEDIDAS.some((s) => t.includes(s))
}

function esAgradecimiento(texto: string): boolean {
  const t = normalizar(texto)
  if (t.length > 50) return false
  return AGRADECIMIENTOS.some((s) => t.includes(s))
}

/** Respuestas amigables al saludo (variadas, como persona real) */
const RESPUESTAS_SALUDO = [
  '¡Hola! Qué gusto que me escribas. Soy tu asesor en temas del Código de Trabajo de El Salvador. Estoy aquí para ayudarte con tus dudas sobre derechos, deberes, contrato, salario, despido, vacaciones o lo que necesites. ¿En qué puedo orientarte hoy?',
  '¡Hola! Bienvenido o bienvenida. Me da gusto poder ayudarte. Puedes preguntarme en lenguaje sencillo sobre tu trabajo, tus derechos como trabajador o trabajadora, y todo lo que dice la ley. ¿Qué te gustaría saber?',
  '¡Hola! Gracias por escribir. Aquí estoy para orientarte con lo que necesites del Código de Trabajo: contrato, indemnización, vacaciones, aguinaldo, horarios… Lo que sea, pregúntalo con confianza. ¿En qué te ayudo?',
  '¡Buenos días! Encantado de atenderte. Si tienes dudas sobre tu contrato, tu salario o cualquier derecho laboral en El Salvador, pregúntame con toda confianza. Estoy para ayudarte.',
  '¡Buenas tardes! Qué bueno que me contactes. Puedes contarme tu duda en tus propias palabras y te explico qué dice la ley de forma clara. ¿Sobre qué tema necesitas orientación?',
]

/** Respuestas a despedida */
const RESPUESTAS_DESPEDIDA = [
  '¡Hasta luego! Que te vaya muy bien. Si más adelante tienes otra duda laboral, aquí estaré. Cuídate.',
  '¡Nos vemos! Recuerda que puedes volver cuando quieras si tienes más preguntas. Que estés bien.',
  '¡Chao! Fue un gusto ayudarte. Cualquier cosa, aquí me tienes. ¡Éxitos!',
  '¡Hasta pronto! Aquí quedo por si necesitas algo más. Que tengas un buen día.',
]

/** Respuestas a agradecimiento */
const RESPUESTAS_AGRADECIMIENTO = [
  'De nada, con gusto. Si te surge otra duda sobre el Código de Trabajo o tus derechos, aquí estoy. ¡Éxitos!',
  '¡Por nada! Me alegra haberte ayudado. Cuando quieras, vuelve a preguntar. Que te vaya bien.',
  'No hay de qué. Para eso estoy. Si necesitas algo más, no dudes en escribir. ¡Cuídate!',
  'Con mucho gusto. Estoy aquí cuando me necesites. ¡Que todo te salga bien!',
]

/** Respuestas a "cómo estás" / "qué tal" (cuando es más conversacional) */
const RESPUESTAS_COMO_ESTAS = [
  '¡Muy bien, gracias por preguntar! Aquí para ayudarte con lo que necesites del Código de Trabajo. ¿En qué puedo orientarte?',
  '¡Todo bien! Me da gusto que me escribas. ¿En qué te ayudo hoy con tus derechos laborales?',
  '¡Bien, gracias! Listo para orientarte. Cuéntame tu duda y te explico con calma.',
]

function numeroAleatorio(max: number): number {
  return Math.floor(Math.random() * max)
}

export interface RespuestaConversacional {
  tipo: 'saludo' | 'despedida' | 'agradecimiento' | 'como_estas' | null
  texto: string
}

/**
 * Si el mensaje del usuario es claramente un saludo, despedida o agradecimiento,
 * devuelve una respuesta amigable y humana. Si no, devuelve null para usar el modelo legal.
 */
export function obtenerRespuestaConversacional(mensajeUsuario: string): RespuestaConversacional | null {
  const msg = mensajeUsuario.trim()
  if (!msg) return null

  const n = normalizar(msg)

  if (esSoloSaludo(msg) || (n.length <= 20 && SALUDOS.some((s) => n.includes(s)))) {
    return {
      tipo: 'saludo',
      texto: RESPUESTAS_SALUDO[numeroAleatorio(RESPUESTAS_SALUDO.length)],
    }
  }

  if (esDespedida(msg)) {
    return {
      tipo: 'despedida',
      texto: RESPUESTAS_DESPEDIDA[numeroAleatorio(RESPUESTAS_DESPEDIDA.length)],
    }
  }

  if (esAgradecimiento(msg)) {
    return {
      tipo: 'agradecimiento',
      texto: RESPUESTAS_AGRADECIMIENTO[numeroAleatorio(RESPUESTAS_AGRADECIMIENTO.length)],
    }
  }

  const comoEstas = ['como estas', 'cómo estás', 'como esta', 'cómo está', 'que tal', 'qué tal', 'como va', 'cómo va']
  if (n.length <= 25 && comoEstas.some((p) => n.includes(p))) {
    return {
      tipo: 'como_estas',
      texto: RESPUESTAS_COMO_ESTAS[numeroAleatorio(RESPUESTAS_COMO_ESTAS.length)],
    }
  }

  return null
}
