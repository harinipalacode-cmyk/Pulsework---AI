import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";

export const connectTestDB = async () => {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    await mongoose.connect(process.env.MONGO_TEST_URI);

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