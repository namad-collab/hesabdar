import { ok } from "../utils.js";
import { query, first, run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

import { decreaseBalance,recalculateBalance} from "../services/accountService.js";


/* ===========================================
   لیست درآمدها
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
            AND t.type='Expense'

        ORDER BY t.id DESC
        `,
        [WORKSPACE_ID]
    );

    return ok(result.results);

}

/* ===========================================
   ثبت درآمد
=========================================== */

export async function createExpense(request, env) {

    const body = await request.json();

    await run(
        env,
        `
        INSERT INTO transactions(

            workspace_id,
            account_id,
            type,
            amount,
            description,
            shamsi_date,
            gregorian_date,
            created_at

        )

        VALUES(?,?,?,?,?,?,?,?)
        `,
        [

            WORKSPACE_ID,

            body.account_id,

            "Expense",

            Number(body.amount),

            body.description || "",

            body.shamsi_date,

            new Date().toISOString().substring(0,10),

            new Date().toISOString()

        ]
    );

    await decreaseBalance(

        env,
        WORKSPACE_ID,
        body.account_id,
        Number(body.amount)

    );

    return ok({

        message:"درآمد ثبت شد."

    });

}

/* ===========================================
   ویرایش درآمد
=========================================== */

export async function updateExpense(request, env){

    const body=await request.json();

    const old=await first(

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

            body.amount,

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

        message:"ویرایش شد."

    });

}

/* ===========================================
   حذف درآمد
=========================================== */

export async function deleteExpense(request,env){

    const body=await request.json();

    const Expense=await first(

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

    if(Expense){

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

    }

    await recalculateBalance(

        env,

        WORKSPACE_ID,

        Expense.account_id

    );

    return ok({

        message:"حذف شد."

    });

}