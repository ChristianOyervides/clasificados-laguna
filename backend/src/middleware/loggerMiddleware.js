export function loggerMiddleware(req, _res, next) {
    const hora = new Date().toISOString();
    console.log(`[${hora}] ${req.method} ${req.originalUrl}`);
    next();
}

export default loggerMiddleware;