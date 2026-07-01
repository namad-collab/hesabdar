import { ok } from "../utils.js";
import { query } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

export async function getTransactions(env) {

    const result = await query(
        env,
        `
        SELECT

            t.id,

            t.shamsi_date,

            t.type,

            a.name account_name,

            t.amount,

            t.description

        FROM transactions t

        JOIN accounts a
            ON a.id=t.account_id

        WHERE t.workspace_id=?

        ORDER BY t.id DESC
        `,
        [WORKSPACE_ID]
    );

    return ok(result.results);

}