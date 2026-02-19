import { Router } from "express";
import { body } from "express-validator";
import { register, login, forgotPassword, resetPassword, me } from "../controllers/auth.controller.js";
import { auth } from "../middleware/auth.js";

const r = Router();

r.post("/register",
  body("name").isLength({ min: 2 }),
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  register
);

r.post("/login",
  body("email").isEmail(),
  body("password").isLength({ min: 1 }),
  login
);

r.post("/forgot-password",
  body("email").isEmail(),
  forgotPassword
);

r.post("/reset-password",
  body("email").isEmail(),
  body("otp").isLength({ min: 4 }),
  body("newPassword").isLength({ min: 6 }),
  resetPassword
);

r.get("/me", auth, me);

export default r;
