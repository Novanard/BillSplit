import bcrypt from "bcryptjs";
import { db } from "../db.js";
import { createToken } from "../middleware/auth.js";
import { httpError } from "../middleware/errors.js";
import { validateRegister, validateLogin } from "../utils/validation.js";

// POST /api/auth/register  { name, email, password }  ->  201 { token, user }
export async function register(req, res) {
  const body = req.body ?? {};
  const errors = validateRegister(body);
  if (errors.length > 0) {
    throw httpError(400, errors.join(", "));
  }

  const name = body.name.trim();
  const email = body.email.trim().toLowerCase();

  const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
  if (existing.length > 0) {
    throw httpError(409, "Email is already registered");
  }

  const passwordHash = await bcrypt.hash(body.password, 12);
  const [result] = await db.query(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash],
  );

  const user = { id: result.insertId, name, email };
  res.status(201).json({ token: createToken(user), user });
}

// POST /api/auth/login  { email, password }  ->  200 { token, user }
export async function login(req, res) {
  const body = req.body ?? {};
  const errors = validateLogin(body);
  if (errors.length > 0) {
    throw httpError(400, errors.join(", "));
  }

  const email = body.email.trim().toLowerCase();
  const [rows] = await db.query(
    "SELECT id, name, email, password_hash FROM users WHERE email = ?",
    [email],
  );
  const found = rows[0];

  const passwordOk = found !== undefined && (await bcrypt.compare(body.password, found.password_hash));
  if (!passwordOk) {
    throw httpError(401, "Wrong email or password");
  }

  const user = { id: found.id, name: found.name, email: found.email };
  res.json({ token: createToken(user), user });
}

// GET /api/auth/me  (needs authenticate)  ->  200 { id, name, email }
export async function me(req, res) {
  const [rows] = await db.query("SELECT id, name, email FROM users WHERE id = ?", [req.user.id]);
  if (rows.length === 0) {
    throw httpError(401, "User no longer exists");
  }
  res.json(rows[0]);
}
