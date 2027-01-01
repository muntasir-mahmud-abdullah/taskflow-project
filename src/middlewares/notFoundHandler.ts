import type { RequestHandler } from "express";
import { sendResponse } from "../utils/sendResponse";

const notFoundHandler: RequestHandler = (_req, res, _next) => {
	return sendResponse(res,{
		success: false,
        statusCode:404,
		message: "Route not found",
	});
};

export default notFoundHandler;
