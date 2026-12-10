
import dns from "node:dns";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { createServer } from "node:http";
import { Server } from "socket.io";

dotenv.config({
    path: fileURLToPath(new URL("./.env", import.meta.url))
});

// Import application after loading environment variables
const { default: app } = await import("./app.js");
const { default: connectDB } = await import("./config/db.js");
const { default: socketAuth } = await import("./middleware/socketAuth.js");

const PORT = process.env.PORT || 5001;

// Allowed frontend origins
const allowedOrigins = (
    process.env.FRONTEND_ORIGIN ||
    "http://localhost:5173,http://localhost:5174"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

const server = createServer(app);

// Socket.IO configuration
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        credentials: true
    }
});

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    console.log("Authenticated user:", socket.user.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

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

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error.message);
        process.exit(1);
    }
}

startServer();
