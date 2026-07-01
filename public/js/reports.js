import { api } from "./api.js";
let transactions = [];

export async function loadTransactions() {

    try {

        const data = await api.get(
            "/api/reports?type=transactions"
        );
        transactions = data;

        const tbody =
            document.querySelector("#transactionsTable tbody");

        tbody.innerHTML = "";

        renderTransactions(transactions);

    }
    catch (e) {

        alert(e.message);

    }

}


function renderTransactions(data){

    const tbody =
        document.querySelector("#transactionsTable tbody");

    tbody.innerHTML="";

    data.forEach(t=>{

        let type=t.type;

        switch(type){

            case "INCOME":
                type="💰 درآمد";
                break;

            case "EXPENSE":
                type="💸 هزینه";
                break;

            case "TRANSFER_OUT":
                type="↗ انتقال";
                break;

            case "TRANSFER_IN":
                type="↙ دریافت";
                break;

        }

        tbody.innerHTML +=`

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


window.onload = ()=>{

    document
    .getElementById("txtSearchTransaction")
    .onkeyup = filterTransactions;

    document
    .getElementById("cmbType")
    .onchange = filterTransactions;

};

function filterTransactions(){

    const text =
        document
        .getElementById("txtSearchTransaction")
        .value
        .toLowerCase();

    const type =
        document
        .getElementById("cmbType")
        .value;

    const result = transactions.filter(t=>{

        if(type && t.type!==type)
            return false;

        if(text){

            const s=(

                t.account+

                t.description+

                t.shamsi_date

            ).toLowerCase();

            if(!s.includes(text))
                return false;

        }

        return true;

    });

    renderTransactions(result);

}