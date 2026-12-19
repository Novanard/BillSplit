import { db } from "../db.js";
import { parseId } from "../http.js";
import { httpError } from "./errors.js";

export async function requireMembership(req, res, next) {
    let apartmentId;
    if (req.params.choreId) {
        const [[chore]] = await db.execute("SELECT * FROM chores WHERE id = ?", [parseId(req.params.choreId)]);
        if (!chore) throw httpError(404, "Chore not found.");
        req.chore = chore;
        apartmentId = chore.apartment_id;
    } else {
        apartmentId = parseId(req.params.id);
    }
    const [[row]] = await db.execute(
        `SELECT a.id, m.id AS memberId, m.role FROM apartments a
         LEFT JOIN members m ON m.apartment_id = a.id AND m.user_id = ? AND m.is_active
         WHERE a.id = ?`, [req.user.id, apartmentId]);
    if (!row) throw httpError(404, "Apartment not found.");
    if (!row.memberId) throw httpError(403, "Membership required.");
    req.apartmentId = apartmentId;
    req.member = { id: row.memberId, role: row.role };
    next();
}

export function requireAdmin(req, res, next) {
    if (req.member.role !== "admin") throw httpError(403, "Admin access required.");
    next();
}
