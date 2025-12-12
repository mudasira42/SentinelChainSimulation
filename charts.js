let radarChart, severityChart;

function updateCharts(radarData, severity) {

    // Radar Chart
    if (radarChart) radarChart.destroy();
    radarChart = new Chart(document.getElementById("radarChart"), {
        type: "radar",
        data: {
            labels: ["Pattern", "Behavior", "Anomaly", "Risk"],
            datasets: [{
                label: "Threat Scores",
                data: radarData,
                borderColor: "#0ff",
                backgroundColor: "rgba(0,255,255,0.3)"
            }]
        }
    });

    // Severity Chart
    if (severityChart) severityChart.destroy();
    severityChart = new Chart(document.getElementById("severityChart"), {
        type: "bar",
        data: {
            labels: ["Severity"],
            datasets: [{
                label: severity,
                data: [Math.random() * 100],
                backgroundColor: severity === "Critical" ? "red" :
                                 severity === "High" ? "orange" :
                                 severity === "Medium" ? "yellow" : "green"
            }]
        }
    });
}
