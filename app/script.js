
async function loadServerInfo() {
    try {
        const response = await fetch("/api/server-info");

        if (!response.ok) {
            throw new Error("Server information unavailable");
        }

        const data = await response.json();

        document.getElementById("server-name").textContent =
            data.serverName;

        document.getElementById("public-ip").textContent =
            data.publicIp;

        document.getElementById("availability-zone").textContent =
            data.availabilityZone;

        document.getElementById("server-status").textContent =
            data.status;

    } catch (error) {
        console.error("Server information error:", error);

        document.getElementById("server-name").textContent = "Unavailable";
        document.getElementById("public-ip").textContent = "Unavailable";
        document.getElementById("availability-zone").textContent = "Unavailable";
        document.getElementById("server-status").textContent = "Unavailable";
    }
}

loadServerInfo();

