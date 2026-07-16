import { ok } from "../utils.js";
import { WORKSPACE_ID } from "../config.js";

import {
    getTags,
    createTag
} from "../services/tagService.js";

/* ===========================================
   لیست هشتگ‌ها
=========================================== */

export async function getAllTags(env){

    return ok(
        await getTags(
            env,
            WORKSPACE_ID
        )
    );

}

/* ===========================================
   ساخت هشتگ
=========================================== */

export async function addTag(request, env){

    const body = await request.json();

    const title = String(body.title || "")
        .trim()
        .replace(/^#/, "");

    if(!title)
        return ok({
            message: "عنوان هشتگ خالی است."
        });

    const id = await createTag(
        env,
        WORKSPACE_ID,
        title,
        body.color || "#2563eb"
    );

    return ok({
        id,
        message: "هشتگ ذخیره شد."
    });

}