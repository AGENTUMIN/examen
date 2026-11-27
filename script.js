            document.addEventListener("DOMContentLoaded", () => {
                // Datos: única fuente para textos y cuadrículas
                const datos = {
                    universidades: { total: 1504, origen: 186, destino: 84 },
                    escuelas: { total: 303, origen: 155, destino: 74 },
                };

                document.querySelectorAll("[data-dato]").forEach((el) => {
                    const [grupo, campo] = el.dataset.dato.split(".");
                    el.textContent = datos[grupo][campo];
                });

                // Cuadrículas de ranking
                const ranking = (id, { total, origen, destino }) => {
                    const min = Math.min(origen, destino);
                    const max = Math.max(origen, destino);
                    const celdas = Array.from({ length: total }, (_, i) => {
                        const n = i + 1;
                        const clase = n === destino ? "destino" : n === origen ? "origen" : n > min && n < max ? "entre" : "";
                        return `<span class="${clase}">${n}</span>`;
                    });
                    document.getElementById(id).innerHTML = celdas.join("");
                };

                ranking("universidades", datos.universidades);
                ranking("escuelas", datos.escuelas);

const radar = (id, labels, origen, destino) =>
  new Chart(document.getElementById(id), {
    type: "radar",
    data: {
      labels,
      datasets: [
        {
          label: "Origen",
          data: origen,
          borderColor: "rgb(54, 162, 235)",
          backgroundColor: "rgba(54, 162, 235, 0.2)",
        },
        {
          label: "Destino",
          data: destino,
          borderColor: "rgb(255, 99, 132)",
          backgroundColor: "rgba(255, 99, 132, 0.2)",
        },
      ],
    },
  });

radar(
  "comparaUniversidades",
  [
    "Citaciones por Facultad",
    "Reputación de Empleador",
    "Reputación Académica",
    "Empleabilidad",
    "Sustentabilidad",
    "Red de Investigación Internacional",
    "Proporción de Profesorado Internacional",
  ],
  [16, 85, 92, 95, 66, 76, 10],
  [2, 91, 98, 99, 71, 75, 71]
);

radar(
  "comparaEscuelas",
  [
    "Citaciones por Facultad",
    "Reputación de Empleador",
    "Reputación Académica",
    "Empleabilidad",
    "Sustentabilidad",
    "Red de Investigación Internacional",
    "Proporción de Profesorado Internacional",
  ],
  [16, 79, 52, 81, 56, 55, 40],
  [2, 83, 60, 19, 96, 27, 100]
);



                // Mapa
                const map = L.map("map").setView([-34.599722, -58.373056], 3);

                L.tileLayer(
                    "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
                    { maxZoom: 16, attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ" }
                ).addTo(map);

                L.marker([-34.599722, -58.373056])
                    .addTo(map)
                    .bindPopup("<b>Universidad de Buenos Aires</b><br />Facultad de Arquitectura y Urbanismo.")
                    .openPopup();
            });
        
