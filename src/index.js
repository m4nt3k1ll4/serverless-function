import { handleRequest } from "./routes/handler.js";

export default {
    async fetch(request, env, ctx) {
        try {
            if (request.method === "POST") {
                return await handleRequest(request, env, ctx);
            }
            return new Response("Only POST method allowed", { status: 405 });
        } catch (err) {
            console.error("Global error:", err);
            return new Response("Internal Server Error", { status: 500 });
        }
    },
};