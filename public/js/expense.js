import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

let Expenses = [];
let filtered = [];

window.onload = async () => {

    bindEvents();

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

        Expenses = await api.get("/api/Expense");

        filtered = [...Expenses];

        fillFilters();

        renderExpense();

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

    const list = [...new Set(Expenses.map(x => x.project_name || ""))];

    list.forEach(p => {

        if (p === "")
            return;

        project.innerHTML += `
            <option value="${p}">
                ${p}
            </option>
        `;

    });

}

function filterExpense() {

    const search =
        document.getElementById("txtSearchExpense")
        .value
        .trim()
        .toLowerCase();

    const account =
        document.getElementById("cmbExpenseAccount")
        .value;

    const project =
        document.getElementById("cmbExpenseProject")
        .value;

    const from =
        document.getElementById("fromDate")
        .value;

    const to =
        document.getElementById("toDate")
        .value;

    filtered = Expenses.filter(i => {

        if (account && String(i.account_id) !== account)
            return false;

        if (project && (i.project_name || "") !== project)
            return false;

        const text = (
            (i.account || "") +
            (i.description || "") +
            (i.project_name || "")
        ).toLowerCase();

        if (search && !text.includes(search))
            return false;

        if (from) {

            if (i.gregorian_date.substring(0, 10) < from)
                return false;

        }

        if (to) {

            if (i.gregorian_date.substring(0, 10) > to)
                return false;

        }

        return true;

    });

    renderExpense();

}

function renderExpense() {

    const tbody =
        document.querySelector("#ExpenseTable tbody");

    tbody.innerHTML = "";

    let total = 0;

    if (filtered.length === 0) {

        tbody.innerHTML = `

<tr>

<td colspan="6">

هیچ درآمدی یافت نشد.

</td>

</tr>

`;

        document.getElementById("lblExpenseSum").innerText = "۰";

        return;

    }

    filtered.forEach(i => {

        total += Number(i.amount);

        tbody.innerHTML += `

<tr>

<td>

${i.shamsi_date}

</td>

<td>

${i.account}

</td>

<td>

${i.project_name || "-"}

</td>

<td>

${Number(i.amount).toLocaleString("fa-IR")}

</td>

<td>

${i.description || ""}

</td>

<td>

<button
class="btn-primary"
onclick="editExpense(${i.id})">

ویرایش

</button>

<button
class="btn-danger"
onclick="deleteExpense(${i.id})">

حذف

</button>

</td>

</tr>

`;

    });

    document.getElementById("lblExpenseSum").innerText =
        total.toLocaleString("fa-IR");

}

function showExpenseModal(Expense = null) {

    openModal(

        Expense ? "ویرایش درآمد" : "ثبت درآمد",

        `

<div class="form">

<label>حساب</label>

<select id="ExpenseAccount"></select>

<label>مبلغ</label>

<input
id="ExpenseAmount"
type="number"
value="${Expense?.amount || 0}">

<label>شرح</label>

<input
id="ExpenseDescription"
value="${Expense?.description || ""}">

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

    fillAccounts("ExpenseAccount");

    if (Expense) {

        document.getElementById("ExpenseAccount").value =
            Expense.account_id;

    }

    document
        .getElementById("btnSaveExpense")
        .onclick = () => saveExpense(Expense?.id);

}

async function saveExpense(id = null) {

    try {

        const body = {

            account_id:
                Number(document.getElementById("ExpenseAccount").value),

            amount:
                Number(document.getElementById("ExpenseAmount").value),

            description:
                document.getElementById("ExpenseDescription").value.trim()

        };

        if (body.amount <= 0) {

            alert("مبلغ معتبر نیست.");

            return;

        }

        if (id == null) {

            await api.post("/api/Expense", body);

        }
        else {

            body.id = id;

            await api.post("/api/Expense/update", body);

        }

        closeModal();

        await loadExpense();

    }
    catch (e) {

        alert(e.message);

    }

}

async function deleteExpense(id) {

    if (!confirm("این درآمد حذف شود؟"))
        return;

    try {

        await api.post("/api/Expense/delete", {

            id

        });

        await loadExpense();

    }
    catch (e) {

        alert(e.message);

    }

}

window.editExpense = function (id) {

    const Expense =
        Expenses.find(x => x.id == id);

    if (!Expense)
        return;

    showExpenseModal(Expense);

}

window.deleteExpense = deleteExpense;

window.loadExpense = loadExpense;