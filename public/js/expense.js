import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

import { initDatePicker } from "./datePicker.js";

let expenses = [];
let filtered = [];
let expenseTags=null;

window.onload = async () => {

    bindEvents();

    initDatePicker("#fromDate");
    initDatePicker("#toDate");

    await loadExpense();

};

function bindEvents() {

    const btnRefresh = document.getElementById("btnRefreshExpense");

    if (btnRefresh)
        btnRefresh.onclick = loadExpense;

    const txt = document.getElementById("txtSearchExpense");

    if (txt)
        txt.onkeyup = filterExpense;

    const acc = document.getElementById("cmbExpenseAccount");

    if (acc)
        acc.onchange = filterExpense;

    const project = document.getElementById("cmbExpenseProject");

    if (project)
        project.onchange = filterExpense;

    const from = document.getElementById("fromDate");

    if (from)
        from.onchange = filterExpense;

    const to = document.getElementById("toDate");

    if (to)
        to.onchange = filterExpense;

    const btnNew = document.getElementById("btnExpenseModal");

    if (btnNew)
        btnNew.onclick = showExpenseModal;

}

export async function loadExpense() {

    try {

        expenses = await api.get("/api/expense");

        filtered = [...expenses];

        fillFilters();

        renderExpense();

        fillAccounts("cmbExpenseAccount");

    }
    catch (e) {

        alert(e.message);

    }

}

function fillFilters() {

    const project = document.getElementById("cmbExpenseProject");

    if (!project)
        return;

    project.innerHTML = `<option value="">همه پروژه‌ها</option>`;

    const list = [...new Set(expenses.map(x => x.project_name || ""))];

    list.forEach(p => {

        if (!p)
            return;

        project.innerHTML += `
<option value="${p}">
${p}
</option>`;

    });

}

function filterExpense() {

    const search =
        document.getElementById("txtSearchExpense").value.trim().toLowerCase();

    const account =
        document.getElementById("cmbExpenseAccount").value;

    const project =
        document.getElementById("cmbExpenseProject").value;

    const from =
        document.getElementById("fromDate").value;

    const to =
        document.getElementById("toDate").value;

    filtered = expenses.filter(e => {

        if (account && String(e.account_id) !== account)
            return false;

        if (project && (e.project_name || "") !== project)
            return false;

        const text = (
            (e.account || "") +
            (e.description || "") +
            (e.project_name || "")
        ).toLowerCase();

        if (search && !text.includes(search))
            return false;

        if (from && e.gregorian_date.substring(0,10) < from)
            return false;

        if (to && e.gregorian_date.substring(0,10) > to)
            return false;

        return true;

    });

    renderExpense();

}

function renderExpense() {

    const tbody =
        document.querySelector("#expenseTable tbody");

    tbody.innerHTML = "";

    let total = 0;

    if (filtered.length === 0) {

        tbody.innerHTML = `
<tr>
<td colspan="6">
هیچ هزینه‌ای یافت نشد.
</td>
</tr>`;

        document.getElementById("lblExpenseSum").innerText = "۰";

        return;

    }

    filtered.forEach(e => {

        total += Number(e.amount);

        tbody.innerHTML += `
<tr>

<td>${e.shamsi_date}</td>

<td>${e.account}</td>

<td>${e.project_name || "-"}</td>

<td>${Number(e.amount).toLocaleString("fa-IR")}</td>

<td>${e.description || ""}</td>

<td>

<button
class="btn-primary"
onclick="editExpense(${e.id})">

ویرایش

</button>

<button
class="btn-danger"
onclick="deleteExpense(${e.id})">

حذف

</button>

</td>

</tr>
`;

    });

    document.getElementById("lblExpenseSum").innerText =
        total.toLocaleString("fa-IR");

}

async function showExpenseModal(expense = null) {

    openModal(

        expense ? "ویرایش هزینه" : "ثبت هزینه",

        `
<div class="form">

<label>حساب</label>

<select id="expenseAccount"></select>

<label>مبلغ</label>

<input
id="expenseAmount"
type="number"
value="${expense?.amount || 0}">

<label>شرح</label>

<input
id="expenseDescription"
value="${expense?.description || ""}">

<label>هشتگ</label>
<div id="expenseTagsContainer"></div>

<div class="modal-footer">

<button
class="btn-secondary"
onclick="document.getElementById('btnCloseModal').click()">

انصراف

</button>

<button
class="btn-success"
id="btnSaveExpense">

ذخیره

</button>

</div>

</div>
`
    );

    await fillAccounts("expenseAccount");

    expenseTags=new TagInput("expenseTagsContainer");
    await expenseTags.init();

    if (expense1?.tags) {

        expense1.tags.forEach(t => {

            expenseTags.add({

                id: t.id,
                title: t.title

            });

        });

    }

    if (expense)
        document.getElementById("expenseAccount").value = expense.account_id;

    document.getElementById("btnSaveExpense").onclick =
        () => saveExpense(expense?.id);

}

async function saveExpense(id = null) {

    try {

        const body = {

            account_id:
                Number(document.getElementById("expenseAccount").value),

            amount:
                Number(document.getElementById("expenseAmount").value),

            description:
                document.getElementById("expenseDescription").value.trim()

        };

        if (body.amount <= 0) {

            alert("مبلغ معتبر نیست.");

            return;

        }

        body.tags = incomeTags.values();

        if (id == null) {

            await api.post("/api/expense", body);

        }
        else {

            body.id = id;

            await api.post("/api/expense/update", body);

        }

        closeModal();

        await loadExpense();

    }
    catch (e) {

        alert(e.message);

    }

}

async function deleteExpense(id) {

    if (!confirm("این هزینه حذف شود؟"))
        return;

    try {

        await api.post("/api/expense/delete", {

            id

        });

        await loadExpense();

    }
    catch (e) {

        alert(e.message);

    }

}

window.editExpense = function(id){

    const expense =
        expenses.find(x => x.id == id);

    if (!expense)
        return;

    showExpenseModal(expense);

};

window.deleteExpense = deleteExpense;

window.loadExpense = loadExpense;