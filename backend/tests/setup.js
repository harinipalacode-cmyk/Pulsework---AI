
import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";

export const connectTestDB = async () => {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    const mongoURI = process.env.MONGO_TEST_URI;

    if (!mongoURI) {
        throw new Error("MONGO_TEST_URI is missing");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 15000
    });

    console.log("Atlas Test Database Connected");
};

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
    console.log("Test database cleared");
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("Test database disconnected");
};
