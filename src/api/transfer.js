import { ok, error } from "../utils.js";
import { WORKSPACE_ID } from "../config.js";
import { transfer } from "../services/transferService.js";

export async function createTransfer(request, env) {

    try {

        const body = await request.json();

        if (!body.from_account_id)
            return error("حساب مبدا انتخاب نشده است.");

        if (!body.to_account_id)
            return error("حساب مقصد انتخاب نشده است.");

        if (body.from_account_id == body.to_account_id)
            return error("حساب مبدا و مقصد نمی‌توانند یکسان باشند.");

        const amount = Number(body.amount);

        if (amount <= 0)
            return error("مبلغ معتبر نیست.");

        await transfer(
            env,
            WORKSPACE_ID,
            body
        );

        return ok({
            message: "انتقال با موفقیت انجام شد."
        });

    }
    catch (e) {

        return Response.json({
            success: false,
            message: e.message
        }, {
            status: 500
        });

    }

}