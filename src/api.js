import { ok, error } from "./utils.js";

export async function api(request, env) {

    const url = new URL(request.url);

    try {

        // تست
        if (url.pathname === "/api/ping") {
            return ok({
                version: "0.2.2"
            });
        }

        // لیست حساب ها
        if (url.pathname === "/api/accounts" && request.method === "GET") {

            const rows = await env.DB
                .prepare(`
                    SELECT *
                    FROM accounts
                    ORDER BY id DESC
                `)
                .all();

            return ok(rows.results);
        }

        // ایجاد حساب
        if (url.pathname === "/api/accounts" && request.method === "POST") {

            const body = await request.json();

            await env.DB.prepare(`
                INSERT INTO accounts
                (
                    workspace_id,
                    name,
                    account_type,
                    opening_balance,
                    current_balance,
                    created_at
                )
                VALUES(?,?,?,?,?,?)
            `)
            .bind(
                1,
                body.name,
                body.account_type,
                body.opening_balance ?? 0,
                body.opening_balance ?? 0,
                new Date().toISOString()
            )
            .run();

            return ok({
                message: "حساب ایجاد شد."
            });

        }

        return error("API Not Found",404);

    }

    catch(ex){

        return error(ex.message,500);

    }

}