export function openModal(title, html){

    document.getElementById("modalTitle").innerText = title;

    document.getElementById("modalBody").innerHTML = html;

    const m = document.getElementById("modal");

    m.classList.remove("hidden");

    m.classList.add("show");

}

export function closeModal(){

    const m = document.getElementById("modal");

    m.classList.remove("show");

    m.classList.add("hidden");

}

document
.getElementById("btnCloseModal")
.onclick = closeModal;