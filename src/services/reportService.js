import { query } from "../db.js";

export async function transactions(
    env,
    workspaceId,
    filter
) {

    let sql = `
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
    `;

    const params = [workspaceId];

    if (filter.transactionType) {

        sql += ` AND t.type=?`;

        params.push(filter.transactionType);

    }

    if (filter.account) {

        sql += ` AND a.id=?`;

        params.push(filter.account);

    }

    if (filter.from) {

        sql += ` AND substr(t.gregorian_date,1,10)>=?`;

        params.push(filter.from);

    }

    if (filter.to) {

        sql += ` AND substr(t.gregorian_date,1,10)<=?`;

        params.push(filter.to);

    }

    if (filter.search) {

        sql += `
            AND(

                a.name LIKE ?

                OR

                t.description LIKE ?

            )
        `;

        params.push("%"+filter.search+"%");

        params.push("%"+filter.search+"%");

    }

    sql += `
        ORDER BY

            t.sh_year DESC,

            t.sh_month DESC,

            t.sh_day DESC,

            t.id DESC
    `;

    const result = await query(
        env,
        sql,
        params
    );

    return result.results;

}


export async function transfers(env, workspaceId) {

    const result = await query(
        env,
        `
        SELECT

            t.transfer_group,
            t.shamsi_date,
            t.gregorian_date,
            t.amount,
            t.description,

            a1.name AS from_account,
            a2.name AS to_account

        FROM transactions t

        LEFT JOIN accounts a1
            ON a1.id = t.account_id

        LEFT JOIN transactions t2
            ON t2.transfer_group = t.transfer_group
            AND t2.type = 'TRANSFER_IN'

        LEFT JOIN accounts a2
            ON a2.id = t2.account_id

        WHERE
            t.workspace_id = ?
            AND t.type = 'TRANSFER_OUT'

        ORDER BY t.id DESC
        `,
        [workspaceId]
    );

    return result.results;
}