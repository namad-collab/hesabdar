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

    const balance = Number(body.opening_balance || 0);

    const result = await run(env, `
        INSERT INTO accounts(
            workspace_id,
            name,
            account_type,
            currency,
            project_name,
            opening_balance,
            current_balance,
            created_at
        )
        VALUES(?,?,?,?,?,?,?,?)
    `, [
        WORKSPACE_ID,
        body.name,
        body.account_type,
        body.currency || "IRR",
        body.project_name || null,
        balance,
        balance,
        new Date().toISOString()
    ]);

    return ok({
        message: "حساب ساخته شد",
        id: result.meta.last_row_id
    });
}

export async function deleteAccount(request, env) {

    const body = await request.json();

    await run(

        env,

        `
        UPDATE accounts
        SET is_active=0
        WHERE id=?
        AND workspace_id=?
        `,

        [

            body.id,
            WORKSPACE_ID

        ]

    );

    return ok({

        message:"حساب حذف شد."

    });

}

export async function updateAccount(request, env) {

    const body = await request.json();

    await run(
        env,
        `
        UPDATE accounts
        SET

            name=?,
            account_type=?,
            currency=?,
            project_name=?

        WHERE id=?
        AND workspace_id=?
        `,
        [

            body.name,
            body.account_type,
            body.currency,
            body.project_name,

            body.id,
            WORKSPACE_ID

        ]
    );

    return ok({

        message: "حساب ویرایش شد."

    });

}