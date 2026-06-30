import { ok } from "../utils.js";

export async function ping() {

    return ok({
        version: "0.4.0",
        server_time: new Date().toISOString()
    });

}