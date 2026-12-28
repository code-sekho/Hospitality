import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import {
  createAccessToken,
  createRefreshToken,
  readRefreshToken,
  type UserRole
} from "../utils/auth.utils.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
};

// bcrypt reads only 72 bytes and every JWT starts the same way,
// so hash the signature (the last part), which is different for each token
const signature = (token: string) => token.split(".")[2];
async function sendTokens(
  res: Response,
  userId: string,
  role: UserRole
) {
  const refreshToken = createRefreshToken(userId);

  const refreshTokenHash = await bcrypt.hash(
    signature(refreshToken),
    10
  );

  await User.findByIdAndUpdate(userId, { refreshTokenHash });

  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return createAccessToken(userId, role);
}

export async function register(req: Request, res: Response) {
  const { name, phone, password, role } = req.body ?? {};

  if (typeof name !== "string" || !name.trim() || typeof phone !== "string" ||
      !/^[6-9]\d{9}$/.test(phone) || typeof password !== "string" ||
      password.length < 8 || Buffer.byteLength(password) > 72) {
    res.status(400).json({ message: "Enter name, 10-digit mobile and password (8 to 72 characters)" });
    return;
  }

  if (await User.findOne({ phone })) {
    res.status(409).json({ message: "Number already registered" });
    return;
  }

  const user = await User.create({
    name,
    phone,
    passwordHash: await bcrypt.hash(password, 10),
    role: role === "doctor" ? "doctor" : "user", // nobody can sign up as admin
  });

  const accessToken = await sendTokens(res, user.id, user.role);
  res.status(201).json({ accessToken, user: { id: user.id, name: user.name, role: user.role } });
}

export async function login(req: Request, res: Response) {
  const { phone, password } = req.body ?? {};

  if (typeof phone !== "string" || typeof password !== "string") {
    res.status(400).json({ message: "Phone and password are required" });
    return;
  }

  const user = await User.findOne({ phone }).select("+passwordHash");

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    res.status(401).json({ message: "Wrong number or password" });
    return;
  }
  if (user.isBlocked) {
    res.status(403).json({ message: "Account blocked" });
    return;
  }

  const accessToken = await sendTokens(res, user.id, user.role);
  res.json({ accessToken, user: { id: user.id, name: user.name, role: user.role } });
}

export async function getMe(req: Request, res: Response) {
  const user = await User.findById(req.user!.id);
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json({ user: { id: user.id, name: user.name, phone: user.phone, role: user.role } });
}

export async function refresh(req: Request, res: Response) {
  const token: string | undefined = req.cookies?.refreshToken;
  const data = token ? readRefreshToken(token) : null;
  const user = data ? await User.findById(data.userId).select("+refreshTokenHash") : null;

  if (!token || !user || user.isBlocked || !user.refreshTokenHash ||
      !(await bcrypt.compare(signature(token), user.refreshTokenHash))) {
    res.status(401).json({ message: "Please log in again" });
    return;
  }

  // sends a new refresh cookie and saves its hash, so the old token stops working
  const accessToken = await sendTokens(res, user.id, user.role);
  res.json({ accessToken });
}

export async function logout(req: Request, res: Response) {
  const token: string | undefined = req.cookies?.refreshToken;
  const data = token ? readRefreshToken(token) : null;

  if (data) {
    await User.findByIdAndUpdate(data.userId, { $unset: { refreshTokenHash: null } });
  }

  res.clearCookie("refreshToken", cookieOptions);
  res.json({ message: "Logged out" });
}