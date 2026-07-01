import { run } from "../db.js";
import { now } from "./dateService.js";
import { increaseBalance } from "./accountService.js";
import { decreaseBalance } from "./accountService.js";

export async function transfer(env, workspaceId, data) {

    const d = now();

    const transferId = crypto.randomUUID();

    const amount = Number(data.amount);

    // ثبت برداشت از حساب مبدا
    await run(
        env,
        `INSERT INTO transactions(
            workspace_id,
            document_no,
            transfer_group,
            account_id,
            type,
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
            transferId + "-OUT",
            transferId,
            data.from_account_id,
            "TRANSFER_OUT",
            amount,
            data.description || "",
            d.shamsi,
            d.sh_year,
            d.sh_month,
            d.sh_day,
            d.gregorian,
            d.gregorian
        ]
    );

    // ثبت واریز به حساب مقصد
    await run(
        env,
        `INSERT INTO transactions(
            workspace_id,
            document_no,
            transfer_group,
            account_id,
            type,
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
            transferId + "-IN",
            transferId,
            data.to_account_id,
            "TRANSFER_IN",
            amount,
            data.description || "",
            d.shamsi,
            d.sh_year,
            d.sh_month,
            d.sh_day,
            d.gregorian,
            d.gregorian
        ]
    );

    // کاهش موجودی مبدا
    await decreaseBalance(
        env,
        workspaceId,
        data.from_account_id,
        amount
    );

    // افزایش موجودی مقصد
    await increaseBalance(
        env,
        workspaceId,
        data.to_account_id,
        amount
    );

}