export function ok(data = {}) {

    return Response.json({
        success: true,
        data
    });

}

export function error(message, status = 400) {

    return Response.json({
        success: false,
        message
    }, {
        status
    });

}