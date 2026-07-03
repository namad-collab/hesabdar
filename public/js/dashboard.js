import { api } from "./api.js";

export async function loadDashboard() {

    try {

        const d = await api.get("/api/dashboard");

        const USDT_RATE = 92000;
        const usdtBalance = d.usdtBalance || 0;

        document.getElementById("lblUsdtBalance").innerText =
            usdtBalance.toLocaleString("fa-IR");

        document.getElementById("lblUsdtToman").innerText =
            (usdtBalance * USDT_RATE).toLocaleString("fa-IR");


        document.getElementById("lblVersion").innerText = d.version;

        document.getElementById("lblAccounts").innerText =
            d.accounts.toLocaleString("fa-IR");

        document.getElementById("lblBalance").innerText =
            Number(d.totalBalance).toLocaleString("fa-IR");

        document.getElementById("lblIncomeToday").innerText =
            Number(d.incomeToday).toLocaleString("fa-IR");

        document.getElementById("lblExpenseToday").innerText =
            Number(d.expenseToday).toLocaleString("fa-IR");

    }
    catch (e) {

        alert(e.message);

    }

}