import { run } from "../db.js";

export async function addIncome(env, workspaceId, data) {

    const now = new Date().toISOString();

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
            workspaceId,
            crypto.randomUUID(),
            data.account_id,
            "INCOME",
            data.income_source_id || null,
            data.amount,
            data.description || "",
            "",
            0,
            0,
            0,
            now,
            now
        ]
    );

    // افزایش موجودی حساب
    await run(
        env,
        `UPDATE accounts
         SET current_balance=current_balance+?
         WHERE id=? AND workspace_id=?`,
        [
            data.amount,
            data.account_id,
            workspaceId
        ]
    );

}