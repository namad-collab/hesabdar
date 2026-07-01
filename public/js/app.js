import { loadAccounts, fillAccounts } from "./accounts.js";
import { loadDashboard } from "./dashboard.js";
import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";




window.onload = async () => {

    await loadDashboard();

    await loadAccounts();

    await fillAccounts("incomeAccount");

    document
    .getElementById("btnNewAccount")
    .onclick = showAccountModal;

    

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


function showAccountModal(){

    openModal("حساب جدید",`

        <div class="form">

            <label>نام حساب</label>

            <input
                id="accName"
                placeholder="مثلاً بانک ملت">

            <label>نوع حساب</label>

            <select id="accType">

                <option value="BANK">بانک</option>
                <option value="CASH">نقد</option>
                <option value="CARD">کارت</option>

            </select>

            <label>موجودی اولیه</label>

            <input
                id="accBalance"
                type="number"
                value="0">

            <br><br>

            <button id="btnSaveAccount">
                ذخیره
            </button>

        </div>

    `);

    document
        .getElementById("btnSaveAccount")
        .onclick = saveAccount;

}



async function saveAccount(){

    try{

        await api.post("/api/accounts",{

            name:
                document.getElementById("accName").value,

            account_type:
                document.getElementById("accType").value,

            opening_balance:
                Number(document.getElementById("accBalance").value)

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