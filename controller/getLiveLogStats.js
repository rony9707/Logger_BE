import { getLogStats } from "@core/getLiveLogs.service";
import { socket } from "@utils/socket";
import { saveErrorLogInDB } from "@utils/saveErrorInDb";
export const getLiveLogStats = async (req, res) => {
    try {
        const { date } = req.query;
        const selectedDate = date ? new Date(date) : null;
        const stats = await generateLiveLogStats(selectedDate);
        res.status(200).json({ success: true, stats });
    }
    catch (err) {
        try {
            await saveErrorLogInDB(err, req);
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
export async function generateLiveLogStats(selectedDate) {
    let matchStage = {};
    if (selectedDate) {
        selectedDate.setHours(0, 0, 0, 0);
        const nextDate = new Date(selectedDate);
        nextDate.setDate(selectedDate.getDate() + 1);
        matchStage = {
            db_dtecre: {
                $gte: selectedDate,
                $lt: nextDate,
            },
        };
    }
    const stats = await getLogStats(matchStage);
    //Emit stats to clients in real-time
    const io = socket.getIO();
    io.emit("logStats", stats);
    return stats;
}
