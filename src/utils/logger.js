export function logInfo(message, data = null) {
    const time = new Date().toISOString();
    console.log(`[INFO] ${time} :: ${message}`, data ?? "");
}

export function logError(message, error) {
    const time = new Date().toISOString();
    console.error(`[ERROR] ${time} :: ${message}`, error);
}
