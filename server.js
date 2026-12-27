
const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Serve LearnHub frontend
app.use(express.static(path.join(__dirname, "app")));

// Backend health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "LearnHub backend is running"
    });
});


// EC2 Server Information API
app.get("/api/server-info", async (req, res) => {
    try {
        // Get IMDSv2 token
        const tokenResponse = await fetch(
            "http://169.254.169.254/latest/api/token",
            {
                method: "PUT",
                headers: {
                    "X-aws-ec2-metadata-token-ttl-seconds": "21600"
                }
            }
        );

        if (!tokenResponse.ok) {
            throw new Error("Unable to get EC2 metadata token");
        }

        const token = await tokenResponse.text();

        // Fetch EC2 metadata
        const headers = {
            "X-aws-ec2-metadata-token": token
        };

        const [instanceId, publicIp, availabilityZone] =
            await Promise.all([
                fetch("http://169.254.169.254/latest/meta-data/instance-id", { headers }),
                fetch("http://169.254.169.254/latest/meta-data/public-ipv4", { headers }),
                fetch("http://169.254.169.254/latest/meta-data/placement/availability-zone", { headers })
            ]);

        if (!instanceId.ok || !publicIp.ok || !availabilityZone.ok) {
            throw new Error("Unable to fetch EC2 metadata");
        }

        const [id, ip, az] = await Promise.all([
            instanceId.text(),
            publicIp.text(),
            availabilityZone.text()
        ]);

        res.json({
            serverName: "LearnHub Web Server",
            publicIp: ip,
            availabilityZone: az,
            status: "Running"
        });

    } catch (error) {
        console.error("EC2 metadata error:", error.message);

        res.status(503).json({
            error: "EC2 server information is unavailable"
        });
    }
});

// Start server only when executed directly
if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`LearnHub server running on port ${PORT}`);
    });
}

// Export app for automated testing
module.exports = app;