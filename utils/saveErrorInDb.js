import { saveLog } from "./saveLogInDb";
export const saveErrorLogInDB = (error, req) => {
    saveLog({
        db_module: "log-Module",
        db_serviceName: "LOGGER",
        db_logType: "error",
        db_logmsg: error?.message || "Unknown error",
        db_ip: req.ip,
        db_route: req.originalUrl,
        db_username: req.user?.username ?? "",
        db_sessionId: req.cookies?.sessionId ?? "",
        db_dtecre: new Date(),
    });
};
