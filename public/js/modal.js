export function openModal(title, html){

    document.getElementById("modalTitle").innerText = title;

    document.getElementById("modalBody").innerHTML = html;

    document.getElementById("modal")
        .classList.remove("hidden");

}

export function closeModal(){

    document.getElementById("modal")
        .classList.add("hidden");

}

document
.getElementById("btnCloseModal")
.onclick = closeModal;