import { loadAccounts, fillAccounts } from "./accounts.js";
import { loadDashboard } from "./dashboard.js";
import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";




window.onload = async () => {

    await loadDashboard();

    await loadAccounts();

    await fillAccounts("incomeAccount");

    document.getElementById("btnNewAccount").onclick = async () => {

        const name = prompt("نام حساب");

        if (!name)
            return;

        try {

            await api.post("/api/accounts", {

                name,
                account_type: "BANK",
                opening_balance: 0

            });

            await loadDashboard();

            await loadAccounts();

        } catch (e) {

            alert(e.message);

        }

    };

};


function showIncomeModal(){

    openModal("ثبت درآمد",`

        <div class="form">

            <label>حساب</label>

            <select id="incomeAccount"></select>

            <label>مبلغ</label>

            <input
                id="incomeAmount"
                type="number">

            <label>شرح</label>

            <input
                id="incomeDescription">

            <br><br>

            <button id="btnSaveIncome">
                ذخیره
            </button>

        </div>

    `);

    fillAccounts("incomeAccount");

    document
    .getElementById("btnSaveIncome")
    .onclick=saveIncome;

}

async function saveIncome(){

    try{

        await api.post("/api/income",{

            account_id:
                Number(document.getElementById("incomeAccount").value),

            amount:
                Number(document.getElementById("incomeAmount").value),

            description:
                document.getElementById("incomeDescription").value

        });

        closeModal();

        await loadDashboard();

        await loadAccounts();

    }
    catch(e){

        alert(e.message);

    }

}

document
.getElementById("btnIncomeModal")
.onclick=showIncomeModal;