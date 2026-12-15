import jwt from "jsonwebtoken";
import { httpError } from "./errors.js";

// Creates a signed token that proves who the user is, valid for 7 days.
export function createToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );
}

// Lets the request through only with a valid "Authorization: Bearer <token>" header.
// On success, req.user = { id, name, email }.
export function authenticate(req, res, next) {
  const header = req.headers.authorization ?? "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw httpError(401, "Missing token");
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, name: payload.name, email: payload.email };
  } catch {
    throw httpError(401, "Invalid or expired token");
  }

  next();
}
