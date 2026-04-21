import "@config/env";
import { Server as SocketIOServer } from "socket.io";
let io = null;
export const socket = {
    init(server) {
        io = new SocketIOServer(server, {
            cors: {
                origin: process.env.frontEndConnectionString,
                credentials: true,
            },
            transports: ["polling", "websocket"],
        });
        return io;
    },
    getIO() {
        if (!io) {
            throw new Error("Socket.io not initialized!");
        }
        return io;
    },
};
