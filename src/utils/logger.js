export function logInfo(message, data = null) {
    const time = new Date().toISOString();
    console.log(`\x1b[32m[INFO] ${time}\x1b[0m :: ${message}`, data ?? "");
}

export function logError(message, error) {
    const time = new Date().toISOString();
    console.error(`\x1b[31m[ERROR] ${time}\x1b[0m :: ${message}`, error);
}
