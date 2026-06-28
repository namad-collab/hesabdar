/*
Project : Hesabdar
Version : v0.1.0
*/

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API Test
    if (url.pathname === "/api/ping") {
      return Response.json({
        success: true,
        version: "0.1.0",
        time: new Date().toISOString()
      });
    }

    // سرو فایل‌های استاتیک
    //return env.ASSETS.fetch(request);
    return new Response("Hesabdar v0.1.0", {
      headers: {
        "content-type": "text/plain; charset=utf-8"
      }
});
  }
};
