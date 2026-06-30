async function ping(){

    const r=await fetch("/api/ping");

    const j=await r.json();

    document.getElementById("version").innerText=j.data.version;

    document.getElementById("result").textContent=
        JSON.stringify(j,null,4);

}

async function loadAccounts(){

    const r=await fetch("/api/accounts");

    const j=await r.json();

    const tbody=document.querySelector("#accountsTable tbody");

    tbody.innerHTML="";

    j.data.forEach(a=>{

        tbody.innerHTML += `
        <tr>

        <td>${a.name}</td>

        <td>${a.account_type}</td>

        <td>${a.current_balance.toLocaleString("fa-IR")}</td>

        <td>
        <button onclick="deleteAccount(${a.id})">
        حذف
        </button>
        </td>

        </tr>
        `;


    });

}

document.getElementById("btnNewAccount").onclick = async () => {

    const name = prompt("نام حساب");

    if (!name || !name.trim()) return;

    try {

        const response = await fetch("/api/accounts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name.trim(),
                account_type: "BANK",
                opening_balance: 0
            })
        });

        const result = await response.json();

        if (!result.success) {
            alert(result.message);
            return;
        }

        await loadAccounts();

    } catch (err) {

        console.error(err);
        alert("خطا در ارتباط با سرور");

    }

};

window.deleteAccount = async function(id){

    if(!confirm("حذف شود؟"))
        return;

    await fetch("/api/accounts",{

        method:"DELETE",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({id})

    });

    loadAccounts();

}


ping();
loadAccounts();