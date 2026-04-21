export const buildLogQuery = (queryParams) => {
    const { db_module, db_serviceName, db_logType, db_username, db_route, db_ip, db_sessionId, fromDate, toDate, dateOp } = queryParams;
    const query = {};
    // ------------------------
    // TEXT FILTERS
    // ------------------------
    if (db_module)
        query.db_module = String(db_module);
    if (db_serviceName)
        query.db_serviceName = String(db_serviceName);
    if (db_logType)
        query.db_logType = db_logType;
    if (db_username)
        query.db_username = String(db_username);
    if (db_route)
        query.db_route = String(db_route);
    if (db_sessionId)
        query.db_sessionId = String(db_sessionId);
    if (db_ip)
        query.db_ip = String(db_ip);
    // LIKE %text% equivalent
    if (queryParams.db_logmsg) {
        query.db_logmsg = {
            $regex: queryParams.db_logmsg,
            $options: 'i'
        };
    }
    // ------------------------
    // DATE UTILS (UTC SAFE)
    // ------------------------
    const startOfDayUTC = (date) => new Date(`${date}T00:00:00.000Z`);
    const endOfDayUTC = (date) => new Date(`${date}T23:59:59.999Z`);
    // ------------------------
    // DATE FILTER LOGIC
    // ------------------------
    if (dateOp) {
        switch (dateOp) {
            case 'eq': {
                if (!fromDate)
                    break;
                query.db_dtecre = {
                    $gte: startOfDayUTC(fromDate),
                    $lte: endOfDayUTC(fromDate)
                };
                break;
            }
            case 'lt': {
                if (!fromDate)
                    break;
                query.db_dtecre = {
                    $lt: startOfDayUTC(fromDate)
                };
                break;
            }
            case 'lte': {
                if (!fromDate)
                    break;
                query.db_dtecre = {
                    $lte: endOfDayUTC(fromDate)
                };
                break;
            }
            case 'gt': {
                if (!fromDate)
                    break;
                query.db_dtecre = {
                    $gt: endOfDayUTC(fromDate)
                };
                break;
            }
            case 'gte': {
                if (!fromDate)
                    break;
                query.db_dtecre = {
                    $gte: startOfDayUTC(fromDate)
                };
                break;
            }
            case 'between': {
                if (!fromDate || !toDate)
                    break;
                query.db_dtecre = {
                    $gte: startOfDayUTC(fromDate),
                    $lte: endOfDayUTC(toDate)
                };
                break;
            }
        }
    }
    return query;
};
export const getPagination = (page, limit) => {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;
    return { pageNumber, limitNumber, skip };
};
