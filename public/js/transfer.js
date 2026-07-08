import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

import { initDatePicker } from "./datePicker.js";

let transfers = [];

window.onload = async () => {

    bindEvents();

    initDatePicker("#fromDate");
    initDatePicker("#toDate");
    
    await loadTransfers();
};

function bindEvents() {

    const btnNew = document.getElementById("btnNewTransfer");
    if (btnNew)
        btnNew.onclick = showTransferModal;

    const btnRefresh = document.getElementById("btnRefreshTransfer");
    if (btnRefresh)
        btnRefresh.onclick = loadTransfers;
}

async function loadTransfers() {

    try {

        transfers = await api.get("/api/reports?type=transfers");
        renderTransfers();

    } catch (e) {
        alert(e.message);
    }
}

function renderTransfers() {

    const tbody = document.querySelector("#transferTable tbody");
    tbody.innerHTML = "";

    if (!transfers.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5">هیچ انتقالی یافت نشد</td>
            </tr>
        `;
        return;
    }

    transfers.forEach(t => {

        tbody.innerHTML += `
        <tr>
            <td>${t.shamsi_date}</td>
            <td>${t.from_account}</td>
            <td>${t.to_account}</td>
            <td>${Number(t.amount).toLocaleString("fa-IR")}</td>
            <td>${t.description || "-"}</td>
        </tr>
        `;
    });
}

function showTransferModal() {

    openModal(
        "انتقال وجه",
        `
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
                    ذخیره
                </button>

            </div>

        </div>
        `
    );

    fillAccounts("fromAccount");
    fillAccounts("toAccount");

    document.getElementById("btnSaveTransfer").onclick = saveTransfer;
}

async function saveTransfer() {

    const body = {

        from_account_id: Number(document.getElementById("fromAccount").value),
        to_account_id: Number(document.getElementById("toAccount").value),
        amount: Number(document.getElementById("transferAmount").value),
        description: document.getElementById("transferDesc").value.trim()

    };

    if (body.from_account_id === body.to_account_id) {
        alert("حساب‌ها نباید یکسان باشند");
        return;
    }

    if (body.amount <= 0) {
        alert("مبلغ نامعتبر است");
        return;
    }

    try {

        await api.post("/api/transfer", body);

        closeModal();
        await loadTransfers();

    } catch (e) {
        alert(e.message);
    }
}