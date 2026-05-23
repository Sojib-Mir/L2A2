import type { Request, Response } from "express";
import authService from "../services/auth.service";
import { sendResponse } from "../../utilits/sendResponse";
import { signToken } from "../../utilits/jwt";

export const signup = async (req: Request, res: Response) => {
  const user = await authService.createUser(req.body);
  console.log(user)

  if (!user) {
    sendResponse(res, { message: "Failed to Create User" }, 400);
    return;
  }

  sendResponse(res, { message: "User Registered Successfully!", data: user }, 201);
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await authService.validateUser(email, password);

  if (!user) {
    sendResponse(res, { message: "Invalid email or password" }, 400);
    return;
  }

  const { accessToken } = signToken(user);

  const result = {
      accessToken,
      user: user,
  };

  return sendResponse(
    res,
    { message: "User Login Successfully!", data: result },
    200,
  );
};
