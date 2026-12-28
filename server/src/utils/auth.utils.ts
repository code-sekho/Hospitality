
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

export type UserRole = "user" | "doctor" | "admin" | "compounder";

interface TokenPayload {
    userId: string;
    role: UserRole;
}

// Create Access Token
export function createAccessToken(
    userId: string,
    role: UserRole
): string {
    return jwt.sign(
        { userId, role },
        config.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    );
}

// Read Access Token
export function readAccessToken(token: string): TokenPayload | null {
    try {
        return jwt.verify(
            token,
            config.ACCESS_TOKEN_SECRET
        ) as TokenPayload;
    } catch {
        return null;
    }
}

// Create Refresh Token
export function createRefreshToken(userId: string): string {
    return jwt.sign(
        { userId },
        config.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    );
}

// Read Refresh Token
export function readRefreshToken(token: string): { userId: string } | null {
    try {
        return jwt.verify(
            token,
            config.REFRESH_TOKEN_SECRET
        ) as { userId: string };
    } catch {
        return null;
    }
}
