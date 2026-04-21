import { Schema, model } from "mongoose";
const logsSchema = new Schema({
    db_module: { type: String, required: true },
    db_serviceName: { type: String, required: true },
    db_logType: {
        type: String,
        required: true,
        enum: ["success", "error", "warning", "info"],
    },
    db_username: { type: String },
    db_dtecre: { type: Date, required: true },
    db_logmsg: { type: String, required: true },
    db_ip: { type: String },
    db_route: { type: String },
    db_sessionId: { type: String },
});
export const LogSchema = model("log", logsSchema);
