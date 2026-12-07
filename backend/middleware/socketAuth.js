
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        // Get cookies from frontend
        const cookieHeader = socket.handshake.headers.cookie || "";

        // Get token from cookie
        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.trim()
            .substring(6);

        // Check token
        if (!token) {
            console.log("Authentication required");
            return next(new Error("Authentication required"));
        }

        // Verify JWT token
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        // Store user details
        socket.user = decoded;

        console.log("Socket authenticated:", socket.user.id);

        next();

    } catch (error) {
        console.log("Socket authentication error:", error.message);
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;
