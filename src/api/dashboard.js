import { ok } from "../utils.js";
import { first } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

export async function getDashboard(env) {

    const balance = await first(
        env,
        `
        SELECT
            IFNULL(SUM(current_balance),0) total
        FROM accounts
        WHERE workspace_id=?
        AND is_active=1
        `,
        [WORKSPACE_ID]
    );

    const accounts = await first(
        env,
        `
        SELECT
            COUNT(*) total
        FROM accounts
        WHERE workspace_id=?
        AND is_active=1
        `,
        [WORKSPACE_ID]
    );

    const incomeToday = await first(
    env,
    `
    SELECT IFNULL(SUM(amount),0) total
    FROM transactions
    WHERE workspace_id=?
    AND type='INCOME'
    AND shamsi_date=(
        SELECT shamsi_date
        FROM transactions
        ORDER BY id DESC
        LIMIT 1
    )
    `,
    [WORKSPACE_ID]
);

const expenseToday = await first(
        env,
        `
        SELECT IFNULL(SUM(amount),0) total
        FROM transactions
        WHERE workspace_id=?
        AND type='EXPENSE'
        AND shamsi_date=(
            SELECT shamsi_date
            FROM transactions
            ORDER BY id DESC
            LIMIT 1
        )
        `,
        [WORKSPACE_ID]
    );

    return ok({

        version: "0.4.0",

        totalBalance: balance.total,

        accounts: accounts.total,

        incomeToday: incomeToday.total,

        expenseToday: expenseToday.total

    });

}