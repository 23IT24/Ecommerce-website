import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminOnly.js";
import { listUsers, dashboard } from "../controllers/admin.controller.js";

const r = Router();
r.get("/dashboard", auth, adminOnly, dashboard);
r.get("/users", auth, adminOnly, listUsers);

export default r;
