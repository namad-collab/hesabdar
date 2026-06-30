import { ok, error } from "../utils.js";
import { run } from "../db.js";
import { WORKSPACE_ID } from "../config.js";
import { addIncome } from "../services/transactionService.js";

export async function createIncome(request, env) {

    try {

        const body = await request.json();

        if (!body.account_id)
            return error("حساب انتخاب نشده است.");

        const amount = Number(body.amount);

        if (amount <= 0)
            return error("مبلغ نامعتبر است.");

        await addIncome(
            env,
            WORKSPACE_ID,
            {
                account_id: body.account_id,
                income_source_id: body.income_source_id,
                amount,
                description: body.description
            }
        );

        return ok({
            message: "درآمد ثبت شد."
        });

    } catch (e) {

        return error(e.message,500);

    }

}