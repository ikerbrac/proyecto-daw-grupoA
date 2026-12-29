export function loggerIp(req, res, next){
    res.on('finish', () => {
        console.log(`${req.ip} ${req.method} ${req.originalUrl}->${res.statusCode}`);
    });
    next();
}