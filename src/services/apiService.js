export async function getFromAPI(url) {
    console.log(`➡️ GET ${url}`);
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`GET ${url} failed with status ${response.status}`);
    }
    return await response.json();
}

export async function postToAPI(url, data) {
    console.log(`➡️ POST ${url}`);
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error(`POST ${url} failed with status ${response.status}`);
    }
    return await response.json();
}
