export function sendSuccess(res, data, message = "Success", statusCode = 200, meta) {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
        ...(meta && { meta }),
    });
}
export function sendError(res, message, statusCode = 500, errors) {
    const body = {
        success: false,
        message,
        data: null,
    };
    if (errors !== undefined) {
        body["errors"] = errors;
    }
    return res.status(statusCode).json(body);
}
//# sourceMappingURL=response.js.map