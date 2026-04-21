import { LogSchema } from "@models/model_log";
import { buildLogQuery, getPagination } from "../core/getLogs.service";
export const getLogs = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const { skip, limitNumber, pageNumber } = getPagination(page, limit);
        const query = buildLogQuery(req.query);
        const logs = await LogSchema.find(query)
            .select({
            _id: 0,
            __v: 0,
        })
            .sort({ db_dtecre: -1 })
            .skip(skip)
            .limit(limitNumber)
            .lean();
        const total = await LogSchema.countDocuments(query);
        res.status(200).json({
            success: true,
            data: logs,
            pagination: {
                total,
                page: pageNumber,
                limit: limitNumber,
                totalPages: Math.ceil(total / limitNumber),
            },
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch logs",
            error: error.message,
        });
    }
};
