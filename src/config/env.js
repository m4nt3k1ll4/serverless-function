export function getEnv(env) {
    return {
        API_URL: env.API_URL,
        SUPABASE_URL: env.SUPABASE_URL,
        SUPABASE_KEY: env.SUPABASE_KEY,
        MONGO_API_URL: env.MONGO_API_URL,
        MONGO_API_KEY: env.MONGO_API_KEY,
        MONGO_DB: env.MONGO_DB,
        MONGO_CLUSTER: env.MONGO_CLUSTER,
    };
}
