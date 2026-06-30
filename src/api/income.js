import { ok, error } from "../utils.js";
import { run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

export async function createIncome(request, env) {

   try {

    const body = await request.json();

    const amount = Number(body.amount);

    if (!body.account_id)
        return error("حساب انتخاب نشده است.");

    if (amount <= 0)
        return error("مبلغ نامعتبر است.");

    const now = new Date();

    // ثبت تراکنش
    await run(
        env,
        `INSERT INTO transactions(
            workspace_id,
            document_no,
            account_id,
            type,
            income_source_id,
            amount,
            description,
            shamsi_date,
            sh_year,
            sh_month,
            sh_day,
            gregorian_date,
            created_at
        )
        VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [
            WORKSPACE_ID,
            crypto.randomUUID(),
            body.account_id,
            "INCOME",
            body.income_source_id || null,
            amount,
            body.description || "",
            "",
            0,
            0,
            0,
            now.toISOString(),
            now.toISOString()
        ]
    );

    // افزایش موجودی حساب
    await run(
        env,
        `UPDATE accounts
         SET current_balance = current_balance + ?
         WHERE id = ?
         AND workspace_id = ?`,
        [
            amount,
            body.account_id,
            WORKSPACE_ID
        ]
    );

    return ok({
        message: "درآمد ثبت شد."
    });

    } catch (e) {

        return Response.json({
            error: e.message
        }, { status: 500 });

    }

}
