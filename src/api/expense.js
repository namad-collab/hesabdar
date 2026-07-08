import { ok } from "../utils.js";
import { query, first, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

import { decreaseBalance, recalculateBalance } from "../services/accountService.js";
import { now } from "../services/dateService.js";
import { saveTransactionTags } from "../services/tagService.js";

/* ===========================================
   لیست هزینه‌ها
=========================================== */

export async function getExpense(env) {

    const result = await query(
        env,
        `
        SELECT

            t.id,
            t.account_id,
            a.name account,
            a.project_name,
            t.amount,
            t.description,
            t.shamsi_date,
            t.gregorian_date

        FROM transactions t

        INNER JOIN accounts a
            ON a.id=t.account_id

        WHERE
            t.workspace_id=?
            AND t.type='EXPENSE'

        ORDER BY t.id DESC
        `,
        [WORKSPACE_ID]
    );

    return ok(result.results);

}

/* ===========================================
   ثبت هزینه
=========================================== */

export async function createExpense(request, env) {

    const body = await request.json();

    const d = now();
    const documentNo = crypto.randomUUID();

     const transactionId = await run(
        env,
        `
        INSERT INTO transactions(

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

        VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
        `,
        [

            WORKSPACE_ID,

                documentNo,

                null,

                body.account_id,

                "EXPENSE",

                Number(body.amount),

                body.description || "",

                d.shamsi,

                d.sh_year,

                d.sh_month,

                d.sh_day,

                d.gregorian,

                d.gregorian

        ]
    );

    const transactionId = insert.meta.last_row_id;
    await saveTransactionTags(
        env,
        WORKSPACE_ID,
        transactionId,
        body.tags
    );

    await decreaseBalance(

        env,
        WORKSPACE_ID,
        body.account_id,
        Number(body.amount)

    );

    return ok({

        message: "هزینه ثبت شد."

    });

}

/* ===========================================
   ویرایش هزینه
=========================================== */

export async function updateExpense(request, env){

    const body = await request.json();

    const old = await first(

        env,

        `
        SELECT *

        FROM transactions

        WHERE id=?
        `,

        [

            body.id

        ]

    );

    if(!old)
        return ok({message:"یافت نشد."});

    await run(

        env,

        `
        UPDATE transactions

        SET

            account_id=?,
            amount=?,
            description=?

        WHERE id=?
        `,

        [

            body.account_id,

            Number(body.amount),

            body.description,

            body.id

        ]

    );

    await recalculateBalance(

        env,

        WORKSPACE_ID,

        body.account_id

    );

    return ok({

        message:"هزینه ویرایش شد."

    });

}

/* ===========================================
   حذف هزینه
=========================================== */

export async function deleteExpense(request,env){

    const body = await request.json();

    const expense = await first(

        env,

        `
        SELECT *

        FROM transactions

        WHERE id=?
        `,

        [

            body.id

        ]

    );

    if(!expense){

        return ok({

            message:"یافت نشد."

        });

    }

    await run(

        env,

        `
        DELETE FROM transactions

        WHERE id=?
        `,

        [

            body.id

        ]

    );

    await recalculateBalance(

        env,

        WORKSPACE_ID,

        expense.account_id

    );

    return ok({

        message:"هزینه حذف شد."

    });

}