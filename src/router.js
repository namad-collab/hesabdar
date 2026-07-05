import { error } from "./utils.js";
import { ping } from "./api/ping.js";
import { setup } from "./api/setup.js";
import { getDashboard } from "./api/dashboard.js";

import {
    getExpense,
    createExpense,
    updateExpense,
    deleteExpense
} from "./api/expense.js";

import {
    getIncome,
    createIncome,
    updateIncome,
    deleteIncome
} from "./api/income.js";

// import { createExpense } from "./api/expense.js";
import { createTransfer } from "./api/transfer.js";

// import { getTransactions } from "./api/reports.js";
import { getReports } from "./api/reports.js";


import {getAccounts,createAccount,deleteAccount,updateAccount} from "./api/accounts.js";

export async function router(request, env) 
{

    const url = new URL(request.url);

    if (url.pathname === "/api/ping")
        return ping();

    if (url.pathname === "/api/setup")
        return setup(request, env);

    if (url.pathname === "/api/accounts") 
        {
            if (request.method === "GET")
                return getAccounts(env);

            if (request.method === "POST")
                return createAccount(request, env);

            // if (request.method === "DELETE")
            //     return deleteAccount(request, env);
        }


    if (url.pathname === "/api/dashboard")
    {
        return getDashboard(env);
    }

    if (url.pathname === "/api/income") 
    {
        if (request.method === "POST")
            return createIncome(request, env);
    }


    if (url.pathname === "/api/expense") 
    {

        if (request.method === "POST")
            return createExpense(request, env);

    }


    if (url.pathname === "/api/transfer") {

        if (request.method === "POST")
            return createTransfer(request, env);

    }

    // if (url.pathname === "/api/reports/transactions") {

    //     if (request.method === "GET")
    //         return getTransactions(env);

    // }

    if(url.pathname==="/api/reports"){

        if(request.method==="GET")
            return getReports(request,env);

    }

    if (url.pathname === "/api/accounts/update" && request.method === "POST") {
        return updateAccount(request, env);
    }

    if (url.pathname === "/api/accounts/delete" && request.method === "POST") {
        return deleteAccount(request, env);
    }

     /* ==========================================
   Income
========================================== */

    if (url.pathname === "/api/Income") {

        if (request.method === "GET")
            return getIncome(env);

        if (request.method === "POST")
            return createIncome(request, env);

    }

    if (url.pathname === "/api/income/update") {

        if (request.method === "POST")
            return updateIncome(request, env);

    }

    if (url.pathname === "/api/income/delete") {

        if (request.method === "POST")
            return deleteIncome(request, env);

    }
       /* ==========================================
   End Income
========================================== */




    /* ==========================================
   expense
========================================== */

    if (url.pathname === "/api/expense") {

        if (request.method === "GET")
            return getExpense(env);

        if (request.method === "POST")
            return createExpense(request, env);

    }

    if (url.pathname === "/api/expense/update") {

        if (request.method === "POST")
            return updateExpense(request, env);

    }

    if (url.pathname === "/api/expense/delete") {

        if (request.method === "POST")
            return deleteExpense(request, env);

    }
       /* ==========================================
   End expense
========================================== */
            

    return error("API Not Found",404);

}