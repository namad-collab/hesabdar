import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

let transfers = [];

window.onload = async () => {

    bindEvents();
    await loadTransfers();

};

function bindEvents() {

    const btn = document.getElementById("btnTransferModal");
    if (btn)
        btn.onclick = showTransferModal;

}

/* =========================
   LOAD
========================= */

async function loadTransfers() {

    try {

        transfers = await api.get("/api/reports?type=transactions");

        renderTransfers();

    } catch (e) {
        alert(e.message);
    }

}

/* =========================
   RENDER
========================= */

function renderTransfers() {

    const tbody = document.querySelector("#transferTable tbody");

    tbody.innerHTML = "";

    let total = 0;

    const list = transfers.filter(t =>
        t.type === "TRANSFER_IN" || t.type === "TRANSFER_OUT"
    );

    if (list.length === 0) {

        tbody.innerHTML = `
        <tr>
            <td colspan="5">هیچ انتقالی ثبت نشده است.</td>
        </tr>`;

        return;
    }

    list.forEach(t => {

        if (t.type === "TRANSFER_IN")
            total += Number(t.amount);

        tbody.innerHTML += `
        <tr>
            <td>${t.shamsi_date}</td>
            <td>${t.type === "TRANSFER_OUT" ? t.account : "-"}</td>
            <td>${t.type === "TRANSFER_IN" ? t.account : "-"}</td>
            <td>${Number(t.amount).toLocaleString("fa-IR")}</td>
            <td>${t.description || ""}</td>
        </tr>`;
    });

    document.getElementById("lblTransferSum").innerText =
        total.toLocaleString("fa-IR");

}

/* =========================
   MODAL
========================= */

function showTransferModal() {

    openModal("انتقال وجه", `

<div class="form">

<label>از حساب</label>
<select id="fromAccount"></select>

<label>به حساب</label>
<select id="toAccount"></select>

<label>مبلغ</label>
<input id="transferAmount" type="number">

<label>شرح</label>
<input id="transferDesc">

<div class="modal-footer">

<button class="btn-secondary" onclick="document.getElementById('btnCloseModal').click()">
انصراف
</button>

<button class="btn-success" id="btnSaveTransfer">
ثبت
</button>

</div>

</div>

`);

    fillAccounts("fromAccount");
    fillAccounts("toAccount");

    document.getElementById("btnSaveTransfer").onclick = saveTransfer;

}

/* =========================
   SAVE
========================= */

async function saveTransfer() {

    try {

        const body = {

            from_account_id: Number(document.getElementById("fromAccount").value),
            to_account_id: Number(document.getElementById("toAccount").value),
            amount: Number(document.getElementById("transferAmount").value),
            description: document.getElementById("transferDesc").value

        };

        if (!body.from_account_id || !body.to_account_id)
            return alert("حساب‌ها انتخاب نشده‌اند");

        if (body.amount <= 0)
            return alert("مبلغ نامعتبر است");

        await api.post("/api/transfer", body);

        closeModal();
        await loadTransfers();

    } catch (e) {
        alert(e.message);
    }

}