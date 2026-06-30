import { api } from "./api.js";
import { loadDashboard } from "./dashboard.js";

export async function loadAccounts() {

    try {

        const data = await api.get("/api/accounts");

        const tbody = document.querySelector("#accountsTable tbody");

        tbody.innerHTML = "";

        data.forEach(a => {

            tbody.innerHTML += `
                <tr>
                    <td>${a.name}</td>
                    <td>${a.account_type}</td>
                    <td>${Number(a.current_balance).toLocaleString("fa-IR")}</td>
                    <td>
                        <button onclick="deleteAccount(${a.id})">
                            حذف
                        </button>
                    </td>
                </tr>
            `;

        });

    } catch (e) {

        alert(e.message);

    }

}

window.deleteAccount = async function (id) {

    if (!confirm("آیا حساب حذف شود؟"))
        return;

    try {

        await api.delete("/api/accounts", { id });

        await loadDashboard();

        await loadAccounts();

    } catch (e) {

        alert(e.message);

    }

}


export async function fillAccounts(selectId){

    const r = await fetch("/api/accounts");

    const j = await r.json();

    const select = document.getElementById(selectId);

    select.innerHTML = "";

    j.data.forEach(a=>{

        select.innerHTML +=
        `<option value="${a.id}">
            ${a.name}
        </option>`;

    });

}