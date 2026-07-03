import { ok, error } from "../utils.js";
import { query, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

export async function getAccounts(env) {

    const result = await query(
        env,
        `SELECT
            id,
            name,
            account_type,
            currency,
            project_name,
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

    if (!body.name?.trim())
        return error("نام حساب الزامی است.");

    if (!body.account_type?.trim())
        return error("نوع حساب الزامی است.");

    const balance = Number(body.opening_balance || 0);

    const currency =
        body.currency || "IRR";

    const project =
        body.project_name || null;

    const result = await run(
        env,
        `INSERT INTO accounts(
            workspace_id,
            name,
            account_type,
            currency,
            project_name,
            opening_balance,
            current_balance,
            created_at
        )
        VALUES(?,?,?,?,?,?,?,?)`,
        [
            WORKSPACE_ID,
            body.name.trim(),
            body.account_type,
            currency,
            project,
            balance,
            balance,
            new Date().toISOString()
        ]
    );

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
        [
            id,
            WORKSPACE_ID
        ]
    );

    return ok({

        message: "حساب حذف شد."

    });

}