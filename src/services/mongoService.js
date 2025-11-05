export async function saveData(collection, data, config) {
    const url = `${config.MONGO_API_URL}/action/insertOne`;
    const payload = {
        collection,
        database: config.MONGO_DB,
        dataSource: config.MONGO_CLUSTER,
        document: data,
    };

    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "api-key": config.MONGO_API_KEY,
        },
        body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error(`Mongo API error: ${res.statusText}`);
    return await res.json();
}
