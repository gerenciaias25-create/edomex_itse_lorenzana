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
// 2. LAS 6 REGIONES Y SUS COLORES CORPORATIVOS
// =========================================================================
const coloresRegiones = {
    "Volcanes":        "#7fe3f0", // Cian / Celeste
    "Oriente":         "#e67e22", // Naranja
    "Valle de México": "#2e86de", // Azul
    "Sur":             "#f9e79f", // Crema / Amarillo suave
    "Norte":           "#c39bd3", // Morado / Lila
    "Valle de Toluca": "#27ae60"  // Verde
};

// Helper para limpiar texto drásticamente (evita fallos por acentos o espacios)
function normalizarTexto(txt) {
    if (!txt) return "";
    return txt.toString()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .toUpperCase()
              .trim();
}

// =========================================================================
// 3. DICCIONARIO DIRECTO DE PALABRAS CLAVE (Mapeo estricto y absoluto)
// =========================================================================
const mapaPalabrasClave = {
    // 🩵 VOLCANES
    "CHALCO": "Volcanes", "TLALMANALCO": "Volcanes", "AMECAMECA": "Volcanes", 
    "ATLAUTLA": "Volcanes", "ECATZINGO": "Volcanes", "TEPETLIXPA": "Volcanes", 
    "OZUMBA": "Volcanes", "AYAPANGO": "Volcanes", "JUCHITEPEC": "Volcanes", 
    "TENANGO DEL AIRE": "Volcanes", "COCOTITLAN": "Volcanes", "TEMAMATLA": "Volcanes",

    // 🟠 ORIENTE
    "COYOTEPEC": "Oriente", "TEOLOYUCAN": "Oriente", "ZUMPANGO": "Oriente", 
    "MELCHOR OCAMPO": "Oriente", "JALTENCO": "Oriente", "NEXTLALPAN": "Oriente", 
    "TECAMAC": "Oriente", "ACOLMAN": "Oriente", "TEZOYUCA": "Oriente", 
    "ATENCO": "Oriente", "NEZAHUALCOYOTL": "Oriente", "LA PAZ": "Oriente", 
    "CHIMALHUACAN": "Oriente", "CHICOLOAPAN": "Oriente", "IXTAPALUCA": "Oriente", 
    "TEXCOCO": "Oriente", "TEPETLAOXTOC": "Oriente", "OTUMBA": "Oriente", 
    "CHIAUTLA": "Oriente", "CHICONCUAC": "Oriente", "AXAPUSCO": "Oriente", 
    "NOPALTEPEC": "Oriente", "TEMASCALAPA": "Oriente", "TEOTIHUACAN": "Oriente", 
    "HUEYPOXTLA": "Oriente", "TEQUIXQUIAC": "Oriente", "APAXCO": "Oriente","SAN MARTIN DE LAS PIRAMIDES": "Oriente","PAPALOTLA": "Oriente",

    // 🔵 VALLE DE MÉXICO
    "HUIXQUILUCAN": "Valle de México", "NAUCALPAN": "Valle de México", 
    "ATIZAPAN DE ZARAGOZA": "Valle de México", "CUAUTITLAN IZCALLI": "Valle de México", 
    "CUAUTITLAN": "Valle de México", "TULTITLAN": "Valle de México", 
    "TULTEPEC": "Valle de México", "COACALCO": "Valle de México", 
    "ECATEPEC": "Valle de México", "TLALNEPANTLA": "Valle de México",

    // 🟡 SUR
    "OTZOLOAPAN": "Sur", "ALMOLOYA DE ALQUISIRAS": "Sur", "CALIMAYA": "Sur", 
    "SAN ANTONIO LA ISLA": "Sur", "RAYON": "Sur", "ALMOLOYA DEL RIO": "Sur", 
    "SANTA CRUZ ATIZAPAN": "Sur", "ATIZAPAN": "Sur", "TEXCALYACAC": "Sur", "ZACAZONAPAN": "Sur", 
    "TEJUPILCO": "Sur", "AMATEPEC": "Sur", "TLATLAYA": "Sur", 
    "SULTEPEC": "Sur", "ZACUALPAN": "Sur", "TEXCALTITLAN": "Sur", 
    "SAN SIMON DE GUERRERO": "Sur", "TEMASCALTEPEC": "Sur", "TENANGO DEL VALLE": "Sur", 
    "JOQUICINGO": "Sur", "TENANCINGO": "Sur", "MALINALCO": "Sur", 
    "ZUMPAHUACAN": "Sur", "TONATICO": "Sur", "IXTAPAN DE LA SAL": "Sur", 
    "COATEPEC HARINAS": "Sur", "VILLA GUERRERO": "Sur", "OCUILAN": "Sur",

    // 🟣 NORTE
    "POLOTITLAN": "Norte", "HUEHUETOCA": "Norte", "TEPOTZOTLAN": "Norte", 
    "NICOLAS ROMERO": "Norte", "ISIDRO FABELA": "Norte", "JILOTZINGO": "Norte", 
    "OTZOLOTEPEC": "Norte", "TEMOAYA": "Norte", "ACULCO": "Norte", 
    "ACAMBAY": "Norte", "TEMASCALCINGO": "Norte", "EL ORO": "Norte", 
    "SAN FELIPE DEL PROGRESO": "Norte", "IXTLAHUACA": "Norte", "VILLA DEL CARBON": "Norte", 
    "MORELOS": "Norte", "JIQUIPILCO": "Norte", "JOCOTITLAN": "Norte", 
    "ATLACOMULCO": "Norte", "TIMILPAN": "Norte", "JILOTEPEC": "Norte", 
    "CHAPA DE MOTA": "Norte", "SOYANIQUILPAN": "Norte",

    // 🟢 VALLE DE TOLUCA
    "ALMOLOYA DE JUAREZ": "Valle de Toluca", "ZINACANTEPEC": "Valle de Toluca", 
    "IXTAPAN DEL ORO": "Valle de Toluca", "SANTO TOMAS": "Valle de Toluca", 
    "VALLE DE BRAVO": "Valle de Toluca", "XALATLACO": "Valle de Toluca", "JALATLACO": "Valle de Toluca",
    "SAN MATEO ATENCO": "Valle de Toluca", "CHAPULTEPEC": "Valle de Toluca", 
    "CAPULHUAC": "Valle de Toluca", "MEXICALTZINGO": "Valle de Toluca", "VILLA VICTORIA": "Valle de Toluca", 
    "TOLUCA": "Valle de Toluca", "LERMA": "Valle de Toluca", 
    "XONACATLAN": "Valle de Toluca", "OCOYOACAC": "Valle de Toluca", 
    "TIANGUISTENCO": "Valle de Toluca", "METEPEC": "Valle de Toluca", 
    "AMANALCO": "Valle de Toluca", "DONATO GUERRA": "Valle de Toluca", 
    "VILLA DE ALLENDE": "Valle de Toluca"
};

// =========================================================================
// 4. ESTRUCTURA DE COMPOSICIÓN DE MUNICIPIOS POR REGIÓN (Para Sidebar)
// =========================================================================
const municipiosPorRegion = {
    "Volcanes": [
        {nom:"Chalco"}, {nom:"Tlalmanalco"}, {nom:"Amecameca"}, {nom:"Atlautla"},
        {nom:"Ecatzingo"}, {nom:"Tepetlixpa"}, {nom:"Ozumba"}, {nom:"Ayapango"},
        {nom:"Juchitepec"}, {nom:"Tenango del Aire"}, {nom:"Cocotitlán"}, {nom:"Temamatla"}
    ],
    "Oriente": [
        {nom:"Coyotepec"}, {nom:"Teoloyucán"}, {nom:"Zumpango"}, {nom:"Melchor Ocampo"},
        {nom:"Jaltenco"}, {nom:"Nextlalpan"}, {nom:"Tecámac"}, {nom:"Acolman"},
        {nom:"Tezoyuca"}, {nom:"Atenco"}, {nom:"Nezahualcóyotl"}, {nom:"La Paz"},
        {nom:"Chimalhuacán"}, {nom:"Chicoloapan"}, {nom:"Ixtapaluca"}, {nom:"Texcoco"},
        {nom:"Tepetlaoxtoc"}, {nom:"Otumba"}, {nom:"Chiautla"}, {nom:"Chiconcuac"},
        {nom:"Axapusco"}, {nom:"Nopaltepec"}, {nom:"Temascalapa"}, {nom:"Teotihuacán"},
        {nom:"Hueypoxtla"}, {nom:"Tequixquiac"}, {nom:"Apaxco"}, {nom:"San Martin de las Piramides"}, {nom:"Papalotla"}
    ],
    "Valle de México": [
        {nom:"Huixquilucan"}, {nom:"Naucalpan de Juárez"}, {nom:"Atizapán de Zaragoza"},
        {nom:"Cuautitlán Izcalli"}, {nom:"Cuautitlán"}, {nom:"Tultitlán"},
        {nom:"Tultepec"}, {nom:"Coacalco de Berriozábal"}, {nom:"Ecatepec de Morelos"},
        {nom:"Tlalnepantla de Baz"}
    ],
    "Sur": [
        {nom:"Otzoloapan"}, {nom:"Almoloya de Alquisiras"}, {nom:"Calimaya"},
        {nom:"San Antonio la Isla"}, {nom:"Rayón"}, {nom:"Almoloya del Río"},
        {nom:"Atizapán"}, {nom:"Texcalyacac"}, {nom:"Zacazonapan"}, {nom:"Tejupilco"},
        {nom:"Amatepec"}, {nom:"Tlatlaya"}, {nom:"Sultepec"}, {nom:"Zacualpan"},
        {nom:"Texcaltitlán"}, {nom:"San Simón de Guerrero"}, {nom:"Temascaltepec"},
        {nom:"Tenango del Valle"}, {nom:"Joquicingo"}, {nom:"Tenancingo"},
        {nom:"Malinalco"}, {nom:"Zumpahuacán"}, {nom:"Tonatico"}, {nom:"Ixtapan de la Sal"},
        {nom:"Coatepec Harinas"}, {nom:"Villa Guerrero"}, {nom:"Ocuilan"}
    ],
    "Norte": [
        {nom:"Polotitlán"}, {nom:"Huehuetoca"}, {nom:"Tepotzotlán"}, {nom:"Nicolás Romero"},
        {nom:"Isidro Fabela"}, {nom:"Jilotzingo"}, {nom:"Otzolotepec"}, {nom:"Temoaya"},
        {nom:"Aculco"}, {nom:"Acambay"}, {nom:"Temascalcingo"}, {nom:"El Oro"},
        {nom:"San Felipe del Progreso"}, {nom:"Ixtlahuaca"}, {nom:"Villa del Carbón"},
        {nom:"Morelos"}, {nom:"Jiquipilco"}, {nom:"Jocotitlán"}, {nom:"Atlacomulco"},
        {nom:"Timilpan"}, {nom:"Jilotepec"}, {nom:"Chapa de Mota"}, {nom:"Soyaniquilpan de Juárez"}
    ],
    "Valle de Toluca": [
        {nom:"Almoloya de Juárez"}, {nom:"Zinacantepec"}, {nom:"Ixtapan del Oro"},
        {nom:"Santo Tomás"}, {nom:"Valle de Bravo"}, {nom:"Xalatlaco"},
        {nom:"San Mateo Atenco"}, {nom:"Chapultepec"}, {nom:"Mexicaltzingo"},
        {nom:"Villa Victoria"}, {nom:"Toluca"}, {nom:"Lerma"}, {nom:"Xonacatlán"},
        {nom:"Ocoyoacac"}, {nom:"Tianguistenco"}, {nom:"Metepec"}, {nom:"Amanalco"},
        {nom:"Donato Guerra"}, {nom:"Villa de Allende"}
    ]
};

// =========================================================================
// 5. EXTRACCIÓN Y SELECCIÓN INTELIGENTE DE REGIONES (Estricto Anticonflictos)
// =========================================================================
function obtenerNombreMunicipio(feature) {
    if (!feature || !feature.properties) return "";
    return feature.properties.NAME_2 || feature.properties.Nombre || feature.properties.NOMGEO || "";
}

function getRegionPorFeature(feature) {
    const nombreRaw = obtenerNombreMunicipio(feature);
    const nombreLimpio = normalizarTexto(nombreRaw);

    if (!nombreLimpio) return "Valle de Toluca";

    // Paso 1: Intentar buscar coincidencia exacta primero (Garantiza Capulhuac y Zinacantepec)
    if (mapaPalabrasClave[nombreLimpio]) {
        return mapaPalabrasClave[nombreLimpio];
    }

    // Paso 2: Búsqueda parcial por contenedor si no hubo match exacto
    for (const [clave, region] of Object.entries(mapaPalabrasClave)) {
        if (nombreLimpio.includes(clave)) {
            return region;
        }
    }
    return "Valle de Toluca"; 
}

function getColorPorFeature(feature) {
    const region = getRegionPorFeature(feature);
    return coloresRegiones[region] || "#27ae60"; // Verde Toluca por defecto
}

// =========================================================================
// 6. RENDERIZADO INTERACTIVO DE LA CAPA LEAFLET
// =========================================================================
let activeRegionFilter = null;

if (typeof edomexGeoJSON !== 'undefined') {
    const geojsonLayer = L.geoJSON(edomexGeoJSON, {
        style: function(feature) {
            return {
                fillColor: getColorPorFeature(feature),
                weight: 0.8,
                opacity: 1,
                color: 'rgba(255,255,255,0.25)',
                fillOpacity: 0.75
            };
        },
        onEachFeature: function(feature, layer) {
            const region = getRegionPorFeature(feature);
            const color = coloresRegiones[region];
            const muniNom = obtenerNombreMunicipio(feature);

            layer.bindTooltip(
                `<strong>${muniNom || 'Municipio'}</strong><br><span style="color:${color}; font-weight:bold;">${region}</span>`,
                { className: 'custom-tooltip', sticky: true }
            );

            layer.on({
                mouseover: function(e) {
                    if (activeRegionFilter && region !== activeRegionFilter) return;
                    e.target.setStyle({ fillOpacity: 0.95, weight: 1.5, color: '#fff' });
                },
                mouseout: function(e) {
                    const baseOpacity = (activeRegionFilter && region !== activeRegionFilter) ? 0.12 : 0.75;
                    e.target.setStyle({ fillOpacity: baseOpacity, weight: 0.8, color: 'rgba(255,255,255,0.25)' });
                },
                click: function() {
                    if (region) filtrarPorRegion(region);
                    if (muniNom) {
                        const encontrado = Object.keys(datasetEdomex).find(k => 
                            normalizarTexto(k).includes(normalizarTexto(muniNom)) || 
                            normalizarTexto(muniNom).includes(normalizarTexto(k))
                        );
                        if (encontrado) abrirAcordeonMunicipio(encontrado);
                    }
                }
            });
        }
    }).addTo(mapEdomex);
    
    window._geojsonLayer = geojsonLayer;
} else {
    console.error("Error: La variable global edomexGeoJSON no existe en memoria.");
}

// =========================================================================
// 7. FILTRADO DINÁMICO CRUZADO
// =========================================================================
function filtrarPorRegion(regionNombre) {
    if (activeRegionFilter === regionNombre) {
        activeRegionFilter = null;
        resetRegionFilter();
        renderRegionSummary(null);
        return;
    }
    activeRegionFilter = regionNombre;

    if (window._geojsonLayer) {
        window._geojsonLayer.eachLayer(function(layer) {
            const r = getRegionPorFeature(layer.feature);
            if (r === regionNombre) {
                layer.setStyle({ fillOpacity: 0.85, weight: 1.3, color: '#fff' });
            } else {
                layer.setStyle({ fillOpacity: 0.08, weight: 0.4, color: 'rgba(255,255,255,0.02)' });
            }
        });
    }

    renderRegionSummary(regionNombre);
    renderAcordeonPorRegion(regionNombre);
}

function resetRegionFilter() {
    if (window._geojsonLayer) {
        window._geojsonLayer.eachLayer(function(layer) {
            const color = getColorPorFeature(layer.feature);
            layer.setStyle({ fillOpacity: 0.75, weight: 0.8, color: 'rgba(255,255,255,0.25)', fillColor: color });
        });
    }
    renderAcordeonCompleto();
}

// =========================================================================
// 8. CONTENEDORES INFORMATIVOS INTERFACES
// =========================================================================
function renderRegionSummary(regionActiva) {
    const container = document.getElementById('macroregion-summary-container');
    if (!container) return;

    container.innerHTML = Object.entries(coloresRegiones).map(([reg, color]) => {
        const isActive = reg === regionActiva;
        const totalMunis = municipiosPorRegion[reg] ? municipiosPorRegion[reg].length : 0;
        return `
        <div class="region-pill ${isActive ? 'active' : ''}" 
             style="border-color:${color}; ${isActive ? 'background:'+color+'22;':''}"
             onclick="filtrarPorRegion('${reg.replace(/'/g,"\\'")}')">
          <span class="region-pill-dot" style="background:${color}"></span>
          <div class="region-pill-info">
            <span class="region-pill-name">${reg}</span>
            <span class="region-pill-meta">${totalMunis} Municipios</span>
          </div>
        </div>`;
    }).join('');
}

function renderAcordeonCompleto() {
    const acordeon = document.getElementById('acordeon-municipios');
    if (!acordeon) return;
    acordeon.innerHTML = '';
    Object.entries(datasetEdomex).sort((a, b) => b[1].itm - a[1].itm).forEach(([name, data]) => {
        const region = Object.entries(municipiosPorRegion).find(([r, munis]) => munis.some(m => m.nom === name));
        const regionNombre = region ? region[0] : "Región General";
        acordeon.appendChild(crearAcordeonItem(name, data, regionNombre, coloresRegiones[regionNombre] || "#555"));
    });
}

function renderAcordeonPorRegion(regionNombre) {
    const acordeon = document.getElementById('acordeon-municipios');
    if (!acordeon) return;
    acordeon.innerHTML = '';
    const color = coloresRegiones[regionNombre];
    const munis = municipiosPorRegion[regionNombre] || [];

    const conDatos = munis.filter(m => datasetEdomex[m.nom]).sort((a, b) => datasetEdomex[b.nom].itm - datasetEdomex[a.nom].itm);
    const sinDatos = munis.filter(m => !datasetEdomex[m.nom]);

    conDatos.forEach(m => acordeon.appendChild(crearAcordeonItem(m.nom, datasetEdomex[m.nom], regionNombre, color)));

    if (sinDatos.length > 0) {
        const sep = document.createElement('div');
        sep.style.cssText = 'padding:0.4rem 0.5rem; font-size:0.75rem; color:var(--text2); text-transform:uppercase; margin-top:0.5rem;';
        sep.textContent = `Otros municipios de la región (${sinDatos.length})`;
        acordeon.appendChild(sep);

        sinDatos.forEach(m => {
            const item = document.createElement('div');
            item.className = 'acordeon-item';
            item.innerHTML = `
                <div class="acordeon-header" style="cursor:default; opacity:0.55;">
                    <div>
                        <div class="acordeon-title-main">${m.nom}</div>
                        <div class="acordeon-title-sub" style="color:${color};">${regionNombre}</div>
                    </div>
                    <span class="acordeon-badge" style="background:rgba(255,255,255,0.08); color:var(--text2); font-size:0.7rem;">Sin incidentes</span>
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
                <div class="acordeon-title-sub" style="color:${color}; font-weight:500;">${regionNombre}</div>
            </div>
            <span class="acordeon-badge" style="background:${color}; color:#fff;">${data.itm}</span>
        </button>
        <div class="acordeon-body">
            <div class="acordeon-content">
                <p style="margin-bottom:0.5rem;"><strong>⚠️ Seguridad:</strong> ${data.violencia}</p>
                <p style="margin-bottom:0.5rem;"><strong>💧 Social:</strong> ${data.conflictos}</p>
                <p style="margin-bottom:0rem;"><strong>🏛️ Institucional:</strong> ${data.gobernabilidad}</p>
            </div>
        </div>`;
    return item;
}

function renderizarTabla() {
    const tablaItm = document.getElementById('table-body-itm');
    if (!tablaItm) return;
    tablaItm.innerHTML = '';
    Object.entries(datasetEdomex).sort((a, b) => b[1].itm - a[1].itm).forEach(([name, data]) => {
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
    switchSidebarTab('focos', document.querySelector('[onclick*="switchSidebarTab(\'focos\'"]'));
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

// Leyenda flotante sobre el mapa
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
    return div;
};
leyendaRegiones.addTo(mapEdomex);

// Disparo Inicial de la UI
window.addEventListener('DOMContentLoaded', function() {
    renderRegionSummary(null);
    renderAcordeonCompleto();
    renderizarTabla();
    renderizarEmociones();
});