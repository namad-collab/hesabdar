import { ok, error } from "../utils.js";
import { query, run } from "../db.js";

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

// export async function createAccount(request, env) {

//     const body = await request.json();

//     return ok(body);

// }

export async function createAccount(request, env) {

    return ok({
        test: "createAccount reached"
    });

    const body = await request.json();

    if (!body.name?.trim())
        return error("نام حساب الزامی است.");

    if (!body.account_type?.trim())
        return error("نوع حساب الزامی است.");

    const balance = Number(body.opening_balance || 0);


    const sql = `
        INSERT INTO accounts(
            workspace_id,
            name,
            account_type,
            opening_balance,
            current_balance,
            created_at
        )
        VALUES(?,?,?,?,?,?)
        `;

return ok({
    sql,
    params: [
        WORKSPACE_ID,
        body.name.trim(),
        body.account_type,
        balance,
        balance,
        new Date().toISOString()
    ]
});

   try {

    const result = await run(
        env,
        sql,
        params
    );

    return ok(result);

} catch (e) {

    return Response.json({
        message: e.message,
        stack: e.stack,
        cause: String(e)
    }, { status: 500 });

}
    return ok({
        message: "حساب ایجاد شد."
    });
}
