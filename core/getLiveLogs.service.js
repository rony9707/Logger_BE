import { LogSchema } from "@models/model_log";
export const getLogStats = async (matchStage) => {
    // Implementation for fetching log stats
    return LogSchema.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: "$db_logType",
                count: { $sum: 1 },
            },
        },
        {
            $group: {
                _id: null,
                total: { $sum: "$count" },
                logs: { $push: { type: "$_id", count: "$count" } },
            },
        },
        { $unwind: "$logs" },
        {
            $project: {
                _id: 0,
                logType: "$logs.type",
                count: "$logs.count",
                percentage: {
                    $round: [
                        { $multiply: [{ $divide: ["$logs.count", "$total"] }, 100] },
                        2,
                    ],
                },
            },
        },
        { $sort: { count: 1 } },
    ]);
};
