import { error } from "./utils.js";

import { ping } from "./api/ping.js";
// import { setup } from "./api/setup.js";
import { getDashboard } from "./api/dashboard.js";

import {
    getAllTags,
    addTag
} from "./api/tags.js";

import {
    getAccounts,
    createAccount,
    updateAccount,
    deleteAccount
} from "./api/accounts.js";

import {
    getIncome,
    createIncome,
    updateIncome,
    deleteIncome
} from "./api/income.js";

import {
    getExpense,
    createExpense,
    updateExpense,
    deleteExpense
} from "./api/expense.js";

import { createTransfer } from "./api/transfer.js";
import { getReports } from "./api/reports.js";

export async function router(request, env) {

    const url = new URL(request.url);

    /* ===========================
       Ping
    =========================== */

    if (url.pathname === "/api/ping") {

        return ping();

    }

    /* ===========================
       Setup
    =========================== */

    // if (url.pathname === "/api/setup") {

    //     return setup(request, env);

    // }

    /* ===========================
       Dashboard
    =========================== */

    if (url.pathname === "/api/dashboard") {

        return getDashboard(env);

    }

    /* ===========================
       Accounts
    =========================== */

    if (url.pathname === "/api/accounts") {

        if (request.method === "GET")
            return getAccounts(env);

        if (request.method === "POST")
            return createAccount(request, env);

    }

    if (
        url.pathname === "/api/accounts/update" &&
        request.method === "POST"
    ) {

        return updateAccount(request, env);

    }

    if (
        url.pathname === "/api/accounts/delete" &&
        request.method === "POST"
    ) {

        return deleteAccount(request, env);

    }

    /* ===========================
       Income
    =========================== */

    if (url.pathname === "/api/income") {

        if (request.method === "GET")
            return getIncome(env);

        if (request.method === "POST")
            return createIncome(request, env);

    }

    if (
        url.pathname === "/api/income/update" &&
        request.method === "POST"
    ) {

        return updateIncome(request, env);

    }

    if (
        url.pathname === "/api/income/delete" &&
        request.method === "POST"
    ) {

        return deleteIncome(request, env);

    }
        /* ===========================
       Expense
    =========================== */

    if (url.pathname === "/api/expense") {

        if (request.method === "GET")
            return getExpense(env);

        if (request.method === "POST")
            return createExpense(request, env);

    }

    if (
        url.pathname === "/api/expense/update" &&
        request.method === "POST"
    ) {

        return updateExpense(request, env);

    }

    if (
        url.pathname === "/api/expense/delete" &&
        request.method === "POST"
    ) {

        return deleteExpense(request, env);

    }

    /* ===========================
       Transfer
    =========================== */

    if (url.pathname === "/api/transfer") {

        if (request.method === "POST")
            return createTransfer(request, env);

    }

    /* ===========================
       Reports
    =========================== */

    if (url.pathname === "/api/reports") {

        if (request.method === "GET")
            return getReports(request, env);

    }

    /* ==========================================
   Tags
    ========================================== */

    if (url.pathname === "/api/tags") {

        if (request.method === "GET")
            return getAllTags(env);

        if (request.method === "POST")
            return addTag(request, env);

    }

    /* ===========================
       Not Found
    =========================== */

    return error("API Not Found", 404);

}