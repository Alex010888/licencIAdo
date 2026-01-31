/**
 * Dataset del Código de Trabajo de El Salvador (Decreto Legislativo No. 15).
 * Incluye artículos en lenguaje sencillo y preguntas de ejemplo para entrenar
 * la red neuronal (derechos, deberes, marco legal).
 */
export interface ArticuloCodigo {
  id: number
  titulo: string
  contenido: string
  articulo: string
  keywords: string[]
  /** Preguntas tipo que los usuarios hacen; usadas para entrenar el modelo. */
  preguntas: string[]
}

export const articulosCodigoTrabajo: ArticuloCodigo[] = [
  {
    id: 0,
    articulo: 'Orientación general',
    titulo: 'Leyes del trabajador: público y privado',
    contenido:
      'El Código de Trabajo de El Salvador protege a todos los trabajadores: tanto del sector privado (empresas, comercios, etc.) como a quienes trabajan para el Estado, municipalidades e instituciones públicas cuando la relación es laboral. Si no conoces bien tus derechos, aquí te orientamos: tienes derecho a un contrato, a que te paguen a tiempo, a vacaciones, aguinaldo, descanso semanal, y a una indemnización si te despiden sin causa. Puedes preguntarme sobre cualquier tema laboral en lenguaje sencillo.',
    keywords: ['publico', 'privado', 'empleado', 'trabajador', 'derechos', 'asesoria', 'orientacion', 'leyes', 'laboral', 'el salvador', 'informacion'],
    preguntas: ['¿Qué derechos tengo como trabajador?', 'No conozco mis derechos laborales', '¿A quién aplica la ley del trabajo?', '¿Qué debo saber como empleado?'],
  },
  {
    id: 1,
    articulo: 'Art. 1 y 2',
    titulo: '¿A quién aplica la ley?',
    contenido:
      'La ley laboral de El Salvador aplica a ti si eres trabajador del sector privado (cualquier empresa o patrono) o del sector público (Estado, municipalidades, instituciones autónomas) cuando tu relación es de trabajo y no de empleo público nombrado por Ley de Salarios. Es decir: tanto si trabajas en una empresa privada como en una institución pública bajo contrato de trabajo, tienes los mismos derechos básicos: contrato, salario, vacaciones, aguinaldo, indemnización por despido injusto, etc.',
    keywords: ['aplica', 'publico', 'privado', 'estado', 'municipalidad', 'empresa', 'quien', 'cubre'],
    preguntas: ['¿La ley me aplica si trabajo en el gobierno?', '¿A quién cubre el Código de Trabajo?', 'Trabajo en empresa privada ¿me protege la ley?'],
  },
  {
    id: 2,
    articulo: 'Art. 17-18',
    titulo: 'Tu contrato de trabajo',
    contenido:
      'Como trabajador (público o privado) tienes derecho a un contrato de trabajo por escrito. En él debe estar: tu nombre, el del empleador, el trabajo que harás, el salario, el horario y la fecha de inicio. El empleador debe darte una copia y enviar otra a la Dirección General de Trabajo en los primeros 8 días. Si no te dan contrato escrito, puedes reclamarlo; la falta se le imputa al empleador, no a ti.',
    keywords: ['contrato', 'escrito', 'firmar', 'empleador', 'patrono', 'que debe tener', 'copia'],
    preguntas: ['¿Me tienen que dar contrato por escrito?', '¿Qué debe tener mi contrato?', 'No me dieron copia del contrato', '¿Debo firmar contrato?'],
  },
  {
    id: 3,
    articulo: 'Art. 28',
    titulo: 'Período de prueba (primeros 30 días)',
    contenido:
      'Pueden ponerte hasta 30 días de "prueba". En ese tiempo, tú o el empleador pueden terminar la relación sin dar explicaciones. Pero si pasan los 30 días y nadie te despide, el contrato sigue y ya se considera por tiempo indefinido. Es importante: después de la prueba ya no te pueden despedir sin causa ni sin pagarte lo que corresponda.',
    keywords: ['prueba', 'treinta', 'dias', 'primer', 'mes', 'despido', 'prueba laboral'],
    preguntas: ['¿Cuánto dura el período de prueba?', 'Me despidieron en el primer mes', '¿Pueden despedirme en la prueba?', '¿Qué pasa después de 30 días de trabajo?'],
  },
  {
    id: 4,
    articulo: 'Art. 29',
    titulo: 'Qué debe hacer tu empleador por ti',
    contenido:
      'Tu empleador (público o privado) está obligado a: pagarte el salario en la fecha y forma acordadas; pagarte si no trabajas por culpa de él; darte materiales y herramientas necesarias; tratarte con respeto (no maltratarte); darte licencias para trámites legales, familiares graves o comisiones sindicales; tener asientos donde sea posible; pagar gastos si te mandan a otro lugar por trabajo; cumplir el reglamento interno. Si no cumple, puedes reclamar.',
    keywords: ['obligaciones', 'empleador', 'patrono', 'debe', 'pagar', 'herramientas', 'licencia', 'respeto'],
    preguntas: ['¿Qué debe hacer mi jefe por mí?', 'Obligaciones del patrono', '¿Me deben dar herramientas?', '¿Puedo pedir licencia?'],
  },
  {
    id: 5,
    articulo: 'Art. 30',
    titulo: 'Qué no puede hacer tu empleador',
    contenido:
      'Por ley, tu empleador no puede: obligarte a comprar en un lugar determinado; pedirte dinero para darte el trabajo; presionarte por tus ideas políticas o religiosas; impedirte o castigarte por formar parte de un sindicato; retener tus herramientas o cosas personales; pagarte con fichas o vales en lugar de dinero; bajar tu salario sin causa legal; discriminar por raza, sexo, religión u origen. Si hace algo de esto, estás en tu derecho de reclamar.',
    keywords: ['prohibido', 'no puede', 'discriminar', 'retencion', 'fichas', 'vale', 'bajar salario'],
    preguntas: ['¿Me pueden bajar el salario?', 'Me pagan con vales ¿es legal?', '¿Pueden discriminarme?', 'Prohibiciones del empleador'],
  },
  {
    id: 6,
    articulo: 'Art. 36-37',
    titulo: 'Cuándo se puede suspender tu contrato',
    contenido:
      'Tu contrato puede suspenderse (sin que termine) por causas como: fuerza mayor (desastre, falta de materia prima, etc.); muerte o incapacidad del empleador; huelga o paro legal; tu incapacidad temporal (enfermedad o accidente); detención; descanso de maternidad; servicio militar; o porque la empresa reduzca actividades con autorización. Durante la suspensión no trabajas ni te pagan, pero la relación no se termina. Al volver la causa, te reintegras.',
    keywords: ['suspension', 'suspender', 'fuerza mayor', 'huelga', 'incapacidad', 'maternidad', 'paro'],
    preguntas: ['¿Cuándo pueden suspender mi contrato?', 'Me suspendieron sin sueldo', '¿Qué es suspensión del contrato?', 'Paro de la empresa ¿qué pasa?'],
  },
  {
    id: 7,
    articulo: 'Art. 48-50',
    titulo: 'Cuándo pueden despedirte "sin responsabilidad"',
    contenido:
      'El empleador puede terminar el contrato sin pagarte indemnización cuando hay una causa justa: por ejemplo, si engañaste con certificados falsos, negligencia reiterada, pérdida de confianza (en cargos de dirección), revelar secretos de la empresa, actos graves de inmoralidad o faltas. También termina sin responsabilidad de nadie si se cumple el plazo del contrato, muerte del trabajador, cierre del negocio, fuerza mayor o quiebra. Si te despiden y no te explican una causa de estas, puedes reclamar indemnización.',
    keywords: ['terminacion', 'causa', 'justa', 'sin responsabilidad', 'plazo', 'cuando pueden'],
    preguntas: ['¿Cuándo me pueden despedir sin indemnización?', 'Causas justas de despido', '¿Me pueden correr sin pagar?', 'Despido con causa justa'],
  },
  {
    id: 8,
    articulo: 'Art. 53',
    titulo: 'Cuándo tú puedes irte y exigir indemnización',
    contenido:
      'Como trabajador puedes dar por terminado el contrato y exigir que te paguen como si te hubieran despedido injustamente cuando: te bajan el salario sin causa; te bajan de puesto o te cambian a algo muy distinto; te engañaron al contratarte; hay maltrato o actos contra tu dignidad; ponen en riesgo tu vida o salud; no cumplen grave y reiteradamente con la ley. En esos casos tienes derecho a la misma indemnización que por despido sin causa.',
    keywords: ['renuncia', 'irme', 'salir', 'indemnizacion', 'maltrato', 'bajar salario', 'peligro'],
    preguntas: ['¿Puedo renunciar y que me paguen indemnización?', 'Me maltratan ¿me puedo ir con pago?', 'Bajaron mi salario ¿qué hago?', 'Renuncia con derecho a indemnización'],
  },
  {
    id: 9,
    articulo: 'Art. 55-59',
    titulo: 'Despido sin causa: ¿cuánto te corresponde?',
    contenido:
      'Si te despiden sin causa justificada, la ley presume que el despido es injusto. Tienes derecho a una indemnización: 30 días de salario por cada año trabajado (mínimo 15 días de salario). Para el cálculo no se toma un salario mayor a 4 veces el salario mínimo diario. Si tenías contrato a plazo y te despiden antes, te corresponde lo que faltaba hasta que venciera el contrato. Es un derecho tanto para trabajadores del sector público como privado cuando les aplica el Código de Trabajo.',
    keywords: ['despido', 'indemnizacion', 'despedido', 'sin causa', 'cuanto', 'liquidacion', 'prestaciones', 'me corresponde'],
    preguntas: ['¿Cuánto me corresponde si me despiden?', 'Me despidieron sin causa', 'Liquidación por despido injusto', '¿Cómo calculan la indemnización?'],
  },
  {
    id: 10,
    articulo: 'Art. 119-120',
    titulo: 'Tu salario: qué es y cómo te lo deben pagar',
    contenido:
      'Tu salario es todo lo que te paga el empleador por tu trabajo: sueldo base, horas extras, bonificaciones habituales, participación en utilidades, etc. Debe pagarse en dinero (moneda de curso legal), no con fichas ni vales. Si no te pagan a tiempo o te quitan parte del salario sin causa, puedes reclamar ante el Ministerio de Trabajo o un juzgado de trabajo.',
    keywords: ['salario', 'sueldo', 'pago', 'cuanto', 'dinero', 'bonificacion', 'me deben'],
    preguntas: ['¿Cómo me deben pagar el salario?', 'No me pagan a tiempo', '¿Qué es el salario según la ley?', 'Me deben dinero del trabajo'],
  },
  {
    id: 11,
    articulo: 'Art. 161-168',
    titulo: 'Horas de trabajo (jornada)',
    contenido:
      'Como trabajador no puedes estar obligado a trabajar más de 8 horas al día ni más de 44 horas a la semana (jornada ordinaria). Si te piden trabajar más, son horas extras: se pagan con un recargo (25% en día, 50% en noche). Los menores de 16 años no pueden trabajar más de 6 horas diarias. Si te exigen más horas sin pagarte extra, no es legal.',
    keywords: ['jornada', 'horas', 'horario', 'extra', 'extraordinario', 'nocturno', 'cuantas horas'],
    preguntas: ['¿Cuántas horas puedo trabajar al día?', 'Horas extras ¿me las pagan?', 'Jornada máxima de trabajo', '¿Cuántas horas a la semana?'],
  },
  {
    id: 12,
    articulo: 'Art. 177-178',
    titulo: 'Descanso semanal',
    contenido:
      'Tienes derecho a un día de descanso a la semana (24 horas seguidas, normalmente el domingo), y ese día te lo deben pagar. Si te hacen trabajar ese día, te deben pagar doble o darte otro día de descanso. Es un derecho básico para todos los trabajadores (públicos y privados).',
    keywords: ['descanso', 'semanal', 'domingo', 'dia', 'libre', 'remunerado', 'descansar'],
    preguntas: ['¿Tengo derecho a un día libre a la semana?', '¿Me pagan el día de descanso?', 'Trabajo los domingos ¿qué me corresponde?', 'Descanso semanal remunerado'],
  },
  {
    id: 13,
    articulo: 'Art. 177-178',
    titulo: 'Vacaciones',
    contenido:
      'Después de un año de trabajo continuo tienes derecho a 15 días hábiles de vacaciones pagadas. Te los pagan con tu salario normal más un 30% adicional. Debes disfrutarlos en el año siguiente. Si te despiden antes de darte las vacaciones, te deben pagar lo correspondiente.',
    keywords: ['vacaciones', 'vacacion', 'quince', 'dias', 'descanso', 'anual', 'remunerado'],
    preguntas: ['¿Cuántos días de vacaciones me corresponden?', 'Vacaciones anuales', '¿Me pagan las vacaciones?', 'Derecho a vacaciones'],
  },
  {
    id: 14,
    articulo: 'Art. 196-198',
    titulo: 'Aguinaldo',
    contenido:
      'Tienes derecho a aguinaldo cada año. Se paga en la segunda quincena de diciembre. El monto es proporcional a los meses que hayas trabajado en el año: si trabajaste todo el año, son al menos 15 días de salario. En el sector privado puede ser más por convenio. Si te despiden antes de diciembre, te deben pagar la parte proporcional del aguinaldo.',
    keywords: ['aguinaldo', 'diciembre', 'navidad', 'quince dias', 'proporcional', 'bonificacion'],
    preguntas: ['¿Cuándo pagan el aguinaldo?', '¿Cuánto me corresponde de aguinaldo?', 'Aguinaldo proporcional', 'Me despidieron antes de diciembre ¿aguinaldo?'],
  },
  {
    id: 15,
    articulo: 'Art. 110-113',
    titulo: 'Mujeres embarazadas',
    contenido:
      'Si estás embarazada, tu empleador no puede asignarte trabajos que requieran esfuerzo físico incompatible con tu estado. Desde que empieza el embarazo hasta que termina tu descanso postnatal, no te pueden despedir por el embarazo; si te despiden, el despido no tiene efecto hasta después de ese descanso. Es una protección especial para las trabajadoras.',
    keywords: ['mujer', 'embarazo', 'maternidad', 'despido', 'prohibido', 'postnatal', 'prenatal'],
    preguntas: ['¿Me pueden despedir estando embarazada?', 'Derechos de la mujer embarazada', 'Protección por maternidad', 'Despido durante embarazo'],
  },
  {
    id: 16,
    articulo: 'Art. 114-117',
    titulo: 'Trabajo de menores',
    contenido:
      'Los menores de 14 años y quienes sigan en enseñanza obligatoria no pueden trabajar. A partir de 12 años solo en trabajos muy ligeros que no afecten salud ni escuela. Los menores de 16 años no pueden trabajar más de 6 horas diarias; los menores de 18 no pueden trabajar de noche ni en labores peligrosas o insalubres. Si eres padre o madre, es importante conocer estos límites.',
    keywords: ['menor', 'edad', 'niño', 'adolescente', 'jornada', 'prohibido', 'escolar'],
    preguntas: ['¿Desde qué edad puede trabajar un menor?', 'Horas de trabajo para menores', '¿Pueden trabajar niños?', 'Trabajo infantil en El Salvador'],
  },
  {
    id: 17,
    articulo: 'Art. 76-83',
    titulo: 'Trabajo doméstico (empleada del hogar)',
    contenido:
      'Si trabajas en una casa (limpieza, cuidado, cocina, etc.) sin que el empleador tenga negocio con eso, eres trabajadora o trabajador doméstico. Tienes derecho a descanso mínimo de 12 horas al día (10 de noche) y al menos un día libre remunerado por semana (que se puede acumular hasta 3). Los primeros 30 días pueden ser de prueba. Tu empleador no puede pagarte menos de lo que marque la ley.',
    keywords: ['domestico', 'empleada', 'hogar', 'casa', 'servicio', 'domestica', 'empleado'],
    preguntas: ['Derechos de empleada del hogar', 'Trabajo doméstico ¿qué me corresponde?', 'Soy empleada de casa', '¿Cuánto descanso tiene una empleada doméstica?'],
  },
  {
    id: 18,
    articulo: 'Libro Segundo',
    titulo: 'Sindicatos (asociarse con otros trabajadores)',
    contenido:
      'Tienes derecho a asociarte libremente con otros trabajadores y formar un sindicato. Tu empleador no puede discriminarte ni tomar represalias por estar en un sindicato. Los sindicatos pueden celebrar convenios colectivos para mejorar condiciones. Si no conoces estos derechos, es importante saber que la ley te protege si quieres organizarte.',
    keywords: ['sindicato', 'union', 'asociacion', 'colectivo', 'convenio', 'derecho', 'organizar'],
    preguntas: ['¿Puedo formar parte de un sindicato?', 'Derecho a sindicalizarme', '¿Me pueden despedir por estar en sindicato?', 'Convenios colectivos'],
  },
  {
    id: 19,
    articulo: 'Art. 33-34',
    titulo: 'Si paran la empresa (fuerza mayor)',
    contenido:
      'Si por fuerza mayor (desastre, falta de materia prima, etc.) la empresa para y no trabajas, depende de quién sea la culpa: si es del empleador, te debe pagar el 100% del salario de esos días; si no es su culpa, te debe pagar al menos el 50% durante los primeros 3 días. Si reducen tu jornada por fuerza mayor por culpa del empleador, te deben pagar también el tiempo que no trabajaste.',
    keywords: ['fuerza mayor', 'interrupcion', 'paro', 'reduccion', 'jornada', 'caso fortuito', 'pararon'],
    preguntas: ['Pararon la empresa ¿me pagan?', 'Fuerza mayor ¿qué me corresponde?', 'Redujeron mi jornada por paro', '¿Me pagan si la empresa para?'],
  },
]
