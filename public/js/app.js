import { loadAccounts, fillAccounts } from "./accounts.js";
import { loadDashboard } from "./dashboard.js";
import { loadTransactions } from "./reports.js";

import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";

window.onload = async () => {

    initSafeUI();
};

/* =========================
   SAFE INIT (CRITICAL FIX)
========================= */

function initSafeUI() {

    // Dashboard
    if (document.getElementById("lblBalance")) {
        loadDashboard();
    }

    // Accounts table
    if (document.getElementById("accountsTable")) {
        loadAccounts();
    }

    // Transactions table
    if (document.getElementById("transactionsTable")) {
        loadTransactions();
    }

    bindButtons();
}

/* =========================
   SAFE BUTTON BINDING
========================= */

function bindButtons() {

    const bind = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.onclick = fn;
    };

    bind("btnNewAccount", showAccountModal);
    bind("btnIncomeModal", showIncomeModal);
    bind("btnExpenseModal", showExpenseModal);
    bind("btnTransferModal", showTransferModal);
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
        <button onclick="document.getElementById('btnCloseModal').click()">انصراف</button>
        <button id="btnSaveIncome">ذخیره</button>
    </div>

</div>`);

    setTimeout(() => {
        fillAccounts("incomeAccount");
        const btn = document.getElementById("btnSaveIncome");
        if (btn) btn.onclick = saveIncome;
    }, 50);
}

async function saveIncome() {

    await api.post("/api/income", {
        account_id: Number(document.getElementById("incomeAccount").value),
        amount: Number(document.getElementById("incomeAmount").value),
        description: document.getElementById("incomeDescription").value
    });

    closeModal();
    await initSafeUI();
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
        <option value="USDT_WALLET">تتر</option>
        <option value="EXCHANGE">صرافی</option>
        <option value="BROKER">بروکر</option>
    </select>

    <label>ارز</label>
    <select id="accCurrency">
        <option value="IRR">ریال</option>
        <option value="USDT">تتر</option>
    </select>

    <label>موجودی</label>
    <input id="accBalance" type="number" value="0">

    <div class="modal-footer">
        <button onclick="document.getElementById('btnCloseModal').click()">انصراف</button>
        <button id="btnSaveAccount">ذخیره</button>
    </div>

</div>`);

    setTimeout(() => {
        const btn = document.getElementById("btnSaveAccount");
        if (btn) btn.onclick = saveAccount;
    }, 50);
}

async function saveAccount() {

    await api.post("/api/accounts", {
        name: document.getElementById("accName").value,
        account_type: document.getElementById("accType").value,
        currency: document.getElementById("accCurrency").value,
        opening_balance: Number(document.getElementById("accBalance").value)
    });

    closeModal();
    await initSafeUI();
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
        <button onclick="document.getElementById('btnCloseModal').click()">انصراف</button>
        <button id="btnSaveExpense">ذخیره</button>
    </div>

</div>`);

    setTimeout(() => {
        fillAccounts("expenseAccount");
        const btn = document.getElementById("btnSaveExpense");
        if (btn) btn.onclick = saveExpense;
    }, 50);
}

async function saveExpense() {

    await api.post("/api/expense", {
        account_id: Number(document.getElementById("expenseAccount").value),
        amount: Number(document.getElementById("expenseAmount").value),
        description: document.getElementById("expenseDescription").value
    });

    closeModal();
    await initSafeUI();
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
        <button onclick="document.getElementById('btnCloseModal').click()">انصراف</button>
        <button id="btnSaveTransfer">انتقال</button>
    </div>

</div>`);

    setTimeout(() => {
        fillAccounts("transferFrom");
        fillAccounts("transferTo");

        const btn = document.getElementById("btnSaveTransfer");
        if (btn) btn.onclick = saveTransfer;
    }, 50);
}

async function saveTransfer() {

    await api.post("/api/transfer", {
        from_account_id: Number(document.getElementById("transferFrom").value),
        to_account_id: Number(document.getElementById("transferTo").value),
        amount: Number(document.getElementById("transferAmount").value),
        description: document.getElementById("transferDescription").value
    });

    closeModal();
    await initSafeUI();
}

// ***************Log Error******************
window.onerror = function (msg, url, line, col, error) {
    alert(
        "ERROR:\n\n" +
        msg +
        "\n\nFILE:\n" +
        url +
        "\n\nLINE: " +
        line +
        "\nCOLUMN: " +
        col
    );

    return false;
};
//************ ****************************/