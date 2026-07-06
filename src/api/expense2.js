import { ok, error } from "../utils.js";
import { WORKSPACE_ID } from "../config.js";
import { addExpense } from "../services/transactionService.js";

export async function createExpense(request, env) {

    try {

        const body = await request.json();

        if (!body.account_id)
            return error("حساب انتخاب نشده است.");

        const amount = Number(body.amount);

        if (amount <= 0)
            return error("مبلغ نامعتبر است.");

        await addExpense(
            env,
            WORKSPACE_ID,
            {
                account_id: body.account_id,
                expense_category_id: body.expense_category_id,
                amount,
                description: body.description
            }
        );

        return ok({
            message: "هزینه ثبت شد."
        });

    } catch (e) {

        return error(e.message,500);

    }

}