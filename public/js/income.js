import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

import { initDatePicker } from "./datePicker.js";
import { TagInput } from "./tagInput.js";

let incomes = [];
let filtered = [];
let incomeTags = null;

window.onload = async () => {

    bindEvents();

    initDatePicker("#fromDate");
    initDatePicker("#toDate");

    await loadIncome();

};

function bindEvents() {

    const btnRefresh = document.getElementById("btnRefreshIncome");

    if (btnRefresh)
        btnRefresh.onclick = loadIncome;

    const txt = document.getElementById("txtSearchIncome");

    if (txt)
        txt.onkeyup = filterIncome;

    const acc = document.getElementById("cmbIncomeAccount");

    if (acc)
        acc.onchange = filterIncome;

    const project = document.getElementById("cmbIncomeProject");

    if (project)
        project.onchange = filterIncome;

    const from = document.getElementById("fromDate");

    if (from)
        from.onchange = filterIncome;

    const to = document.getElementById("toDate");

    if (to)
        to.onchange = filterIncome;

    const btnNew = document.getElementById("btnIncomeModal");

    if (btnNew)
        btnNew.onclick = showIncomeModal;

}

export async function loadIncome() {

    try {

        incomes = await api.get("/api/income");

        filtered = [...incomes];

        fillFilters();

        renderIncome();

    }
    catch (e) {

        alert(e.message);

    }

}

function fillFilters() {

    const project = document.getElementById("cmbIncomeProject");

    if (!project)
        return;

    project.innerHTML = `<option value="">همه پروژه‌ها</option>`;

    const list = [...new Set(incomes.map(x => x.project_name || ""))];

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

function filterIncome() {

    const search =
        document.getElementById("txtSearchIncome")
        .value
        .trim()
        .toLowerCase();

    const account =
        document.getElementById("cmbIncomeAccount")
        .value;

    const project =
        document.getElementById("cmbIncomeProject")
        .value;

    const from =
        document.getElementById("fromDate")
        .value;

    const to =
        document.getElementById("toDate")
        .value;

    filtered = incomes.filter(i => {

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

    renderIncome();

}

function renderIncome() {

    const tbody =
        document.querySelector("#incomeTable tbody");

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

        document.getElementById("lblIncomeSum").innerText = "۰";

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

<div>

${i.description || ""}

</div>

<div class="table-tags">

${

(i.tags || [])

.map(tag =>

`

<span
class="table-tag"
style="background:${tag.color}">

${tag.title}

</span>

`

)

.join("")

}

</div>

</td>

<td>

<button
class="btn-primary"
onclick="editIncome(${i.id})">

ویرایش

</button>

<button
class="btn-danger"
onclick="deleteIncome(${i.id})">

حذف

</button>

</td>

</tr>

`;

    });

    document.getElementById("lblIncomeSum").innerText =
        total.toLocaleString("fa-IR");

}


async function showIncomeModal(income = null) {

    openModal(

        income ? "ویرایش درآمد" : "ثبت درآمد",

        `

        <div class="form">

        <label>حساب</label>

        <select id="incomeAccount"></select>

        <label>مبلغ</label>

        <input
        id="incomeAmount"
        type="number"
        value="${income?.amount || 0}">

        <label>شرح</label>

        <input
        id="incomeDescription"
        value="${income?.description || ""}">

        <label>هشتگ</label>
        <div id="incomeTagsContainer"></div>

        <div class="modal-footer">

        <button
        class="btn-secondary"
        onclick="document.getElementById('btnCloseModal').click()">

        انصراف

        </button>

        <button
        class="btn-success"
        id="btnSaveIncome">

        ذخیره

        </button>

        </div>

        </div>

        `
    );

   await fillAccounts("incomeAccount");

   incomeTags = new TagInput("incomeTagsContainer");
    await incomeTags.init();

    if (income?.tags) {

        income.tags.forEach(t => {

            incomeTags.add({

                id: t.id,
                title: t.title

            });

        });

    }

    if (income) {

        document.getElementById("incomeAccount").value =
            income.account_id;

    }

    document
        .getElementById("btnSaveIncome")
        .onclick = () => saveIncome(income?.id);

}

async function saveIncome(id = null) {

    try {

        const body = {

            account_id:
                Number(document.getElementById("incomeAccount").value),

            amount:
                Number(document.getElementById("incomeAmount").value),

            description:
                document.getElementById("incomeDescription").value.trim(),
            tags:
                 incomeTags.values()

        };

        if (body.amount <= 0) {

            alert("مبلغ معتبر نیست.");

            return;

        }

        body.tags = incomeTags.values();
        if (id == null) {

            await api.post("/api/income", body);

        }
        else {

            body.id = id;

            await api.post("/api/income/update", body);

        }

        closeModal();

        await loadIncome();

    }
    catch (e) {

        alert(e.message);

    }

}

async function deleteIncome(id) {

    if (!confirm("این درآمد حذف شود؟"))
        return;

    try {

        await api.post("/api/income/delete", {

            id

        });

        await loadIncome();

    }
    catch (e) {

        alert(e.message);

    }

}

window.editIncome = function (id) {

    const income =
        incomes.find(x => x.id == id);

    if (!income)
        return;

    showIncomeModal(income);

}

window.deleteIncome = deleteIncome;

window.loadIncome = loadIncome;