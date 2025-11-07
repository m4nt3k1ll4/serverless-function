import { handleRequest } from "./routes/handler.js";

export default {
  async fetch(request, env, ctx) {
    try {

      // return new Response(JSON.stringify(env), {
      //   headers: { "Content-Type": "application/json" },
      // });

      if (request.method === "POST") {
        return await handleRequest(request, env, ctx);
      }
      return new Response(
        JSON.stringify({ error: "Only POST method allowed" }),
        { status: 405, headers: { "Content-Type": "application/json" } }
      );

    } catch (err) {
      console.error("Global error:", err);
      return new Response(
        JSON.stringify({ error: "Internal Server Error" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  },
};
