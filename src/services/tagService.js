import { query, run } from "../db.js";

export async function getTags(env, workspaceId) {

    const result = await query(
        env,
        `
        SELECT
            id,
            title
        FROM tags
        WHERE workspace_id=?
        ORDER BY title
        `,
        [workspaceId]
    );

    return result.results;

}

export async function saveTransactionTags(
    env,
    workspaceId,
    transactionId,
    tags
){

    await run(
        env,
        `
        DELETE FROM transaction_tags
        WHERE transaction_id=?
        `,
        [transactionId]
    );

    if(!tags || tags.length===0)
        return;

    for(const title of tags){

        let tag = await query(
            env,
            `
            SELECT id
            FROM tags
            WHERE workspace_id=?
            AND title=?
            `,
            [
                workspaceId,
                title
            ]
        );

        let tagId;

        if(tag.results.length===0){

            const insert = await run(
                env,
                `
                INSERT INTO tags(
                    workspace_id,
                    title
                )
                VALUES(?,?)
                `,
                [
                    workspaceId,
                    title
                ]
            );

            tagId = insert.meta.last_row_id;

        }else{

            tagId = tag.results[0].id;

        }

        await run(
            env,
            `
            INSERT INTO transaction_tags(
                transaction_id,
                tag_id
            )
            VALUES(?,?)
            `,
            [
                transactionId,
                tagId
            ]
        );

    }

}