import { Response } from "express";

export async function sendResponse(
  res: Response,
  statusCode: number,
  data: any,
  message: string,
): Promise<Response> {
  return res.status(statusCode).json({
    success: statusCode >= 200 && statusCode < 300,
    message,
    data,
  });
}
