import { ok } from "../utils.js";
import { first, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

export async function getSettings(env) {

    const usdtRate = await first(env, `
        SELECT value
        FROM settings
        WHERE workspace_id=?
        AND key='USDT_RATE'
    `, [WORKSPACE_ID]);

    return ok({
        usdtRate: Number(usdtRate?.value || 0)
    });
}

export async function getSettings(env) {

    const usdtRate = await first(env, `
        SELECT value
        FROM settings
        WHERE workspace_id=?
        AND key='USDT_RATE'
    `, [WORKSPACE_ID]);

    return ok({
        usdtRate: Number(usdtRate?.value || 0)
    });
}