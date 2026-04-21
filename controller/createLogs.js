import "@config/env";
import { buildLog } from "@core/createLogs.service";
import { socket } from "@utils/socket";
import { saveErrorLogInDB } from "@utils/saveErrorInDb";
import { saveLog } from "@utils/saveLogInDb";
export const createLogs = async (req, res) => {
    try {
        const body = req.body;
        const log = buildLog(req, body);
        // Save log
        await saveLog(log);
        // Emit log to clients
        const io = socket.getIO();
        io.emit("newLog", log);
        // Update live stats (await if critical)
        //await generateLiveLogStats()
        return res.status(201).json({
            success: true,
            message: "Log created successfully",
        });
    }
    catch (error) {
        try {
            await saveErrorLogInDB(error, req); //save error log in DB
        }
        catch (dbError) {
            console.error("Failed to save error log:", dbError);
        }
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
