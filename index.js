import "@config/env";
import express from "express";
import http from "http";
import cors from "cors";
import mongoose from "mongoose";
import { socket } from "@utils/socket";
import logRoute from "./routes/logRoutes";
import { Environment } from "@common/enums/environment.enum";
const app = express();
// Create HTTP server using Express
const server = http.createServer(app);
// Enable CORS for frontend with credentials
app.use(cors({
    origin: process.env.frontEndConnectionString,
    credentials: true,
}));
// Parse incoming JSON requests
app.use(express.json());
// Register log routes
app.use("/logs", logRoute);
// Connect to MongoDB and start the server
mongoose
    .connect(process.env.DBConnectionString)
    .then(() => {
    console.log("Connected to MongoDB");
    // Initialize Socket.IO and listen for client connections
    const io = socket.init(server);
    io.on("connection", (socket) => {
        console.log("Client connected:", socket.id);
    });
    // Start server on specified port
    server.listen(process.env.PORT, () => {
        if (process.env.ENV == Environment.Production) {
            console.log(`Server running on ${process.env.ENV} environment`);
        }
        else {
            console.log(`Server running on port ${process.env.PORT} in ${process.env.ENV} mode`);
        }
    });
})
    .catch((err) => {
    console.error("DB Connection failed:", err);
});
