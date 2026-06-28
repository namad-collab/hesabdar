/*
Project : Hesabdar
Version : v0.1.1
*/

const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<title>حسابدار</title>
<style>
body{
    margin:0;
    font-family:tahoma;
    background:#f5f5f5;
}
header{
    background:#1976d2;
    color:#fff;
    padding:15px;
    font-size:22px;
}
main{
    padding:30px;
}
.card{
    background:#fff;
    padding:20px;
    border-radius:10px;
    box-shadow:0 0 8px rgba(0,0,0,.08);
}
button{
    padding:10px 20px;
    cursor:pointer;
}
pre{
    background:#eee;
    padding:10px;
}
</style>
</head>

<body>

<header>
Hesabdar v0.1.1
</header>

<main>

<div class="card">

<h2>سیستم آماده است ✅</h2>

<button onclick="ping()">
تست API
</button>

<pre id="result"></pre>

</div>

</main>

<script>

async function ping(){

    const r=await fetch('/api/ping');

    const j=await r.json();

    document.getElementById('result').textContent=
        JSON.stringify(j,null,2);

}

</script>

</body>

</html>`;

export default {

    async fetch(request, env){

        const url=new URL(request.url);

        if(url.pathname==="/api/ping"){

            return Response.json({

                success:true,

                version:"0.1.1",

                time:new Date().toISOString()

            });

        }

        return new Response(html,{
            headers:{
                "content-type":"text/html;charset=UTF-8"
            }
        });

    }

}
