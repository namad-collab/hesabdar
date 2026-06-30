import { ok, error } from "../utils.js";
import { query, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

import {
    getAccounts,
    createAccount,
    deleteAccount
} from "./api/accounts.js";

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
        AND is_active=1
        ORDER BY id DESC`,
        [WORKSPACE_ID]
    );

    return ok(result.results);
}

export async function createAccount(request, env) {

    const body = await request.json();

    return ok({
        message: "حساب با موفقیت ایجاد شد.",
        id: result.meta.last_row_id
    });

}

export async function deleteAccount(request, env) {

    const { id } = await request.json();

    await run(
        env,
        `UPDATE accounts
        SET is_active=0
        WHERE id=?
        AND workspace_id=?`,
        [id, WORKSPACE_ID]
    );

    return ok({
        message: "حساب حذف شد."
    });

}



