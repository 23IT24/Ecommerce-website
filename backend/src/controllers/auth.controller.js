import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User.js";
import { generateOtp } from "../utils/generateOtp.js";
import { hashOtp } from "../utils/crypto.js";
import { sendEmail } from "../utils/sendEmail.js";

function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, phone, password } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(409).json({ message: "Email already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email: email.toLowerCase(), phone: phone || "", passwordHash, role: "USER" });
  const token = signToken(user);

  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export async function forgotPassword(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.json({ message: "If the email exists, an OTP will be sent." });

  const otp = generateOtp(6);
  user.resetOtpHash = hashOtp(otp);
  user.resetOtpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins
  await user.save();

  await sendEmail({
    to: user.email,
    subject: "Reset Password OTP",
    text: `Your OTP is ${otp}. It expires in 10 minutes.`
  });

  // For demo/dev: also return OTP so it works without SMTP.
  res.json({ message: "OTP sent (check email/console).", devOtp: otp });
}

export async function resetPassword(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, otp, newPassword } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(400).json({ message: "Invalid OTP" });

  if (!user.resetOtpHash || !user.resetOtpExpiresAt) return res.status(400).json({ message: "OTP not requested" });
  if (user.resetOtpExpiresAt.getTime() < Date.now()) return res.status(400).json({ message: "OTP expired" });

  const ok = hashOtp(otp) === user.resetOtpHash;
  if (!ok) return res.status(400).json({ message: "Invalid OTP" });

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.resetOtpHash = null;
  user.resetOtpExpiresAt = null;
  await user.save();

  res.json({ message: "Password reset successful" });
}

export async function me(req, res) {
  const user = await User.findById(req.user.id).select("_id name email role phone addresses");
  res.json({ user });
}
