import { api } from "./api.js";

export async function loadDashboard() {

    try {

        const d = await api.get("/api/dashboard");

        const USDT_RATE = 92000;

        document.getElementById("lblBalance").innerText =
            Number(d.totalBalance).toLocaleString("fa-IR");

        document.getElementById("lblAccounts").innerText =
            d.accounts.toLocaleString("fa-IR");

        document.getElementById("lblIncomeToday").innerText =
            Number(d.incomeToday).toLocaleString("fa-IR");

        document.getElementById("lblExpenseToday").innerText =
            Number(d.expenseToday).toLocaleString("fa-IR");

        document.getElementById("lblUsdtBalance").innerText =
            Number(d.usdtBalance).toLocaleString("fa-IR");

        document.getElementById("lblUsdtToman").innerText =
            (d.usdtBalance * USDT_RATE).toLocaleString("fa-IR");

        document.getElementById("lblVersion").innerText = d.version;

    }
    catch (e) {
        alert(e.message);
    }
}