const API_BASE = "http://localhost:3000";

/* ---------------- Create Vehicle ---------------- */

async function createVehicle() {
    const vin = document.getElementById("vin").value;
    const model = document.getElementById("model").value;

    const response = await fetch(`${API_BASE}/vehicles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vin, model })
    });

    const data = await response.json();

    document.getElementById("vehicleResult").innerText =
        response.ok ? `Vehicle Created! ID: ${data.id}` : data.error;
}

/* ---------------- Submit Telemetry ---------------- */

async function submitTelemetry() {
    const id = document.getElementById("vehicleId").value;

    const telemetry = {
        speed: Number(document.getElementById("speed").value),
        engineTemperature: Number(document.getElementById("engineTemperature").value),
        batteryVoltage: Number(document.getElementById("batteryVoltage").value),
        fuelLevel: Number(document.getElementById("fuelLevel").value),
        recordedAt: new Date().toISOString()
    };

    const response = await fetch(`${API_BASE}/vehicles/${id}/telemetry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(telemetry)
    });

    const data = await response.json();

    document.getElementById("telemetryResult").innerText =
        response.ok ? "Telemetry Stored Successfully!" : data.error;
}

/* ---------------- Get Telemetry ---------------- */

async function getTelemetry() {
    const id = document.getElementById("viewVehicleId").value;

    const response = await fetch(`${API_BASE}/vehicles/${id}/telemetry?limit=10`);
    const data = await response.json();

    const tableBody = document.querySelector("#telemetryTable tbody");
    tableBody.innerHTML = "";

    data.forEach(item => {
        const row = `
            <tr>
                <td>${item.speed}</td>
                <td>${item.engine_temperature}</td>
                <td>${item.battery_voltage}</td>
                <td>${item.fuel_level}</td>
                <td>${new Date(item.recorded_at).toLocaleString()}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}