import config from "../config";
import type { RUser } from "../types";
import jwt, { type JwtPayload } from "jsonwebtoken";

export const verifyToken = (token: string, type: "access" | "refresh") => {
  const secret = type === "refresh" ? config.refresh_secret : config.jwt_secret;
  const decoded = jwt.verify(token, secret) as JwtPayload;
  return decoded;
};

export const signToken = (payload: RUser & { id: number }) => {
  const accessToken = jwt.sign(payload, config.jwt_secret, {
    expiresIn: "7d",
  });

  const refreshToken = jwt.sign(payload, config.refresh_secret, {
    expiresIn: "60d",
  });

  return { accessToken, refreshToken };
};
