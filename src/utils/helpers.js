export function getTime(start) {
    return Date.now() - start;
}

export function isEmpty(obj) {
    return !obj || Object.keys(obj).length === 0;
}
