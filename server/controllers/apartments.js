import { randomBytes } from "node:crypto";
import { db, transaction } from "../db.js";
import { httpError } from "../middleware/errors.js";
import { parseId, requiredText } from "../http.js";

// Separate sums avoid multiplying rows when a member has several shares and payments.
const balance = `
    COALESCE((SELECT SUM(amount_agorot) FROM expenses WHERE paid_by = m.id), 0)
  - COALESCE((SELECT SUM(share_agorot) FROM expense_shares WHERE member_id = m.id), 0)
  + COALESCE((SELECT SUM(amount_agorot) FROM settlements WHERE from_member = m.id AND status = 'paid'), 0)
  - COALESCE((SELECT SUM(amount_agorot) FROM settlements WHERE to_member = m.id AND status = 'paid'), 0)`;

export async function list(req, res) {
    const [rows] = await db.execute(
        `SELECT a.id, a.name, a.address, m.id AS memberId, m.role, (${balance}) AS balanceAgorot
         FROM members m JOIN apartments a ON a.id = m.apartment_id
         WHERE m.user_id = ? AND m.is_active ORDER BY a.id`, [req.user.id]);
    res.json(rows.map(row => ({ ...row, balanceAgorot: Number(row.balanceAgorot) })));
}

export async function create(req, res) {
    const name = requiredText(req.body?.name, 80, "name");
    const address = requiredText(req.body?.address, 150, "address");
    const inviteCode = randomBytes(4).toString("hex").toUpperCase();
    const apartment = await transaction(async connection => {
        const [result] = await connection.execute(
            "INSERT INTO apartments (name, address, invite_code, created_by) VALUES (?, ?, ?, ?)",
            [name, address, inviteCode, req.user.id]);
        const [member] = await connection.execute(
            "INSERT INTO members (apartment_id, user_id, role) VALUES (?, ?, 'admin')",
            [result.insertId, req.user.id]);
        return { id: result.insertId, name, address, inviteCode, memberId: member.insertId, role: "admin" };
    });
    res.status(201).json(apartment);
}

export async function join(req, res) {
    const code = requiredText(req.body?.inviteCode, 8, "invite code").toUpperCase();
    if (!/^[A-Z0-9]{8}$/.test(code)) throw httpError(400, "Invalid invite code.");
    const result = await transaction(async connection => {
        const [[apartment]] = await connection.execute(
            "SELECT id, name, address FROM apartments WHERE invite_code = ? FOR UPDATE", [code]);
        if (!apartment) throw httpError(404, "Invite code not found.");
        const args = [apartment.id, req.user.id];
        const [[existing]] = await connection.execute(
            "SELECT id, is_active FROM members WHERE apartment_id = ? AND user_id = ?", args);
        if (existing?.is_active) throw httpError(409, "Already a member.");
        if (existing) {
            await connection.execute("UPDATE members SET is_active = TRUE, joined_at = NOW() WHERE id = ?", [existing.id]);
            return { ...apartment, memberId: existing.id, role: "member" };
        }
        const [member] = await connection.execute("INSERT INTO members (apartment_id, user_id) VALUES (?, ?)", args);
        return { ...apartment, memberId: member.insertId, role: "member" };
    });
    res.status(201).json(result);
}

export async function details(req, res) {
    const [[apartment]] = await db.execute(
        "SELECT id, name, address, invite_code AS inviteCode FROM apartments WHERE id = ?", [req.apartmentId]);
    if (req.member.role !== "admin") delete apartment.inviteCode;
    const [members] = await db.execute(
        `SELECT m.id, u.name, m.role FROM members m JOIN users u ON u.id = m.user_id
         WHERE m.apartment_id = ? AND m.is_active ORDER BY m.id`, [req.apartmentId]);
    res.json({ ...apartment, role: req.member.role, memberId: req.member.id, members });
}

export async function removeMember(req, res) {
    const memberId = parseId(req.params.memberId);
    await transaction(async connection => {
        const [[member]] = await connection.execute(
            `SELECT m.role, (${balance}) AS balanceAgorot FROM members m
             WHERE m.id = ? AND m.apartment_id = ? AND m.is_active FOR UPDATE`,
            [memberId, req.apartmentId]);
        if (!member) throw httpError(404, "Member not found.");
        if (member.role === "admin") throw httpError(409, "Cannot remove the apartment admin.");
        if (Number(member.balanceAgorot) !== 0) throw httpError(409, "Settle the outstanding balance first.");
        await connection.execute("UPDATE members SET is_active = FALSE WHERE id = ?", [memberId]);
    });
    res.sendStatus(204);
}
