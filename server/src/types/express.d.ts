
import "express";

declare global {
    namespace Express {
        interface UserPayload {
            id: string;
            role: "user" | "doctor" | "admin" | "compounder";
        }

        interface Request {
            user?: UserPayload;
        }
    }
}

export {};
