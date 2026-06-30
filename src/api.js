import { ok, error } from "./utils.js";
import { query, first, run } from "./db.js";
import { WORKSPACE_ID } from "../config.js";

export async function api(request, env) {

    const url = new URL(request.url);

    try {
        ////////////////////////////////
        if (url.pathname === "/api/setup" && request.method === "POST") {

        try {

            // قبلاً نصب شده؟
            const ws = await env.DB
                .prepare("SELECT id FROM workspaces LIMIT 1")
                .first();

            if (ws) {
                return error("سیستم قبلاً راه‌اندازی شده است.");
            }

            // Workspace
            const result = await env.DB.prepare(`
                INSERT INTO workspaces
                (
                    name,
                    created_at
                )
                VALUES
                (?,?)
            `)
            .bind(
                "حساب شخصی",
                new Date().toISOString()
            )
            .run();

            const workspaceId = result.meta.last_row_id;

            // Settings
            await env.DB.prepare(`
                INSERT INTO settings
                (
                    workspace_id,
                    currency,
                    default_account_id
                )
                VALUES
                (?,?,NULL)
            `)
            .bind(
                workspaceId,
                "IRR"
            )
            .run();

            // حساب نقدی
            const account = await env.DB.prepare(`
                INSERT INTO accounts
                (
                    workspace_id,
                    name,
                    account_type,
                    opening_balance,
                    current_balance,
                    created_at
                )
                VALUES
                (?,?,?,?,?,?)
            `)
            .bind(
                workspaceId,
                "صندوق",
                "CASH",
                0,
                0,
                new Date().toISOString()
            )
            .run();

            // تنظیم حساب پیش‌فرض
            await env.DB.prepare(`
                UPDATE settings
                SET default_account_id=?
                WHERE workspace_id=?
            `)
            .bind(
                account.meta.last_row_id,
                workspaceId
            )
            .run();

            return ok({
                workspace_id: workspaceId,
                default_account_id: account.meta.last_row_id
            });

        } catch (e) {

            return error(e.message,500);

        }

    }
        ///////////////////////////////////////////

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