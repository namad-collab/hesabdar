import { api } from "./api.js";

export async function loadTransactions() {

    try {

        const data = await api.get(
            "/api/reports?type=transactions"
        );

        const tbody =
            document.querySelector("#transactionsTable tbody");

        tbody.innerHTML = "";

        data.forEach(t => {

            let type = t.type;

            switch (t.type) {

                case "INCOME":
                    type = "💰 درآمد";
                    break;

                case "EXPENSE":
                    type = "💸 هزینه";
                    break;

                case "TRANSFER_OUT":
                    type = "↗ انتقال";
                    break;

                case "TRANSFER_IN":
                    type = "↙ دریافت";
                    break;

                case "ADJUSTMENT":
                    type = "⚙ اصلاح";
                    break;

            }

            tbody.innerHTML += `

            <tr>

                <td>${t.shamsi_date}</td>

                <td>${type}</td>

                <td>${t.account}</td>

                <td>

                    ${Number(t.amount)
                        .toLocaleString("fa-IR")}

                </td>

                <td>${t.description ?? ""}</td>

            </tr>

            `;

        });

    }
    catch (e) {

        alert(e.message);

    }

}