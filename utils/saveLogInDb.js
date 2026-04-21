import { LogSchema } from "@models/model_log";
export const saveLog = async (log) => {
    const logDoc = new LogSchema(log);
    await logDoc.save();
};
