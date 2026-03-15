console.log("JS carregado com sucesso!");

async function carregarGeoJSON() {

  const response = await fetch("http://localhost:3000/dados"); // Pode ser alterado para outro host
  const geojson = await response.json();

  console.log(geojson);

  processarDados(geojson);

  L.geoJSON(geojson).addTo(map);

}

function processarDados(geojson) { // Apresnetar dados da área do mapa no console (necessário usar o F12)

  geojson.features.forEach(feature => {

    const propriedades = feature.properties;
    const geometria = feature.geometry;

    console.log("Nome:", propriedades.nome);
    console.log("Coordenadas:", geometria.coordinates);

    const area = turf.area(feature);
    console.log("Área:", area);

  });

}

const map = L.map('map').setView([-10.9, -37.07], 13); // Uma visão padrão de mapa

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
.addTo(map);

const drawnItems = new L.FeatureGroup();
map.addLayer(drawnItems);

const drawControl = new L.Control.Draw({

  draw: {
    polygon: false,
    polyline: false,
    circle: false,
    marker: false,
    rectangle: true
  },

  edit: {
    featureGroup: drawnItems
  }

});

map.addControl(drawControl);

map.on(L.Draw.Event.CREATED, function (event) {

  const layer = event.layer;

  drawnItems.addLayer(layer);

  console.log("Retângulo desenhado!"); // Apresentado no console do navegador

  const bounds = layer.getBounds();

  console.log("Limites:", bounds);

});

const coords = layer.getLatLngs();

console.log("Coordenadas:", coords);

const geojson = layer.toGeoJSON();

const area = turf.area(geojson);

console.log("Área em m²:", area);