// async function ping(){

//     const r=await fetch("/api/ping");

//     const j=await r.json();

//     document.getElementById("version").innerText=j.data.version;

//     document.getElementById("result").textContent=
//         JSON.stringify(j,null,4);

// }

// async function loadAccounts(){

//     const r=await fetch("/api/accounts");

//     const j=await r.json();

//     const tbody=document.querySelector("#accountsTable tbody");

//     tbody.innerHTML="";

//     j.data.forEach(a=>{

//         tbody.innerHTML += `
//         <tr>

//         <td>${a.name}</td>

//         <td>${a.account_type}</td>

//         <td>${a.current_balance.toLocaleString("fa-IR")}</td>

//         <td>
//         <button onclick="deleteAccount(${a.id})">
//         حذف
//         </button>
//         </td>

//         </tr>
//         `;


//     });

// }


// document.getElementById("btnNewAccount").onclick = openModal;

// document.getElementById("btnCancelAccount").onclick = closeModal;


// document.getElementById("btnSaveAccount").onclick = async ()=>{

//     const name=document.getElementById("accName").value.trim();

//     if(!name){

//         alert("نام حساب را وارد کنید.");

//         return;

//     }

//     const account_type=document.getElementById("accType").value;

//     const opening_balance=
//         Number(document.getElementById("accBalance").value);

//     const r=await fetch("/api/accounts",{

//         method:"POST",

//         headers:{
//             "Content-Type":"application/json"
//         },

//         body:JSON.stringify({

//             name,
//             account_type,
//             opening_balance

//         })

//     });

//     const j=await r.json();

//     if(!j.success){

//         alert(j.message);

//         return;

//     }

//     closeModal();

//     document.getElementById("accName").value="";

//     document.getElementById("accBalance").value=0;

//     loadAccounts();

// };



// window.deleteAccount = async function(id){

//     if(!confirm("حذف شود؟"))
//         return;

//     await fetch("/api/accounts",{

//         method:"DELETE",

//         headers:{
//             "Content-Type":"application/json"
//         },

//         body:JSON.stringify({id})

//     });

//     loadAccounts();

// }


// ping();
// loadAccounts();


// window.onload = async () => {

//     await loadDashboard();

//     await loadAccounts();

// };

// function openModal(){

//     document.getElementById("modal").classList.remove("hidden");

// }

// function closeModal(){

//     document.getElementById("modal").classList.add("hidden");

// }

import { loadAccounts, fillAccounts } from "./accounts.js";
import { loadDashboard } from "./dashboard.js";
import { api } from "./api.js";


window.onload = async () => {

    await loadDashboard();

    await loadAccounts();

    await fillAccounts("incomeAccount");

    document.getElementById("btnNewAccount").onclick = async () => {

        const name = prompt("نام حساب");

        if (!name)
            return;

        try {

            await api.post("/api/accounts", {

                name,
                account_type: "BANK",
                opening_balance: 0

            });

            await loadDashboard();

            await loadAccounts();

        } catch (e) {

            alert(e.message);

        }

    };

};


document.getElementById("btnIncome").onclick = async ()=>{

    const body = {

        account_id:Number(
            document.getElementById("incomeAccount").value
        ),

        amount:Number(
            document.getElementById("incomeAmount").value
        ),

        description:
            document.getElementById("incomeDescription").value

    };

    const r = await fetch("/api/income",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(body)

    });

    const j = await r.json();

    alert(j.data?.message || j.message);

    await loadDashboard();

    await loadAccounts();

};