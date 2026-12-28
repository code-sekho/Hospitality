
import type { Request, Response, NextFunction } from "express";
import { readAccessToken } from "../utils/auth.utils.js";

export function Authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        // Get access token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Access token is required"
            });
            return;
        }

        const accessToken = authHeader.split(" ")[1];

        // Verify access token
        const payload = readAccessToken(accessToken);

        if (!payload) {
            res.status(401).json({
                success: false,
                message: "Invalid or expired access token"
            });
            return;
        }

        // Store user details in request
        req.user = {
            id: payload.userId,
            role: payload.role
        };

        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Authentication failed"
        });
    }
}
