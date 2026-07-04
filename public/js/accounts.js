import { api } from "./api.js";

export async function loadAccounts() {

    const data = await api.get("/api/accounts");

    const tbody = document.querySelector("#accountsTable tbody");

    if (!tbody) return;

    tbody.innerHTML = "";

    data.forEach(a => {

        tbody.innerHTML += `
        <tr>

            <td>${a.name}</td>

            <td>${accountTypeTitle(a.account_type)}</td>

            <td>${a.currency}</td>

            <td>${a.project_name || "-"}</td>

            <td>${Number(a.current_balance).toLocaleString("fa-IR")}</td>

            <td>
                <button class="btn-danger">
                    حذف
                </button>
            </td>

        </tr>`;
    });

}

export async function fillAccounts(selectId) {

    const data = await api.get("/api/accounts");

    const select = document.getElementById(selectId);

    if (!select) return;

    select.innerHTML = "";

    data.forEach(a => {

        select.innerHTML += `
            <option value="${a.id}">
                ${a.name}
            </option>
        `;

    });

}

function accountTypeTitle(type) {

    switch(type){

        case "BANK":
            return "بانک";

        case "CARD":
            return "کارت";

        case "CASH":
            return "نقد";

        case "USDT_WALLET":
            return "کیف پول تتر";

        case "BROKER":
            return "بروکر";

        case "EXCHANGE":
            return "صرافی";

        default:
            return type;
    }

}