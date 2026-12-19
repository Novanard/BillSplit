import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { requireMembership, requireAdmin } from "../middleware/access.js";
import { list, create, join, details, removeMember } from "../controllers/apartments.js";

const router = Router();
router.get("/", authenticate, list);
router.post("/", authenticate, create);
router.post("/join", authenticate, join);
router.get("/:id", authenticate, requireMembership, details);
router.delete("/:id/members/:memberId", authenticate, requireMembership, requireAdmin, removeMember);

export default router;
