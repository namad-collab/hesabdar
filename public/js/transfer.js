import { api } from "./api.js";
import { openModal, closeModal } from "./modal.js";
import { fillAccounts } from "./accounts.js";

let accounts = [];

window.onload = async () => {

    await loadAccounts();

    bindEvents();

};

async function loadAccounts() {

    try {

        accounts = await api.get("/api/accounts");

    }
    catch (e) {

        alert(e.message);

    }

}

function bindEvents() {

    const btn = document.getElementById("btnTransferModal");

    if (btn)
        btn.onclick = showTransferModal;

    const refresh = document.getElementById("btnRefreshTransfer");

    if (refresh)
        refresh.onclick = loadTransfers;

}

async function loadTransfers() {

    try {

        // فعلاً خالی
        // بعداً لیست انتقال‌ها اضافه می‌شود.

    }
    catch (e) {

        alert(e.message);

    }

}

function showTransferModal() {

    openModal(

        "انتقال وجه",

        `
<div class="form">

<label>حساب مبدا</label>

<select id="transferFrom"></select>

<label>حساب مقصد</label>

<select id="transferTo"></select>

<label>مبلغ</label>

<input
id="transferAmount"
type="number"
value="0">

<label>شرح</label>

<input
id="transferDescription">

<div class="modal-footer">

<button
class="btn-secondary"
onclick="document.getElementById('btnCloseModal').click()">

انصراف

</button>

<button
class="btn-success"
id="btnSaveTransfer">

ثبت انتقال

</button>

</div>

</div>
`
    );

    fillAccounts("transferFrom");
    fillAccounts("transferTo");

    document.getElementById("btnSaveTransfer").onclick =
        saveTransfer;

}

async function saveTransfer() {

    try {

        const body = {

            from_account_id:
                Number(document.getElementById("transferFrom").value),

            to_account_id:
                Number(document.getElementById("transferTo").value),

            amount:
                Number(document.getElementById("transferAmount").value),

            description:
                document.getElementById("transferDescription").value.trim()

        };

        if (body.from_account_id === body.to_account_id) {

            alert("حساب مبدا و مقصد نمی‌توانند یکسان باشند.");

            return;

        }

        if (body.amount <= 0) {

            alert("مبلغ معتبر نیست.");

            return;

        }

        await api.post("/api/transfer", body);

        closeModal();

        alert("انتقال با موفقیت ثبت شد.");

    }
    catch (e) {

        alert(e.message);

    }

}

window.loadTransfers = loadTransfers;