import type { ErrorRequestHandler } from "express";
import { sendResponse } from "../utils/sendResponse";

const globalErrorHandler: ErrorRequestHandler = (_err, _req, res, _next) => {
	const statusCode = 500;
	const message = "Internal Server Error";

	return sendResponse(res, {
		success: false,
		statusCode,
		message,
	});
};

export default globalErrorHandler;
