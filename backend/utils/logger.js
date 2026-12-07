
import winston from "winston";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";

// Get logs directory path
const logsDirectory = join(
    dirname(fileURLToPath(import.meta.url)),
    "../logs"
);

// Create logs directory if it does not exist
if (!fs.existsSync(logsDirectory)) {
    fs.mkdirSync(logsDirectory, { recursive: true });
}

// Create logger
const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        // Store error messages
        new winston.transports.File({
            filename: join(logsDirectory, "error.log"),
            level: "error"
        }),

        // Store all activity messages
        new winston.transports.File({
            filename: join(logsDirectory, "activity.log")
        }),

        // Display messages in terminal
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        })
    ]
});

export default logger;
