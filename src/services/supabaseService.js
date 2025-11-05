import { createClient } from "@supabase/supabase-js";

export async function saveData(data, config) {
    const supabase = createClient(config.SUPABASE_URL, config.SUPABASE_KEY);
    const { error } = await supabase.from("messages").insert([data]);
    if (error) throw new Error(`Supabase error: ${error.message}`);
}
