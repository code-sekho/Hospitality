import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
// Create Access Token
export function createAccessToken(userId, role) {
    return jwt.sign({ userId, role }, config.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
}
// Read Access Token
export function readAccessToken(token) {
    try {
        return jwt.verify(token, config.ACCESS_TOKEN_SECRET);
    }
    catch {
        return null;
    }
}
// Create Refresh Token
export function createRefreshToken(userId) {
    return jwt.sign({ userId }, config.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
}
// Read Refresh Token
export function readRefreshToken(token) {
    try {
        return jwt.verify(token, config.REFRESH_TOKEN_SECRET);
    }
    catch {
        return null;
    }
}
