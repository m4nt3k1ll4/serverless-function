export async function getFromAPI(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GET failed: ${res.status} ${res.statusText}`);
    return await res.json();
}

export async function postToAPI(url, data) {
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`POST failed: ${res.status} ${res.statusText}`);
    return await res.json();
}
