import { ok, error } from "../utils.js";
import { run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";

export async function createIncome(request, env) {

    try {

        const body = await request.json();

        const amount = Number(body.amount);

        const now = new Date();

        const result = await run(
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

        return ok(result);

    } catch (e) {

        return Response.json({
            error: e.message
        }, { status: 500 });

    }

}