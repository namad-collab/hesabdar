import { ok, error } from "../utils.js";
import { query, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

const WORKSPACE_ID = 1;

export async function getAccounts(env) {

    const result = await query(
        env,
        `SELECT
            id,
            name,
            account_type,
            opening_balance,
            current_balance,
            is_active
        FROM accounts
        WHERE workspace_id=?
        ORDER BY id DESC`,
        [WORKSPACE_ID]
    );

    return ok(result.results);
}

export async function createAccount(request, env) {

    const body = await request.json();

    return ok(body);

}

