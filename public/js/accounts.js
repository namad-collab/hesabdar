import { api } from "./api.js";

window.onload = async () => {

    loadAccounts();

    document.getElementById("btnNewAccount").onclick = async () => {

        const name = prompt("نام حساب؟");
        const type = prompt("نوع (BANK/CARD/CASH/USDT_WALLET)?");
        const currency = prompt("ارز (IRR/USDT)?");

        await api.post("/api/accounts", {
            name,
            account_type: type,
            currency,
            opening_balance: 0
        });

        loadAccounts();
    };
};

async function loadAccounts() {

    const data = await api.get("/api/accounts");

    const tbody = document.querySelector("#accountsTable tbody");

    tbody.innerHTML = "";

    data.forEach(a => {

        tbody.innerHTML += `
<tr>
    <td>${a.name}</td>
    <td>${a.account_type}</td>
    <td>${a.currency}</td>
    <td>${a.project_name || "-"}</td>
    <td>${a.current_balance}</td>
    <td>-</td>
</tr>`;
    });
}