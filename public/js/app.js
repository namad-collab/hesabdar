import { loadAccounts, fillAccounts } from "./accounts.js";
import { loadDashboard } from "./dashboard.js";
import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { loadTransactions } from "./reports.js";

/* =========================
   INIT
========================= */

window.onload = async () => {

    await loadDashboard();
    await loadAccounts();
    await loadTransactions();

    bindButtons();
};

/* =========================
   EVENT BINDINGS
========================= */

function bindButtons() {

    const btnAccount = document.getElementById("btnNewAccount");
    const btnIncome = document.getElementById("btnIncomeModal");
    const btnExpense = document.getElementById("btnExpenseModal");
    const btnTransfer = document.getElementById("btnTransferModal");

    if (btnAccount) btnAccount.onclick = showAccountModal;
    if (btnIncome) btnIncome.onclick = showIncomeModal;
    if (btnExpense) btnExpense.onclick = showExpenseModal;
    if (btnTransfer) btnTransfer.onclick = showTransferModal;
}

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
        <button onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button id="btnSaveIncome">ذخیره</button>
    </div>

</div>`);

    fillAccounts("incomeAccount");

    document.getElementById("btnSaveIncome")
        .onclick = saveIncome;
}

async function saveIncome() {

    await api.post("/api/income", {
        account_id: Number(document.getElementById("incomeAccount").value),
        amount: Number(document.getElementById("incomeAmount").value),
        description: document.getElementById("incomeDescription").value
    });

    closeModal();

    await loadDashboard();
    await loadAccounts();
    await loadTransactions();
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
        <option value="EXCHANGE">صرافی</option>
    </select>

    <label>ارز</label>
    <select id="accCurrency">
        <option value="IRR">ریال</option>
        <option value="USDT">تتر</option>
    </select>

    <label>پروژه</label>
    <input id="accProject" placeholder="مثلاً ترید / بروکر / سرمایه گذاری">

    <label>موجودی اولیه</label>
    <input id="accBalance" type="number" value="0">

    <div class="modal-footer">
        <button onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button id="btnSaveAccount">ذخیره</button>
    </div>

</div>`);

    document.getElementById("btnSaveAccount")
        .onclick = saveAccount;
}

async function saveAccount() {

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
        <button onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button id="btnSaveExpense">ذخیره</button>
    </div>

</div>`);

    fillAccounts("expenseAccount");

    document.getElementById("btnSaveExpense")
        .onclick = saveExpense;
}

async function saveExpense() {

    await api.post("/api/expense", {
        account_id: Number(document.getElementById("expenseAccount").value),
        amount: Number(document.getElementById("expenseAmount").value),
        description: document.getElementById("expenseDescription").value
    });

    closeModal();

    await loadDashboard();
    await loadAccounts();
    await loadTransactions();
}

/* =========================
   TRANSFER
========================= */

function showTransferModal() {

    openModal("انتقال", `
<div class="form">

    <label>مبدا</label>
    <select id="transferFrom"></select>

    <label>مقصد</label>
    <select id="transferTo"></select>

    <label>مبلغ</label>
    <input id="transferAmount" type="number" value="0">

    <label>شرح</label>
    <input id="transferDescription">

    <div class="modal-footer">
        <button onclick="document.getElementById('btnCloseModal').click()">
            انصراف
        </button>

        <button id="btnSaveTransfer">انتقال</button>
    </div>

</div>`);

    fillAccounts("transferFrom");
    fillAccounts("transferTo");

    document.getElementById("btnSaveTransfer")
        .onclick = saveTransfer;
}

async function saveTransfer() {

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
}

/* =========================
   GLOBAL
========================= */

window.showAccountModal = showAccountModal;
window.showIncomeModal = showIncomeModal;
window.showExpenseModal = showExpenseModal;
window.showTransferModal = showTransferModal;