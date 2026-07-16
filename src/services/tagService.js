import { query, run } from "../db.js";

export async function getTags(env, workspaceId) {

    const result = await query(
        env,
        `
        SELECT
            id,
            title,
            color
        FROM tags
        WHERE workspace_id=?
        ORDER BY title
        `,
        [workspaceId]
    );

    return result.results;

}

export async function createTag(env, workspaceId, title, color="#2563eb") {

    const exist = await query(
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

    if(exist.results.length)
        return exist.results[0].id;

    const result = await run(
        env,
        `
        INSERT INTO tags(

            workspace_id,
            title,
            color

        )

        VALUES(?,?,?)
        `,
        [
            workspaceId,
            title,
            color
        ]
    );

    return result.meta.last_row_id;

}

export async function setTransactionTags(

    env,
    transactionId,
    tagIds

){

    await run(

        env,

        `
        DELETE FROM transaction_tags
        WHERE transaction_id=?
        `,

        [
            transactionId
        ]

    );

    for(const tagId of tagIds){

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