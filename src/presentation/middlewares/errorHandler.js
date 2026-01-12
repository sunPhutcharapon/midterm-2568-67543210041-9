function errorHandler(err, req, res, next) {
    const message = err.message || 'Internal server error';

    let status = 500;
    if (message.includes('Invalid')) status = 400;
    if (message.includes('not found')) status = 404;
    if (message.includes('exists')) status = 409;

    res.status(status).json({ error: message });
}

module.exports = errorHandler;
