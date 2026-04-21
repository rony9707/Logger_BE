const getClientIp = (req) => {
    return (req.headers["x-forwarded-for"]?.split(",")[0] ||
        req.socket.remoteAddress ||
        "");
};
export const buildLog = (req, body) => {
    const { level, message, meta } = body;
    return {
        db_module: meta?.module ?? "system4-module",
        db_serviceName: meta?.serviceName ?? "SYSTEM",
        db_logType: level,
        db_logmsg: message,
        db_ip: getClientIp(req),
        db_route: meta?.route ?? "general",
        db_username: meta?.username ?? "sys4",
        db_sessionId: meta?.sessionId ?? "sys",
        db_dtecre: new Date(),
    };
};
