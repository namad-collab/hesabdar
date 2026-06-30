import { first, run } from "../db.js";

export async function getBalance(env, workspaceId, accountId) {

    const account = await first(
        env,
        `SELECT current_balance
         FROM accounts
         WHERE id=?
         AND workspace_id=?
         AND is_active=1`,
        [accountId, workspaceId]
    );

    if (!account)
        throw new Error("حساب پیدا نشد.");

    return Number(account.current_balance);

}

export async function increaseBalance(env, workspaceId, accountId, amount) {

    await run(
        env,
        `UPDATE accounts
         SET current_balance=current_balance+?
         WHERE id=?
         AND workspace_id=?`,
        [
            amount,
            accountId,
            workspaceId
        ]
    );

}

export async function decreaseBalance(env, workspaceId, accountId, amount) {

    const balance = await getBalance(
        env,
        workspaceId,
        accountId
    );

    if (balance < amount)
        throw new Error("موجودی حساب کافی نیست.");

    await run(
        env,
        `UPDATE accounts
         SET current_balance=current_balance-?
         WHERE id=?
         AND workspace_id=?`,
        [
            amount,
            accountId,
            workspaceId
        ]
    );

}