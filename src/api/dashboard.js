import { ok } from "../utils.js";
import { first } from "../db.js";
import { WORKSPACE_ID } from "../config.js";
import { now } from "../services/dateService.js";

export async function getDashboard(env) {

    const d = now();

    const balance = await first(
        env,
        `
        SELECT IFNULL(SUM(current_balance),0) total
        FROM accounts
        WHERE workspace_id=?
        AND is_active=1
        `,
        [WORKSPACE_ID]
    );

    const accounts = await first(
        env,
        `
        SELECT COUNT(*) total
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
        AND shamsi_date=?
        `,
        [
            WORKSPACE_ID,
            d.shamsi
        ]
    );

    const expenseToday = await first(
        env,
        `
        SELECT IFNULL(SUM(amount),0) total
        FROM transactions
        WHERE workspace_id=?
        AND type='EXPENSE'
        AND shamsi_date=?
        `,
        [
            WORKSPACE_ID,
            d.shamsi
        ]
    );

    const usdt = await first(
        env,
        `
        SELECT IFNULL(SUM(current_balance),0) total
        FROM accounts
        WHERE workspace_id=?
        AND is_active=1
        AND currency='USDT'
        `,
        [WORKSPACE_ID]
    );

    return ok({

        version: "0.7.2",

        totalBalance: Number(balance.total),

        accounts: Number(accounts.total),

        incomeToday: Number(incomeToday.total),

        expenseToday: Number(expenseToday.total),

        usdtBalance: Number(usdt.total)

    });

}