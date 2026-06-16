// =========================================================================
// DATASET ESTRATÉGICO MUNICIPAL
// =========================================================================
const datasetEdomex = {
   "Ecatepec de Morelos": {
    itm: 83.4, nivel: "Crítica",
    violencia: "Nivel de inseguridad crítico en transporte público, extorsión comercial y robo con violencia cotidiana extrema.",
    conflictos: "Crisis hídrica severa recurrente con manifestaciones sociales frecuentes y cortes intermitentes de red.",
    gobernabilidad: "Presión político-institucional severa debido a alta densidad urbana y demandas insatisfechas de servicios básicos."
  },
  "Naucalpan de Juárez": {
    itm: 79.1, nivel: "Crítica",
    violencia: "Foco rojo en zonas industriales y residenciales colindantes; alta percepción de impunidad delictiva urbana.",
    conflictos: "Tensiones vecinales y corporativas por desarrollo inmobiliario desmedido y abasto irregular de agua potable.",
    gobernabilidad: "Escándalos administrativos locales recurrentes y alta fricción institucional entre sociedad y alcaldía."
  },
  "Toluca": {
    itm: 74.8, nivel: "Alta",
    violencia: "Incidencia creciente de robos en el centro histórico, robo de vehículos y asaltos en la periferia de la capital.",
    conflictos: "Movilizaciones de comerciantes ambulantes, protestas de transportistas y gremios por reordenamiento urbano.",
    gobernabilidad: "Foco de atención por centralizar los poderes del estado; alta demanda de estabilidad de la burocracia local."
  },
  "Nezahualcóyotl": {
    itm: 71.2, nivel: "Alta",
    violencia: "Violencia de género y violencia intrafamiliar persistentes; incidencia delictiva controlada pero en niveles altos.",
    conflictos: "Conflictos sectoriales por recolección de residuos sólidos, abasto de agua y mantenimiento de red hidráulica.",
    gobernabilidad: "Estructura vecinal altamente organizada que ejerce presión constante sobre las decisiones de gobierno local."
  },
  "Chimalhuacán": {
    itm: 70.5, nivel: "Alta",
    violencia: "Foco rojo por Alerta de Violencia de Género; alta vulnerabilidad en calles con iluminación deficiente.",
    conflictos: "Disputas territoriales menores, rezago histórico en infraestructura vial y escasez de agua potable periférica.",
    gobernabilidad: "Fricciones políticas históricas entre organizaciones sociales locales y el ayuntamiento en turno."
  },
  "Chalco": {
    itm: 68.3, nivel: "Alta",
    violencia: "Inseguridad en rutas de transporte de conexión metropolitana y extorsión hormiga a pequeños comercios.",
    conflictos: "Tensiones severas generadas por inundaciones recurrentes y falta de infraestructura de drenaje profundo.",
    gobernabilidad: "Crisis institucionales locales derivadas de emergencias sanitarias e inundaciones no resueltas de fondo."
  },
  "Tlalnepantla de Baz": {
    itm: 65.4, nivel: "Alta",
    violencia: "Robo a transporte de carga pesada en vialidades principales y asaltos en paraderos de autobús.",
    conflictos: "Fricciones en el sector industrial por regulaciones ambientales, transporte y derechos de suelo comercial.",
    gobernabilidad: "Exigencia de transparencia administrativa de una ciudadanía con ingresos y educación media-alta."
  },
  "Metepec": {
    itm: 48.2, nivel: "Media",
    violencia: "Baja incidencia delictiva general, focos aislados de robo a casa habitación en fraccionamientos.",
    conflictos: "Tensiones vecinales por permisos comerciales de vida nocturna y crecimiento de desarrollos comerciales.",
    gobernabilidad: "Estabilidad institucional relativa con alta fiscalización por parte de organismos civiles autónomos."
  },
  "Valle de Bravo": {
    itm: 45.1, nivel: "Media",
    violencia: "Casos aislados de cobro de piso y extorsión que afectan directamente la actividad del sector turístico nacional.",
    conflictos: "Conflictos ambientales de alto impacto relacionados con el cuidado del agua de la presa y el suelo forestal.",
    gobernabilidad: "Complejidad gubernamental por equilibrar el desarrollo turístico comercial y la seguridad comunitaria."
  },
  "Atlacomulco": {
    itm: 35.6, nivel: "Baja",
    violencia: "Niveles delictivos bajos; robos de oportunidad sin presencia de estructuras delictivas de alto impacto.",
    conflictos: "Conflictos agrarios locales menores y desacuerdos ejidales de baja intensidad sobre el uso del suelo.",
    gobernabilidad: "Gobernabilidad sólida y ordenada; dinámicas institucionales estables y tradicionales."
  }
};

// =========================================================================
// VECTORES EMOCIONALES CIUDADANOS
// =========================================================================
const emocionesEdomex = [
  { icon: "👁️", titulo: "Miedo Estructural", quote: "Algo puede pasarme y nadie podrá protegerme.", detalles: ["No se limita al delito; es miedo a desaparecer o sufrir asaltos en transporte.", "La violencia contra mujeres e impunidad normalizaron la hipervigilancia cotidiana.", "Impacto Político: La ciudadanía premia el control estricto sobre la empatía."] },
  { icon: "😡", titulo: "Ira Acumulada", quote: "Nos exigen mucho y nos regresan poco.", detalles: ["El mexiquense siente que trabaja y se traslada demasiado para recibir servicios deplorables.", "Sensación de injusticia extrema por baches, corrupción y abasto irregular.", "Impacto Político: Rompe lealtades; funciona como voto de castigo directo."] },
  { icon: "🫥", titulo: "Resignación y Desamparo", quote: "Las cosas son así y no van a cambiar.", detalles: ["Apatía colectiva que funciona como mecanismo de defensa ante promesas incumplidas.", "Se acepta la delincuencia y la escasez de agua como condiciones del entorno.", "Impacto Político: Provoca abstencionismo crónico masivo."] },
  { icon: "⚖️", titulo: "Ciudadanía vs Legitimidad", quote: "¿Podemos confiar realmente en el gobierno?", detalles: ["Las instituciones están presentes físicamente, pero carecen de legitimidad social.", "La distancia emocional entre gobernantes y gobernados crece sólidamente.", "Impacto Político: Los canales formales pierden efectividad social."] }
];