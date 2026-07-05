import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";

let accounts = [];
let filteredAccounts = [];

//***********موقت کامنت شده */
window.onload = async () => {

    bindEvents();

    await loadAccounts();

};

function bindEvents() {

    const bind = (id, fn) => {

        const el = document.getElementById(id);

        if (el)
            el.onclick = fn;

    };

    bind("btnNewAccount", showAccountModal);
    bind("btnRefresh", loadAccounts);
    bind("btnSearch", filterAccounts);

    const txt = document.getElementById("txtSearch");
    if (txt)
        txt.onkeyup = filterAccounts;

    const cur = document.getElementById("cmbCurrency");
    if (cur)
        cur.onchange = filterAccounts;

    const type = document.getElementById("cmbType");
    if (type)
        type.onchange = filterAccounts;
}

export async function loadAccounts() {

    try {

        accounts = await api.get("/api/accounts");

        filteredAccounts = [...accounts];

        renderAccounts();

    }
    catch (e) {

        alert(e.message);

    }

}

function filterAccounts() {

    const search = document
        .getElementById("txtSearch")
        .value
        .trim()
        .toLowerCase();

    const currency = document
        .getElementById("cmbCurrency")
        .value;

    const type = document
        .getElementById("cmbType")
        .value;

    filteredAccounts = accounts.filter(a => {

        if (search !== "") {

            if (!a.name.toLowerCase().includes(search))
                return false;

        }

        if (currency !== "") {

            if (a.currency !== currency)
                return false;

        }

        if (type !== "") {

            if (a.account_type !== type)
                return false;

        }

        return true;

    });

    renderAccounts();

}

function renderAccounts() {

    const tbody = document.querySelector("#accountsTable tbody");

    tbody.innerHTML = "";

    if (filteredAccounts.length === 0) {

        tbody.innerHTML = `
        <tr>

            <td colspan="8">

                حسابی یافت نشد.

            </td>

        </tr>`;

        return;

    }

    filteredAccounts.forEach((a, index) => {

        tbody.innerHTML += `

<tr>

<td>

${index + 1}

</td>

<td>

${a.name}

</td>

<td>

${accountTypeTitle(a.account_type)}

</td>

<td>

${currencyTitle(a.currency)}

</td>

<td>

${a.project_name || "-"}

</td>

<td>

${Number(a.current_balance).toLocaleString("fa-IR")}

</td>

<td>

${a.is_active ? "فعال" : "غیرفعال"}

</td>

<td>

<button
class="btn-primary"
onclick="editAccount(${a.id})">

ویرایش

</button>

<button
class="btn-danger"
onclick="deleteAccount(${a.id})">

حذف

</button>

</td>

</tr>

`;

    });

}

function accountTypeTitle(type) {

    switch (type) {

        case "BANK":
            return "بانک";

        case "CARD":
            return "کارت";

        case "CASH":
            return "نقد";

        case "USDT_WALLET":
            return "کیف پول تتر";

        case "BROKER":
            return "بروکر";

        case "EXCHANGE":
            return "صرافی";

        default:
            return type;

    }

}

function currencyTitle(currency) {

    switch (currency) {

        case "IRR":
            return "ریال";

        case "USDT":
            return "تتر";

        default:
            return currency;

    }

}

//*************************موقت

export async function fillAccounts(selectId) {

    if (accounts.length === 0) {

        accounts = await api.get("/api/accounts");

    }

    const select = document.getElementById(selectId);

    if (!select)
        return;

    select.innerHTML = "";

    accounts.forEach(a => {

        select.innerHTML += `
            <option value="${a.id}">
                ${a.name}
            </option>
        `;

    });

}

//  */

function showAccountModal(account = null) {

    openModal(

        account ? "ویرایش حساب" : "حساب جدید",

        `

<div class="form">

<label>نام حساب</label>

<input
id="accName"
value="${account?.name || ""}">

<label>نوع حساب</label>

<select id="accType">

<option value="BANK">بانک</option>

<option value="CARD">کارت</option>

<option value="CASH">نقد</option>

<option value="USDT_WALLET">کیف پول تتر</option>

<option value="BROKER">بروکر</option>

<option value="EXCHANGE">صرافی</option>

</select>

<label>ارز</label>

<select id="accCurrency">

<option value="IRR">ریال</option>

<option value="USDT">تتر</option>

</select>

<label>پروژه</label>

<input
id="accProject"
value="${account?.project_name || ""}">

<label>موجودی اولیه</label>

<input
id="accBalance"
type="number"
value="${account?.opening_balance || 0}">

<div class="modal-footer">

<button
class="btn-secondary"
onclick="document.getElementById('btnCloseModal').click()">

انصراف

</button>

<button
class="btn-success"
id="btnSaveAccount">

ذخیره

</button>

</div>

</div>

`
    );

    document.getElementById("accType").value =
        account?.account_type || "BANK";

    document.getElementById("accCurrency").value =
        account?.currency || "IRR";

    document
        .getElementById("btnSaveAccount")
        .onclick = () => saveAccount(account?.id);

}

async function saveAccount(id = null) {

    try {

        const body = {

            name:
                document.getElementById("accName").value.trim(),

            account_type:
                document.getElementById("accType").value,

            currency:
                document.getElementById("accCurrency").value,

            project_name:
                document.getElementById("accProject").value.trim(),

            opening_balance:
                Number(document.getElementById("accBalance").value)

        };

        if (body.name === "") {

            alert("نام حساب را وارد کنید.");

            return;

        }

        if (id == null) {

            await api.post("/api/accounts", body);

        }
        else {

            body.id = id;

            await api.post("/api/accounts/update", body);

        }

        closeModal();

        await loadAccounts();

    }
    catch (e) {

        alert(e.message);

    }

}

async function deleteAccount(id) {

    if (!confirm("حساب حذف شود؟"))
        return;

    try {

        await api.post("/api/accounts/delete", {

            id

        });

        await loadAccounts();

    }
    catch (e) {

        alert(e.message);

    }

}

window.editAccount = function (id) {

    const account = accounts.find(x => x.id == id);

    if (!account)
        return;

    showAccountModal(account);

}

window.deleteAccount = deleteAccount;
// =========================
// عملیات کمکی
// =========================

export function getAccountById(id) {

    return accounts.find(a => a.id == id);

}

export function reloadAccounts() {

    loadAccounts();

}

// =========================
// اتصال دکمه بستن مودال
// =========================

const btnClose = document.getElementById("btnCloseModal");

if (btnClose) {

    btnClose.onclick = closeModal;

}

// =========================
// رفرش خودکار بعد از فوکوس
// =========================

//***********موقت کامنت شده */
// window.addEventListener("focus", () => {

//     loadAccounts();

// });


// =========================
// دسترسی سراسری
// =========================

window.loadAccounts = loadAccounts;
window.reloadAccounts = reloadAccounts;
window.editAccount = window.editAccount;
window.deleteAccount = deleteAccount;
