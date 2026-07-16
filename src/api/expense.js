import { ok } from "../utils.js";
import { query, first, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

import { decreaseBalance, recalculateBalance } from "../services/accountService.js";
import { now } from "../services/dateService.js";
import { setTransactionTags } from "../services/tagService.js";

import {

    createTag,
    setTransactionTags

} from "../services/tagService.js";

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

    for (const row of result.results) {

        const tags = await query(
            env,
            `
            SELECT

                tg.id,
                tg.title,
                tg.color

            FROM transaction_tags tt

            INNER JOIN tags tg
                ON tg.id = tt.tag_id

            WHERE tt.transaction_id=?
            `,
            [
                row.id
            ]
        );

        row.tags = tags.results;

        }

    return ok(result.results);

}

/* ===========================================
   ثبت هزینه
=========================================== */

export async function createExpense(request, env) {

    const body = await request.json();

    const d = now();
    const documentNo = crypto.randomUUID();

     const insert = await run(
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

    const tagIds = [];
    for (const title of body.tags || []) {
        const id = await createTag(
            env,
            WORKSPACE_ID,
            title
        );
        tagIds.push(id);

    }

    await setTransactionTags(
        env,
        transactionId,
        tagIds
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