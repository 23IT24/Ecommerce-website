import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listMyNotifications, markRead } from "../controllers/notification.controller.js";

const r = Router();
r.get("/", auth, listMyNotifications);
r.put("/:id/read", auth, markRead);

export default r;
