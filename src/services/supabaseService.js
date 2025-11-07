import { createClient } from "@supabase/supabase-js";
import { getEnv } from "../config/env.js";

let supabase = null;

export function initSupabase(env) {
	const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = getEnv(env);

	if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
		throw new Error("Faltan variables de entorno de Supabase (URL o Service Role Key)");
	}

	if (!supabase) {
		supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
	}

	return supabase;
}

export async function saveData(data, env) {
	const supabase = initSupabase(env);
	
    // CAMBIO: Corregido el nombre de la tabla
	const { error } = await supabase.from("supabase_connection").insert([data]); // <-- 'connection' con dos 'n'

	if (error) {
		throw new Error(`Supabase error: ${error.message}`);
	}

	return { success: true };
}

export async function getMessages(env) {
	const supabase = initSupabase(env);

    // CAMBIO: Corregido también aquí por consistencia
	const { data, error } = await supabase.from("supabase_connection").select("*"); // <-- 'connection' con dos 'n'

	if (error) {
		throw new Error(`Supabase error: ${error.message}`);
	}

	return data;
}