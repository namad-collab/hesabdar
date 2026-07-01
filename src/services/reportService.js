import { query } from "../db.js";

export async function transactions(env, workspaceId) {

    const result = await query(
        env,
        `
        SELECT

        t.id,

        t.shamsi_date,

        t.gregorian_date,

        t.type,

        a.name account,

        t.amount,

        t.description

        FROM transactions t

        JOIN accounts a
            ON a.id=t.account_id

        WHERE t.workspace_id=?

        ORDER BY
            t.sh_year DESC,
            t.sh_month DESC,
            t.sh_day DESC,
            t.id DESC
        `,
        [workspaceId]
    );

    return result.results;

}