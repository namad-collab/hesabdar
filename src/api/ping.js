import { ok } from "../utils.js";

export async function ping() {

    return ok({
        version: "0.2.5",
        server_time: new Date().toISOString()
    });

}