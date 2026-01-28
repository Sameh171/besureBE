import * as jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
dotenv.config();

const jwtSecret = process.env.JWT_SECRET as string;
const jwtRefreshSecret = process.env.jwtRefreshSecret as string

if (!jwtSecret || !jwtRefreshSecret) {
    throw new Error("JWT_SECRET is not defined");
}


export const generateTokens = (userId: string, email: string , role:string): { accessToken: string; refreshToken: string } => {
    const accessToken = jwt.sign({ userId, email , role }, jwtSecret, {
        expiresIn: "15m",
    });

    const refreshToken = jwt.sign({ userId, email , role}, jwtRefreshSecret, {
        expiresIn: "7d",
    });

    return { accessToken, refreshToken };
};

export const verifyToken = (token: string): { userId: string; email: string;  role:string } | null => {
    try {
        return jwt.verify(token, jwtSecret) as { userId: string; email: string; role:string };
    } catch {
        return null;
    }
};
