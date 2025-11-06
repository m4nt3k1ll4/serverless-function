import { getFromAPI, postToAPI } from "../services/apiService.js";
import { saveData as saveToSupabase } from "../services/supabaseService.js";
import { logInfo, logError } from "../utils/logger.js";
import { getEnv } from "../config/env.js";
import { getTime } from "../utils/helpers.js";

export async function handleRequest(request, env, ctx) {
    const start = Date.now();

    try {
        const body = await request.json();
        const config = getEnv(env);

        logInfo("📩 Incoming request", body);

        // Ejemplo de flujo programático
        switch (body.type) {
            case "NEW_MESSAGE":
                // Guardar en Supabase
                await saveToSupabase(body, config);

                // Consultar API externa
                const apiResponse = await getFromAPI(`${config.API_URL}/validate?id=${body.userId}`);
                logInfo("✅ API Response", apiResponse);
                break;

            case "SYNC_DATA":
                // Ejemplo si más adelante reactivas Mongo o reemplazas por Supabase
                // await saveToMongo("sync_logs", body, config);
                await postToAPI(`${config.API_URL}/sync`, body);
                logInfo("🔁 Data synchronized");
                break;

            default:
                logInfo("⚠️ Unknown operation type:", body.type);
                return new Response(JSON.stringify({ message: "Unknown type" }), { status: 400 });
        }

        const elapsed = getTime(start);
        logInfo(`⏱️ Request completed in ${elapsed} ms`);

        return new Response(
            JSON.stringify({ success: true, elapsed }),
            {
                headers: { "Content-Type": "application/json" },
                status: 200,
            }
        );

    } catch (error) {
        logError("💥 Handler error", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
