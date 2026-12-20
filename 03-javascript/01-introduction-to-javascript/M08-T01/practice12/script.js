function isArrayOrObject(value) {
    if (Array.isArray(value)) return "Array";
    if (typeof value === "object" && value !== null) return "Object";
    return "Neither";
}