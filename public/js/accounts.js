import { api } from "./api.js";
import { loadDashboard } from "./dashboard.js";

/* =========================
   LOAD ACCOUNTS
========================= */

export async function loadAccounts() {

    try {

        const data = await api.get("/api/accounts");

        const tbody = document.querySelector("#accountsTable tbody");

        tbody.innerHTML += `
        <tr>
            <td>${a.name}</td>
            <td>${a.account_type}</td>

            <td>${a.currency}</td>

            <td>${a.project_name || "-"}</td>

            <td>
                ${Number(a.current_balance).toLocaleString("fa-IR")}
                <br>

                <small>
                    ${a.currency === "USDT"
                        ? "≈ " + (a.current_balance * 92000).toLocaleString("fa-IR") + " تومان"
                        : ""}
                </small>
            </td>

            <td>
                <button onclick="deleteAccount(${a.id})">حذف</button>
            </td>
        </tr>
        `;

    } catch (e) {

        alert(e.message);

    }

}

/* =========================
   DELETE ACCOUNT
========================= */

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

/* =========================
   FILL ACCOUNTS (SELECT)
========================= */

export async function fillAccounts(selectId) {

    try {

        const r = await fetch("/api/accounts");

        const j = await r.json();

        const select =
            document.getElementById(selectId);

        select.innerHTML = "";

        j.data.forEach(a => {

            select.innerHTML += `
                <option value="${a.id}">
                    ${a.name} (${a.currency})
                </option>
            `;

        });

    } catch (e) {

        alert(e.message);

    }

}