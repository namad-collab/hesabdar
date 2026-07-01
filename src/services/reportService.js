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