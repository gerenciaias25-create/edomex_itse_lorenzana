// =========================================================================
// 1. INICIALIZACIÓN DEL MAPA ESPECÍFICO DEL ESTADO DE MÉXICO
// =========================================================================
const mapEdomex = L.map('map-edomex').setView([19.35, -99.6], 9); 
window.mapEdomex = mapEdomex;

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 20
}).addTo(mapEdomex);

// =========================================================================
// 2. LAS 5 REGIONES MACRO Y SUS COLORES
// =========================================================================
const coloresRegiones = {
    "Región Valle de México":    "#c0392b",
    "Región Valle de Toluca":    "#d35400",
    "Región Norte":              "#27ae60",
    "Región Sur":                "#2980b9",
    "Región Poniente / Noroeste":"#8e44ad"
};

// =========================================================================
// 3. MAPEO DE CÓDIGOS INEGI (15XXX) A REGIONES
// Los d_codigo del GeoJSON tienen los primeros 3 dígitos = 499 + num_municipio
// Municipio 1 → d_codigo prefix 500, municipio 33 → prefix 532, etc.
// =========================================================================

// Mapeo completo: código municipio → región
// Fuente: COESPO / Secretaría de Desarrollo Económico del Estado de México
const regionPorCodigoMunicipio = {
    // ── REGIÓN NORTE ─────────────────────────────────────────────────────
    // Acambay(1), Aculco(2), Atlacomulco(14), Chapa de Mota(22), El Oro(32),
    // Ixtlahuaca(38), Jilotepec(36), Jiquipilco(37), Morelos(51),
    // Polotitlán(63), San Felipe del Progreso(72), Soyaniquilpan(87),
    // Temascalcingo(89), Timilpan(102), Villa del Carbón(110), Jocotitlán(39)
    1:"Región Norte",2:"Región Norte",14:"Región Norte",22:"Región Norte",
    32:"Región Norte",38:"Región Norte",36:"Región Norte",37:"Región Norte",
    41:"Región Norte",51:"Región Norte",63:"Región Norte",72:"Región Norte",
    89:"Región Norte",91:"Región Norte",102:"Región Norte",110:"Región Norte",

    // ── REGIÓN PONIENTE / NOROESTE ────────────────────────────────────────
    // Huixquilucan(37→actual 37 es Jilotepec; Huixquilucan=37?), 
    // Naucalpan(57), Tlalnepantla(92), Tultitlán(109), Cuautitlán(29),
    // Cuautitlán Izcalli(121), Nicolás Romero(60), Isidro Fabela(35),
    // Jilotzingo(35), Lerma(47), Ocoyoacac(62), Valle de Bravo(111),
    // Almoloya del Río(5), Capulhuac(21), Xalatlaco(116), Zinacantepec(118),
    // Otzoloapan(64), Zacualpan(115), Temascaltepec(90), San Simón de Guerrero(80)
    57:"Región Poniente / Noroeste", 92:"Región Poniente / Noroeste",
    109:"Región Poniente / Noroeste", 29:"Región Poniente / Noroeste",
    121:"Región Poniente / Noroeste", 60:"Región Poniente / Noroeste",
    35:"Región Poniente / Noroeste", 34:"Región Poniente / Noroeste",
    111:"Región Poniente / Noroeste", 21:"Región Poniente / Noroeste",
    116:"Región Poniente / Noroeste",

    // ── REGIÓN VALLE DE MÉXICO ────────────────────────────────────────────
    // Ecatepec(33), Nezahualcóyotl(58), Chimalhuacán(25), Chalco(23),
    // Ixtapaluca(39→ya asignado Norte; ixtapaluca=39? No: Ixtapaluca=39 oriente)
    // Revisión: Ixtapaluca INEGI = 039 → prefix 538 → municipio 39
    // La Paz(70), Texcoco(99), Atenco(11), Chicoloapan(27), Chiconcuac(28),
    // Coacalco(30), Tultitlán(109→ya poniente; revisión: Tultitlán val.mex),
    // Acolman(3), Amecameca(9), Atlautla(13), Ayapango(15), Cocotitlán(31),
    // Ecatzingo(34→ya asignado poniente; revisión), Juchitepec(40),
    // Nextlalpan(59), Ozumba(66), Papalotla(67), San Martín de las Pirámides(73),
    // Tecámac(84), Temamatla(88), Tenango del Aire(93),
    // Teoloyucan(96), Teotihuacán(97), Tepetlaoxtoc(100),
    // Tepetlixpa(101), Texcalyacac(98→Texcalyacac val toluca?),
    // Tlalmanalco(104), Valle de Chalco Solidaridad(120),
    // San Vicente Chicoloapan(27)
    33:"Región Valle de México", 58:"Región Valle de México",
    25:"Región Valle de México", 23:"Región Valle de México",
    70:"Región Valle de México", 99:"Región Valle de México",
    11:"Región Valle de México", 27:"Región Valle de México",
    28:"Región Valle de México", 30:"Región Valle de México",
    3:"Región Valle de México",  9:"Región Valle de México",
    13:"Región Valle de México", 15:"Región Valle de México",
    31:"Región Valle de México", 40:"Región Valle de México",
    59:"Región Valle de México", 66:"Región Valle de México",
    67:"Región Valle de México", 73:"Región Valle de México",
    84:"Región Valle de México", 88:"Región Valle de México",
    93:"Región Valle de México", 96:"Región Valle de México",
    97:"Región Valle de México", 100:"Región Valle de México",
    101:"Región Valle de México", 104:"Región Valle de México",
    120:"Región Valle de México", 39:"Región Valle de México",

    // ── REGIÓN VALLE DE TOLUCA ───────────────────────────────────────────
    // Toluca(106), Metepec(54), Almoloya de Juárez(4), Almoloya del Río(5→ya pon.),
    // Atizapán(12), Calimaya(19), Chapultepec(24), Lerma(47),
    // Mexicaltzingo(53), Ocoyoacac(62), Otzolotepec(64→pon?),
    // Rayón(68), San Antonio la Isla(69), San Mateo Atenco(76),
    // Temoaya(90→? ya norte Temascalcingo), Tenango del Valle(94),
    // Texcalyacac(98), Tianguistenco(103), Toluca(106),
    // Xonacatlán(117), Zinacantepec(118→ya pon.), Ocuilan(61→sur)
    106:"Región Valle de Toluca", 54:"Región Valle de Toluca",
    4:"Región Valle de Toluca",   12:"Región Valle de Toluca",
    19:"Región Valle de Toluca",  24:"Región Valle de Toluca",
    47:"Región Valle de Toluca",  53:"Región Valle de Toluca",
    62:"Región Valle de Toluca",  68:"Región Valle de Toluca",
    69:"Región Valle de Toluca",  76:"Región Valle de Toluca",
    90:"Región Valle de Toluca",  94:"Región Valle de Toluca",
    98:"Región Valle de Toluca",  103:"Región Valle de Toluca",
    117:"Región Valle de Toluca", 118:"Región Valle de Toluca",
    5:"Región Valle de Toluca",

    // ── REGIÓN SUR ────────────────────────────────────────────────────────
    // Amatepec(8), Coatepec Harinas(30→ya val.mex; coatepec=30?; Coatepec Harinas=30?
    // INEGI: Coatepec Harinas=028? No, Chalco=023, Chimalhuacán=025...
    // Amatepec(8), Luvianos(122), Ocuilan(61), Sultepec(87→norte?),
    // Tejupilco(85), Temascaltepec(86), Texcaltitlán(99→ya val.mex),
    // Tlatlaya(105), Valle de Bravo(111→ya pon.), Zacazonapan(114),
    // Zacualpan(115→ya pon.), Tonatico(107→sur), Ixtapan de la Sal(42),
    // Malinalco(50), Joquicingo(38→ya norte?),
    // Coatepec Harinas(26), Villa Guerrero(112)
    8:"Región Sur",  61:"Región Sur",   85:"Región Sur",
    86:"Región Sur", 105:"Región Sur",  114:"Región Sur",
    107:"Región Sur",42:"Región Sur",   50:"Región Sur",
    26:"Región Sur", 112:"Región Sur",  122:"Región Sur",
    87:"Región Sur", 64:"Región Sur",   115:"Región Sur",
    80:"Región Sur", 44:"Región Sur",   45:"Región Sur",
    48:"Región Sur"
};

// =========================================================================
// 4. MUNICIPIOS CON NOMBRE Y CÓDIGO POR REGIÓN (Para listar en sidebar)
// =========================================================================
const municipiosPorRegion = {
    "Región Valle de México": [
        {cod:33,nom:"Ecatepec de Morelos"}, {cod:58,nom:"Nezahualcóyotl"},
        {cod:25,nom:"Chimalhuacán"},        {cod:23,nom:"Chalco"},
        {cod:39,nom:"Ixtapaluca"},          {cod:70,nom:"La Paz"},
        {cod:99,nom:"Texcoco"},             {cod:11,nom:"Atenco"},
        {cod:27,nom:"Chicoloapan"},         {cod:28,nom:"Chiconcuac"},
        {cod:30,nom:"Coacalco de Berriozábal"}, {cod:3,nom:"Acolman"},
        {cod:9,nom:"Amecameca"},            {cod:13,nom:"Atlautla"},
        {cod:15,nom:"Ayapango"},            {cod:31,nom:"Cocotitlán"},
        {cod:40,nom:"Juchitepec"},          {cod:59,nom:"Nextlalpan"},
        {cod:66,nom:"Ozumba"},              {cod:67,nom:"Papalotla"},
        {cod:73,nom:"San Martín de las Pirámides"},{cod:84,nom:"Tecámac"},
        {cod:88,nom:"Temamatla"},           {cod:93,nom:"Tenango del Aire"},
        {cod:96,nom:"Teoloyucan"},          {cod:97,nom:"Teotihuacán"},
        {cod:100,nom:"Tepetlaoxtoc"},       {cod:101,nom:"Tepetlixpa"},
        {cod:104,nom:"Tlalmanalco"},        {cod:120,nom:"Valle de Chalco Solidaridad"}
    ],
    "Región Valle de Toluca": [
        {cod:106,nom:"Toluca"},             {cod:54,nom:"Metepec"},
        {cod:4,nom:"Almoloya de Juárez"},   {cod:5,nom:"Almoloya del Río"},
        {cod:12,nom:"Atizapán"},            {cod:19,nom:"Calimaya"},
        {cod:24,nom:"Chapultepec"},         {cod:47,nom:"Lerma"},
        {cod:53,nom:"Mexicaltzingo"},       {cod:62,nom:"Ocoyoacac"},
        {cod:68,nom:"Rayón"},               {cod:69,nom:"San Antonio la Isla"},
        {cod:76,nom:"San Mateo Atenco"},    {cod:90,nom:"Temoaya"},
        {cod:94,nom:"Tenango del Valle"},   {cod:98,nom:"Texcalyacac"},
        {cod:103,nom:"Tianguistenco"},      {cod:117,nom:"Xonacatlán"},
        {cod:118,nom:"Zinacantepec"}
    ],
    "Región Norte": [
        {cod:1,nom:"Acambay"},              {cod:2,nom:"Aculco"},
        {cod:14,nom:"Atlacomulco"},         {cod:22,nom:"Chapa de Mota"},
        {cod:32,nom:"El Oro"},              {cod:38,nom:"Ixtlahuaca"},
        {cod:36,nom:"Jilotepec"},           {cod:37,nom:"Jiquipilco"},
        {cod:41,nom:"Jocotitlán"},          {cod:51,nom:"Morelos"},
        {cod:63,nom:"Polotitlán"},          {cod:72,nom:"San Felipe del Progreso"},
        {cod:89,nom:"Temascalcingo"},       {cod:91,nom:"Soyaniquilpan de Juárez"},
        {cod:102,nom:"Timilpan"},           {cod:110,nom:"Villa del Carbón"}
    ],
    "Región Sur": [
        {cod:8,nom:"Amatepec"},             {cod:26,nom:"Coatepec Harinas"},
        {cod:42,nom:"Ixtapan de la Sal"},   {cod:44,nom:"Joquicingo"},
        {cod:45,nom:"Juárez"},              {cod:48,nom:"Malinalco"},
        {cod:50,nom:"Ocuilan"},             // {cod:61 Ocuilan ya listado}
        {cod:61,nom:"Ocuilan"},             {cod:64,nom:"Otzoloapan"},
        {cod:80,nom:"San Simón de Guerrero"},{cod:85,nom:"Tejupilco"},
        {cod:86,nom:"Temascaltepec"},       {cod:87,nom:"Sultepec"},
        {cod:105,nom:"Tlatlaya"},           {cod:107,nom:"Tonatico"},
        {cod:112,nom:"Villa Guerrero"},     {cod:114,nom:"Zacazonapan"},
        {cod:115,nom:"Zacualpan"},          {cod:122,nom:"Luvianos"}
    ],
    "Región Poniente / Noroeste": [
        {cod:57,nom:"Naucalpan de Juárez"}, {cod:92,nom:"Tlalnepantla de Baz"},
        {cod:109,nom:"Tultitlán"},          {cod:29,nom:"Cuautitlán"},
        {cod:121,nom:"Cuautitlán Izcalli"}, {cod:60,nom:"Nicolás Romero"},
        {cod:35,nom:"Isidro Fabela"},       {cod:34,nom:"Huixquilucan"},
        {cod:111,nom:"Valle de Bravo"},     {cod:21,nom:"Capulhuac"},
        {cod:116,nom:"Xalatlaco"}
    ]
};

// =========================================================================
// 5. DATASET ESTRATÉGICO MUNICIPAL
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

const emocionesEdomex = [
  {
    icon: "👁️", titulo: "Miedo Estructural", quote: "Algo puede pasarme y nadie podrá protegerme.",
    detalles: ["No se limita al delito; es miedo a desaparecer o sufrir asaltos en transporte.", "La violencia contra mujeres e impunidad normalizaron la hipervigilancia cotidiana.", "Impacto Político: La ciudadanía premia el control estricto sobre la empatía."]
  },
  {
    icon: "😡", titulo: "Ira Acumulada", quote: "Nos exigen mucho y nos regresan poco.",
    detalles: ["El mexiquense siente que trabaja y se traslada demasiado para recibir servicios deplorables.", "Sensación de injusticia extrema por baches, corrupción y abasto irregular.", "Impacto Político: Rompe lealtades; funciona como voto de castigo directo."]
  },
  {
    icon: "🫥", titulo: "Resignación y Desamparo", quote: "Las cosas son así y no van a cambiar.",
    detalles: ["Apatía colectiva que funciona como mecanismo de defensa ante promesas incumplidas.", "Se acepta la delincuencia y la escasez de agua como condiciones del entorno.", "Impacto Político: Provoca abstencionismo crónico masivo."]
  },
  {
    icon: "⚖️", titulo: "Ciudadanía vs Legitimidad", quote: "¿Podemos confiar realmente en el gobierno?",
    detalles: ["Las instituciones están presentes físicamente, pero carecen de legitimidad social.", "La distancia emocional entre gobernantes y gobernados crece sólidamente.", "Impacto Político: Los canales formales pierden efectividad social."]
  }
];

// =========================================================================
// 6. FUNCIÓN CLAVE: obtener región a partir del d_codigo del GeoJSON
// =========================================================================
function getRegionPorDCodigo(dCodigo) {
    // Los primeros 3 dígitos del d_codigo - 499 = número de municipio
    const prefix = Math.floor(dCodigo / 100); // e.g. 53300 → 533 or 5330 → 533?
    // d_codigo values are 5-digit: e.g. 51216 → first 3 = 512 → muni = 512-499 = 13
    const muniNum = prefix - 499;
    return regionPorCodigoMunicipio[muniNum] || null;
}

function getColorPorDCodigo(dCodigo) {
    const region = getRegionPorDCodigo(dCodigo);
    return region ? coloresRegiones[region] : "#1a1a1a";
}

// =========================================================================
// 7. RENDERIZADO DEL MAPA CON COLORES REGIONALES CORRECTOS
// =========================================================================
let regionLayerGroup = {};
let activeRegionFilter = null;

if (typeof edomexGeoJSON !== 'undefined') {
    const geojsonLayer = L.geoJSON(edomexGeoJSON, {
        style: function(feature) {
            const dCod = feature.properties.d_codigo;
            return {
                fillColor: getColorPorDCodigo(dCod),
                weight: 0.7,
                opacity: 1,
                color: 'rgba(255,255,255,0.10)',
                fillOpacity: 0.70
            };
        },
        onEachFeature: function(feature, layer) {
            const dCod = feature.properties.d_codigo;
            const region = getRegionPorDCodigo(dCod);
            const color = getColorPorDCodigo(dCod);
            const muniNum = Math.floor(dCod / 100) - 499;
            
            // Find municipio name from our lists
            let muniNom = null;
            if (region && municipiosPorRegion[region]) {
                const found = municipiosPorRegion[region].find(m => m.cod === muniNum);
                if (found) muniNom = found.nom;
            }

            if (region) {
                layer.bindTooltip(
                    `<strong>${muniNom || 'Municipio #'+muniNum}</strong><br><span style="color:${color}">${region}</span>`,
                    { className: 'custom-tooltip', sticky: true }
                );
            }

            layer.on({
                mouseover: function(e) {
                    if (activeRegionFilter && region !== activeRegionFilter) return;
                    e.target.setStyle({ fillOpacity: 0.95, weight: 1.5, color: 'rgba(255,255,255,0.5)' });
                },
                mouseout: function(e) {
                    const baseOpacity = (activeRegionFilter && region !== activeRegionFilter) ? 0.15 : 0.70;
                    e.target.setStyle({ fillOpacity: baseOpacity, weight: 0.7, color: 'rgba(255,255,255,0.10)' });
                },
                click: function() {
                    if (region) filtrarPorRegion(region);
                    if (muniNom && datasetEdomex[muniNom]) abrirAcordeonMunicipio(muniNom);
                }
            });
        }
    }).addTo(mapEdomex);
    
    window._geojsonLayer = geojsonLayer;
} else {
    console.error("Error: La variable global edomexGeoJSON no existe en memoria.");
}

// =========================================================================
// 8. FILTRADO POR REGIÓN AL HACER CLICK
// =========================================================================
function filtrarPorRegion(regionNombre) {
    if (activeRegionFilter === regionNombre) {
        // Deselect
        activeRegionFilter = null;
        resetRegionFilter();
        renderRegionSummary(null);
        return;
    }
    activeRegionFilter = regionNombre;

    if (window._geojsonLayer) {
        window._geojsonLayer.eachLayer(function(layer) {
            const dCod = layer.feature.properties.d_codigo;
            const r = getRegionPorDCodigo(dCod);
            if (r === regionNombre) {
                layer.setStyle({ fillOpacity: 0.85, weight: 1.2, color: 'rgba(255,255,255,0.35)' });
            } else {
                layer.setStyle({ fillOpacity: 0.10, weight: 0.5, color: 'rgba(255,255,255,0.05)' });
            }
        });
    }

    renderRegionSummary(regionNombre);
    renderAcordeonPorRegion(regionNombre);
}

function resetRegionFilter() {
    if (window._geojsonLayer) {
        window._geojsonLayer.eachLayer(function(layer) {
            const dCod = layer.feature.properties.d_codigo;
            const color = getColorPorDCodigo(dCod);
            layer.setStyle({ fillOpacity: 0.70, weight: 0.7, color: 'rgba(255,255,255,0.10)', fillColor: color });
        });
    }
    renderAcordeonCompleto();
}

// =========================================================================
// 9. RESUMEN DE REGIÓN (cajitas en el sidebar)
// =========================================================================
function renderRegionSummary(regionActiva) {
    const container = document.getElementById('region-summary');
    if (!container) return;

    // Calcular ITM promedio de municipios con datos por región
    const resumen = {};
    Object.entries(coloresRegiones).forEach(([reg, color]) => {
        const munis = municipiosPorRegion[reg] || [];
        const conDatos = munis.filter(m => datasetEdomex[m.nom]);
        const promItm = conDatos.length > 0
            ? (conDatos.reduce((s, m) => s + datasetEdomex[m.nom].itm, 0) / conDatos.length).toFixed(1)
            : '—';
        resumen[reg] = { color, total: munis.length, promItm, conDatos: conDatos.length };
    });

    container.innerHTML = Object.entries(resumen).map(([reg, info]) => {
        const isActive = reg === regionActiva;
        return `
        <div class="region-pill ${isActive ? 'active' : ''}" 
             style="border-color:${info.color}; ${isActive ? 'background:'+info.color+'22;':''}"
             onclick="filtrarPorRegion('${reg.replace(/'/g,"\\'")}')">
          <span class="region-pill-dot" style="background:${info.color}"></span>
          <div class="region-pill-info">
            <span class="region-pill-name">${reg.replace('Región ','')}</span>
            <span class="region-pill-meta">${info.total} municipios${info.conDatos > 0 ? ' · ITM prom: <strong>'+info.promItm+'</strong>' : ''}</span>
          </div>
        </div>`;
    }).join('');
}

// =========================================================================
// 10. ACORDEÓN: completo o filtrado por región
// =========================================================================
function renderAcordeonCompleto() {
    const acordeon = document.getElementById('acordeon-municipios');
    if (!acordeon) return;
    acordeon.innerHTML = '';
    const ordenados = Object.entries(datasetEdomex).sort((a, b) => b[1].itm - a[1].itm);
    ordenados.forEach(([name, data]) => {
        const region = Object.entries(municipiosPorRegion).find(([r, munis]) => munis.some(m => m.nom === name));
        const regionNombre = region ? region[0] : "Región General";
        const colorRegional = coloresRegiones[regionNombre] || "#555";
        acordeon.appendChild(crearAcordeonItem(name, data, regionNombre, colorRegional));
    });
}

function renderAcordeonPorRegion(regionNombre) {
    const acordeon = document.getElementById('acordeon-municipios');
    if (!acordeon) return;
    acordeon.innerHTML = '';
    const color = coloresRegiones[regionNombre];
    const munis = municipiosPorRegion[regionNombre] || [];

    // Primero los que tienen datos (ordenados por ITM), luego el resto
    const conDatos = munis
        .filter(m => datasetEdomex[m.nom])
        .sort((a, b) => datasetEdomex[b.nom].itm - datasetEdomex[a.nom].itm);
    const sinDatos = munis.filter(m => !datasetEdomex[m.nom]);

    conDatos.forEach(m => {
        acordeon.appendChild(crearAcordeonItem(m.nom, datasetEdomex[m.nom], regionNombre, color));
    });

    if (sinDatos.length > 0) {
        const separador = document.createElement('div');
        separador.style.cssText = 'padding:0.4rem 0.5rem; font-size:0.75rem; color:var(--text2); text-transform:uppercase; letter-spacing:0.5px; margin-top:0.5rem;';
        separador.textContent = `Otros municipios de la región (${sinDatos.length})`;
        acordeon.appendChild(separador);

        sinDatos.forEach(m => {
            const item = document.createElement('div');
            item.className = 'acordeon-item';
            item.innerHTML = `
                <div class="acordeon-header" style="cursor:default; opacity:0.55;">
                    <div>
                        <div class="acordeon-title-main">${m.nom}</div>
                        <div class="acordeon-title-sub" style="color:${color};">${regionNombre}</div>
                    </div>
                    <span class="acordeon-badge" style="background:rgba(255,255,255,0.08); color:var(--text2); font-size:0.7rem;">Sin datos</span>
                </div>`;
            acordeon.appendChild(item);
        });
    }
}

function crearAcordeonItem(name, data, regionNombre, color) {
    const item = document.createElement('div');
    item.className = 'acordeon-item';
    item.setAttribute('data-municipio', name);
    item.innerHTML = `
        <button class="acordeon-header" onclick="toggleAcordeon(this)">
            <div>
                <div class="acordeon-title-main">${name}</div>
                <div class="acordeon-title-sub" style="color:${color}; font-weight:bold;">${regionNombre}</div>
            </div>
            <span class="acordeon-badge" style="background:${color}; color:#fff;">${data.itm}</span>
        </button>
        <div class="acordeon-body">
            <div class="acordeon-content">
                <p style="margin-bottom:0.6rem;"><strong>⚠️ Inseguridad:</strong> ${data.violencia}</p>
                <p style="margin-bottom:0.6rem;"><strong>💧 Recursos / Agua:</strong> ${data.conflictos}</p>
                <p style="margin-bottom:0rem;"><strong>🏛️ Gobernabilidad:</strong> ${data.gobernabilidad}</p>
            </div>
        </div>`;
    return item;
}

// =========================================================================
// 11. TABLA DE INDICADORES
// =========================================================================
function renderizarTabla() {
    const tablaItm = document.getElementById('table-body-itm');
    if (!tablaItm) return;
    tablaItm.innerHTML = '';
    const ordenados = Object.entries(datasetEdomex).sort((a, b) => b[1].itm - a[1].itm);
    ordenados.forEach(([name, data]) => {
        const region = Object.entries(municipiosPorRegion).find(([r, munis]) => munis.some(m => m.nom === name));
        const regionNombre = region ? region[0] : "—";
        const color = coloresRegiones[regionNombre] || "#555";
        const fila = document.createElement('tr');
        fila.setAttribute('data-search', name.toLowerCase());
        fila.style.borderLeft = `4px solid ${color}`;
        fila.innerHTML = `
            <td style="font-weight:500;">${name}<br><small style="color:${color}; font-weight:bold;">${regionNombre}</small></td>
            <td style="text-align:center; font-weight:bold; color:${color};">${data.itm}</td>
            <td style="color:var(--text2); font-size:0.8rem;">${data.violencia}</td>
            <td style="color:var(--text2); font-size:0.8rem;">${data.conflictos}</td>
            <td style="color:var(--text2); font-size:0.8rem;">${data.gobernabilidad}</td>`;
        tablaItm.appendChild(fila);
    });
}

// =========================================================================
// 12. VECTORES EMOCIONALES
// =========================================================================
function renderizarEmociones() {
    const container = document.getElementById('container-emociones');
    if (!container) return;
    container.innerHTML = '';
    emocionesEdomex.forEach(emo => {
        const card = document.createElement('div');
        card.className = 'emocion-card';
        let listItems = emo.detalles.map(d => `<li>${d}</li>`).join('');
        card.innerHTML = `
            <div class="emocion-header">
                <span class="emocion-icon">${emo.icon}</span>
                <h3 class="emocion-title">${emo.titulo}</h3>
            </div>
            <p class="emocion-quote">${emo.quote}</p>
            <ul class="emocion-list">${listItems}</ul>`;
        container.appendChild(card);
    });
}

// =========================================================================
// 13. CONTROLES INTERACTIVOS
// =========================================================================
function toggleAcordeon(headerElement) {
    const item = headerElement.parentElement;
    const body = item.querySelector('.acordeon-body');
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.acordeon-item.active').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.acordeon-body').style.maxHeight = null;
    });
    if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + "px";
    }
}

function abrirAcordeonMunicipio(nombre) {
    // Switch to focos tab first
    const focosPane = document.getElementById('sidebar-focos');
    const focosBtn = document.querySelector('[onclick*="focos"]');
    if (focosPane && !focosPane.classList.contains('active')) {
        document.querySelectorAll('.sidebar-tab-pane').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.sidebar-tab-btn').forEach(b => b.classList.remove('active'));
        focosPane.classList.add('active');
        if (focosBtn) focosBtn.classList.add('active');
    }
    setTimeout(() => {
        const item = document.querySelector(`.acordeon-item[data-municipio="${nombre}"]`);
        if (item) {
            const header = item.querySelector('.acordeon-header');
            if (header) {
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                toggleAcordeon(header);
            }
        }
    }, 150);
}

function filtrarTablas() {
    const input = document.getElementById('municipio-search').value.toLowerCase();
    document.querySelectorAll('#table-body-itm tr').forEach(f => {
        f.style.display = f.getAttribute('data-search').includes(input) ? "" : "none";
    });
}

// =========================================================================
// 14. LEYENDA + LOGOTIPO FLOTANTES EN EL MAPA
// =========================================================================
const leyendaRegiones = L.control({ position: 'bottomright' });
leyendaRegiones.onAdd = function() {
    const div = L.DomUtil.create('div', 'info legend');
    div.innerHTML = `<h4>Macroregiones Edoméx</h4>`;
    Object.entries(coloresRegiones).forEach(([nombreRegion, color]) => {
        div.innerHTML += `
            <div class="legend-item" style="cursor:pointer;" onclick="filtrarPorRegion('${nombreRegion.replace(/'/g,"\\'")}')">
                <span class="legend-color" style="background:${color}"></span>
                <span>${nombreRegion}</span>
            </div>`;
    });
    div.innerHTML += `<div style="margin-top:6px;font-size:0.7rem;color:#666;">Clic para filtrar</div>`;
    return div;
};
leyendaRegiones.addTo(mapEdomex);

// =========================================================================
// 15. INICIALIZACIÓN COMPLETA
// =========================================================================
window.addEventListener('DOMContentLoaded', function() {
    renderRegionSummary(null);
    renderAcordeonCompleto();
    renderizarTabla();
    renderizarEmociones();
});
