import dns from "node:dns";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5001;

async function startServer() {
    try {
        const dnsServers = (process.env.MONGO_DNS_SERVERS || "")
            .split(",")
            .map((server) => server.trim())
            .filter(Boolean);

        if (dnsServers.length > 0) {
            dns.setServers(dnsServers);
        }

        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Unable to connect to MongoDB:", error.message);
        process.exitCode = 1;
    }
}

startServer();
