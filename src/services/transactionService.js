import { run } from "../db.js";
import { increaseBalance } from "./accountService.js";
import { decreaseBalance } from "./accountService.js";
import { now } from "./dateService.js";


export async function addExpense(env, workspaceId, data) {

    const d = now();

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
            d.shamsi,
            d.sh_year,
            d.sh_month,
            d.sh_day,
            d.gregorian,
            d.gregorian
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

    const d = now();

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
            d.shamsi,
            d.sh_year,
            d.sh_month,
            d.sh_day,
            d.gregorian,
            d.gregorian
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