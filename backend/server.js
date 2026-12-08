
import dns from "node:dns";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { createServer } from "node:http";
import { Server } from "socket.io";

// Load environment variables from backend/.env
dotenv.config({
    path: fileURLToPath(new URL("./.env", import.meta.url))
});

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

// Server port
const PORT = process.env.PORT || 5001;

// Create HTTP server
const server = createServer(app);

// Create Socket.IO server
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5174"
        ],
        credentials: true
    }
});

// Socket authentication
io.use(socketAuth);

// Handle socket connection
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
    console.log("Authenticated user:", socket.user.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start server
async function startServer() {
    try {
        // Configure MongoDB DNS servers
        const dnsServers = (process.env.MONGO_DNS_SERVERS || "")
            .split(",")
            .map((server) => server.trim())
            .filter(Boolean);

        if (dnsServers.length > 0) {
            dns.setServers(dnsServers);
        }

        // Connect MongoDB
        await connectDB();

        // Start HTTP and Socket.IO server
        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error.message);
        process.exit(1);
    }
}

startServer();
