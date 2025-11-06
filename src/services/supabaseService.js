import { createClient } from "@supabase/supabase-js";
import { getEnv } from "../config/env.js";

let supabase = null;

export function initSupabase(env) {
    const { SUPABASE_URL, SUPABASE_KEY } = getEnv(env);

    if (!SUPABASE_URL || !SUPABASE_KEY) {
        throw new Error("Faltan variables de entorno de Supabase");
    }

    if (!supabase) {
        supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    }

    return supabase;
}

export async function saveData(data, env) {
    const supabase = initSupabase(env);
    const { error } = await supabase.from("messages").insert([data]);

    if (error) {
        throw new Error(`Supabase error: ${error.message}`);
    }

    return { success: true };
}

// Ejemplo para lecturas (por si lo necesitas después)
export async function getMessages(env) {
    const supabase = initSupabase(env);
    const { data, error } = await supabase.from("messages").select("*");

    if (error) {
        throw new Error(`Supabase error: ${error.message}`);
    }

    return data;
}
