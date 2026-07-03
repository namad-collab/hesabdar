import { loadAccounts, fillAccounts } from "./accounts.js";
import { loadDashboard } from "./dashboard.js";
import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { loadTransactions } from "./reports.js";
// import { loadPage } from "./router.js";

/* =========================
   INIT
========================= */

window.onload = async () => {
    // await loadPage("dashboard");
    await loadDashboard();
    await loadAccounts();
    await loadTransactions();
};

/* =========================
   INCOME
========================= */

function showIncomeModal() {

    openModal("ثبت درآمد", `

<div class="form">

    <label>حساب</label>
    <select id="incomeAccount"></select>

    <label>مبلغ</label>
    <input id="incomeAmount" type="number" value="0">

    <label>شرح</label>
    <input id="incomeDescription">

    <div class="modal-footer">
        <button class="btn-secondary"
            onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button class="btn-success" id="btnSaveIncome">
            ذخیره
        </button>
    </div>

</div>

`);

    fillAccounts("incomeAccount");

    document.getElementById("btnSaveIncome")
        .onclick = saveIncome;
}

async function saveIncome() {

    try {

        await api.post("/api/income", {

            account_id: Number(document.getElementById("incomeAccount").value),
            amount: Number(document.getElementById("incomeAmount").value),
            description: document.getElementById("incomeDescription").value

        });

        closeModal();

        await loadDashboard();
        await loadAccounts();
        await loadTransactions();

    } catch (e) {
        alert(e.message);
    }
}

/* =========================
   ACCOUNT
========================= */

function showAccountModal() {

    openModal("حساب جدید", `

<div class="form">

    <label>نام حساب</label>
    <input id="accName">

    <label>نوع حساب</label>
    <select id="accType">
        <option value="BANK">بانک</option>
        <option value="CARD">کارت</option>
        <option value="CASH">نقد</option>
        <option value="BROKER">بروکر</option>
        <option value="USDT_WALLET">کیف پول تتر</option>
    </select>

    <label>ارز</label>
    <select id="accCurrency">
        <option value="IRR">ریال</option>
        <option value="USDT">تتر (USDT)</option>
    </select>

    <label>پروژه</label>
    <input id="accProject">

    <label>موجودی اولیه</label>
    <input id="accBalance" type="number" value="0">

    <div class="modal-footer">

        <button class="btn-secondary"
            onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button class="btn-success" id="btnSaveAccount">
            ذخیره
        </button>

    </div>

</div>

`);

    document.getElementById("btnSaveAccount")
        .onclick = saveAccount;
}

async function saveAccount() {

    try {

        await api.post("/api/accounts", {

            name: document.getElementById("accName").value,
            account_type: document.getElementById("accType").value,
            currency: document.getElementById("accCurrency").value,
            project_name: document.getElementById("accProject").value,
            opening_balance: Number(document.getElementById("accBalance").value)

        });

        closeModal();

        await loadDashboard();
        await loadAccounts();

    } catch (e) {
        alert(e.message);
    }
}

/* =========================
   EXPENSE
========================= */

function showExpenseModal() {

    openModal("ثبت هزینه", `

<div class="form">

    <label>حساب</label>
    <select id="expenseAccount"></select>

    <label>مبلغ</label>
    <input id="expenseAmount" type="number" value="0">

    <label>شرح</label>
    <input id="expenseDescription">

    <div class="modal-footer">

        <button class="btn-secondary"
            onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button class="btn-success" id="btnSaveExpense">
            ذخیره
        </button>

    </div>

</div>

`);

    fillAccounts("expenseAccount");

    document.getElementById("btnSaveExpense")
        .onclick = saveExpense;
}

async function saveExpense() {

    try {

        await api.post("/api/expense", {

            account_id: Number(document.getElementById("expenseAccount").value),
            amount: Number(document.getElementById("expenseAmount").value),
            description: document.getElementById("expenseDescription").value

        });

        closeModal();

        await loadDashboard();
        await loadAccounts();
        await loadTransactions();

    } catch (e) {
        alert(e.message);
    }
}

/* =========================
   TRANSFER
========================= */

function showTransferModal() {

    openModal("انتقال بین حساب‌ها", `

<div class="form">

    <label>حساب مبدا</label>
    <select id="transferFrom"></select>

    <label>حساب مقصد</label>
    <select id="transferTo"></select>

    <label>مبلغ</label>
    <input id="transferAmount" type="number" value="0">

    <label>شرح</label>
    <input id="transferDescription">

    <div class="modal-footer">

        <button class="btn-secondary"
            onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button class="btn-success" id="btnSaveTransfer">
            انتقال
        </button>

    </div>

</div>

`);

    fillAccounts("transferFrom");
    fillAccounts("transferTo");

    document.getElementById("btnSaveTransfer")
        .onclick = saveTransfer;
}

async function saveTransfer() {

    try {

        await api.post("/api/transfer", {

            from_account_id: Number(document.getElementById("transferFrom").value),
            to_account_id: Number(document.getElementById("transferTo").value),
            amount: Number(document.getElementById("transferAmount").value),
            description: document.getElementById("transferDescription").value

        });

        closeModal();

        await loadDashboard();
        await loadAccounts();
        await loadTransactions();

    } catch (e) {
        alert(e.message);
    }
}

/* =========================
   EXPORT
========================= */

window.showIncomeModal = showIncomeModal;
window.showExpenseModal = showExpenseModal;
window.showTransferModal = showTransferModal;
window.showAccountModal = showAccountModal;
