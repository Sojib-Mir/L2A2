import type { Request, Response } from "express";
import issueService from "../services/issue.service";
import { sendResponse } from "../../utilits/sendResponse";

export const createIssue = async (req: Request, res: Response) => {
  console.log(req.body);
  const result = await issueService.createIssueIntoDB(req.body);

  sendResponse(
    res,
    { message: "Issue Created Successfully!", data: result },
    201,
  );
};
