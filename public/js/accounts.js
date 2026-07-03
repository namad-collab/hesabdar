import { api } from "./api.js";

export async function loadAccounts() {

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

            <td>
                ${Number(a.current_balance).toLocaleString("fa-IR")}
            </td>

            <td>
                <button onclick="deleteAccount(${a.id})">حذف</button>
            </td>
        </tr>`;
        });
}

window.deleteAccount = async function (id) {

    await api.delete("/api/accounts", { id });

    await loadAccounts();
    await loadDashboard();
};

export async function fillAccounts(selectId) {

    const res = await fetch("/api/accounts");
    const json = await res.json();

    const select = document.getElementById(selectId);
    if (!select) return;

    select.innerHTML = "";

    json.data.forEach(a => {

        select.innerHTML += `
<option value="${a.id}">
    ${a.name}
</option>`;
    });
}