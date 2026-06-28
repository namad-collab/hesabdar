document
.getElementById("btnPing")
.onclick=async()=>{

    const r=await fetch("/api/ping");

    const j=await r.json();

    document.getElementById("result").textContent=
        JSON.stringify(j,null,4);

}