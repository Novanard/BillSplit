import { httpError } from "./middleware/errors.js";

export function requiredText(value, max, field) {
    if (typeof value !== "string" || !value.trim() || value.trim().length > max) {
        throw httpError(400, `Enter a valid ${field} (up to ${max} characters).`);
    }
    return value.trim();
}

export function parseId(value) {
    if (!/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) {
        throw httpError(400, "Invalid ID.");
    }
    return Number(value);
}
