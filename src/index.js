export default {

    async fetch(request){

        const url=new URL(request.url);

        if(url.pathname==="/api/ping"){

            return Response.json({

                success:true,

                version:"0.1.2",

                server:"Cloudflare Worker",

                time:new Date().toISOString()

            });

        }

        return new Response("Not Found",{
            status:404
        });

    }

}