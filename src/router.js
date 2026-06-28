import { api } from "./api.js";

export async function router(request, env) {

    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
        return api(request, env);
    }

    return new Response("Not Found", {
        status: 404
    });

}