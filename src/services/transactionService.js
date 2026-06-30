import { run } from "../db.js";
import { increaseBalance } from "./accountService.js";
import { decreaseBalance } from "./accountService.js";

export async function addExpense(env, workspaceId, data) {

    const now = new Date().toISOString();

    // ثبت تراکنش
    await run(
        env,
        `INSERT INTO transactions(
            workspace_id,
            document_no,
            account_id,
            type,
            expense_category_id,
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
            "EXPENSE",
            data.expense_category_id || null,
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

    // کاهش موجودی حساب
    await decreaseBalance(
        env,
        workspaceId,
        data.account_id,
        data.amount
    );

}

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
   await increaseBalance(
    env,
    workspaceId,
    data.account_id,
    data.amount
    );

}