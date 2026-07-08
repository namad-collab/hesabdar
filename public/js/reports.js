import { api } from "./api.js";

import { initDatePicker } from "./datePicker.js";
   
let transactions = [];

window.onload = async () => {

    bindEvents();

    initDatePicker("#fromDate");
    initDatePicker("#toDate");

    await loadReport();

};

    export async function loadTransactions() {

    try {

        transactions = await api.get("/api/reports?type=transactions");

        renderTransactions(transactions);

        initReportEvents();

    }
    catch (e) {

        alert(e.message);

    }

}

function renderTransactions(list) {

    const tbody = document.querySelector("#transactionsTable tbody");

    tbody.innerHTML = "";

    list.forEach(t => {

        let type = "";

        switch (t.type) {

            case "INCOME":
                type = "💰 درآمد";
                break;

            case "EXPENSE":
                type = "💸 هزینه";
                break;

            case "TRANSFER_OUT":
                type = "↗ انتقال";
                break;

            case "TRANSFER_IN":
                type = "↙ دریافت";
                break;

            case "ADJUSTMENT":
                type = "⚙ اصلاح";
                break;

            default:
                type = t.type;

        }

        tbody.innerHTML += `
        <tr>

            <td>${t.shamsi_date}</td>

            <td>${type}</td>

            <td>${t.account}</td>

            <td>${Number(t.amount).toLocaleString("fa-IR")}</td>

            <td>${t.description ?? ""}</td>

        </tr>
        `;

    });

}

function initReportEvents() {

    const txt = document.getElementById("txtSearchTransaction");

    const btnFilter =
    document.getElementById("btnFilter");

    if(btnFilter)
        btnFilter.onclick = filterTransactions;

    if (txt)
        txt.onkeyup = filterTransactions;

    const cmb = document.getElementById("cmbType");

    if (cmb)
        cmb.onchange = filterTransactions;

    const btn = document.getElementById("btnRefreshTransactions");

    if (btn)
        btn.onclick = async () => {

            if (txt)
                txt.value = "";

            if (cmb)
                cmb.value = "";

            await loadTransactions();

        };

}

function filterTransactions(){

    const search =
        document.getElementById("txtSearchTransaction")
        .value
        .toLowerCase();

    const type =
        document.getElementById("cmbType")
        .value;

    const from =
        document.getElementById("fromDate")
        .value;

    const to =
        document.getElementById("toDate")
        .value;

    const result = transactions.filter(t=>{

        if(type && t.type!==type)
            return false;

        const text=(

            (t.account??"")+

            (t.description??"")

        ).toLowerCase();

        if(search && !text.includes(search))
            return false;

        if(from){

            if(t.gregorian_date.substring(0,10)<from)
                return false;

        }

        if(to){

            if(t.gregorian_date.substring(0,10)>to)
                return false;

        }

        return true;

    });

    renderTransactions(result);

}