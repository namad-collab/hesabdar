export async function api(request) {

    const url = new URL(request.url);

    switch (url.pathname) {

        case "/api/ping":

            return Response.json({
                success: true,
                version: "0.2.0"
            });

        default:

            return Response.json({
                success: false,
                message: "API Not Found"
            }, {
                status: 404
            });

    }

}