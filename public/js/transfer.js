import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

let transfers = [];
let filtered = [];

window.onload = async () => {

    bindEvents();
    await loadTransfers();

};

/* =========================
   Event Binding
========================= */

function bindEvents() {

    const btnRefresh = document.getElementById("btnRefreshTransfer");
    if (btnRefresh)
        btnRefresh.onclick = loadTransfers;

    const txt = document.getElementById("txtSearchTransfer");
    if (txt)
        txt.onkeyup = filterTransfers;

    const from = document.getElementById("fromDate");
    if (from)
        from.onchange = filterTransfers;

    const to = document.getElementById("toDate");
    if (to)
        to.onchange = filterTransfers;

    const btnNew = document.getElementById("btnTransferModal");
    if (btnNew)
        btnNew.onclick = showTransferModal;

}

/* =========================
   Load Transfers
========================= */

export async function loadTransfers() {

    try {

        transfers = await api.get("/api/reports?type=transfers");
        filtered = [...transfers];

        renderTransfers();

    } catch (e) {
        alert(e.message);
    }

}

/* =========================
   Filter
========================= */

function filterTransfers() {

    const search = document
        .getElementById("txtSearchTransfer")
        .value
        .trim()
        .toLowerCase();

    const from = document.getElementById("fromDate").value;
    const to = document.getElementById("toDate").value;

    filtered = transfers.filter(t => {

        const text = (
            (t.from_account || "") +
            (t.to_account || "") +
            (t.description || "")
        ).toLowerCase();

        if (search && !text.includes(search))
            return false;

        if (from && t.gregorian_date < from)
            return false;

        if (to && t.gregorian_date > to)
            return false;

        return true;

    });

    renderTransfers();

}

/* =========================
   Render Table
========================= */

function renderTransfers() {

    const tbody = document.querySelector("#transferTable tbody");
    tbody.innerHTML = "";

    let total = 0;

    if (filtered.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5">هیچ انتقالی یافت نشد.</td>
            </tr>
        `;

        return;
    }

    filtered.forEach(t => {

        total += Number(t.amount);

        tbody.innerHTML += `
        <tr>
            <td>${t.shamsi_date}</td>
            <td>${t.from_account}</td>
            <td>${t.to_account}</td>
            <td>${Number(t.amount).toLocaleString("fa-IR")}</td>
            <td>${t.description || ""}</td>
        </tr>
        `;

    });

    document.getElementById("lblTransferSum").innerText =
        total.toLocaleString("fa-IR");

}

/* =========================
   Modal
========================= */

function showTransferModal() {

    openModal(
        "ثبت انتقال",
        `
        <div class="form">

            <label>از حساب</label>
            <select id="fromAccount"></select>

            <label>به حساب</label>
            <select id="toAccount"></select>

            <label>مبلغ</label>
            <input id="transferAmount" type="number">

            <label>شرح</label>
            <input id="transferDescription">

            <div class="modal-footer">

                <button class="btn-secondary"
                    onclick="document.getElementById('btnCloseModal').click()">
                    انصراف
                </button>

                <button class="btn-success" id="btnSaveTransfer">
                    ذخیره
                </button>

            </div>

        </div>
        `
    );

    // پر کردن حساب‌ها
    fillAccounts("fromAccount");
    fillAccounts("toAccount");

    document.getElementById("btnSaveTransfer")
        .onclick = saveTransfer;

}

/* =========================
   Save Transfer
========================= */

async function saveTransfer() {

    try {

        const body = {

            from_account_id: Number(document.getElementById("fromAccount").value),
            to_account_id: Number(document.getElementById("toAccount").value),
            amount: Number(document.getElementById("transferAmount").value),
            description: document.getElementById("transferDescription").value.trim()

        };

        if (!body.from_account_id || !body.to_account_id) {
            alert("حساب‌ها انتخاب نشده‌اند");
            return;
        }

        if (body.amount <= 0) {
            alert("مبلغ معتبر نیست");
            return;
        }

        await api.post("/api/transfers", body);

        closeModal();
        await loadTransfers();

    } catch (e) {
        alert(e.message);
    }

}

/* =========================
   Global
========================= */

window.loadTransfers = loadTransfers;