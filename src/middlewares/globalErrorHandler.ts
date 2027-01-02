import type { ErrorRequestHandler } from "express";
import { sendResponse } from "../utils/sendResponse";
import { AppError } from "./appError";

const globalErrorHandler: ErrorRequestHandler = (err, _req, res, next) => {
	if (res.headersSent) {
		return next(err);
	}
	let statusCode = 500;
	let message = "Internal Server Error";
	if (err instanceof AppError) {
		sendResponse(res, {
			success: false,
			statusCode: err.statusCode,
			message: err.message,
		});
	} else if (
		err instanceof SyntaxError &&
		"status" in err &&
		err.status === 400
	) {
		statusCode = 400;
		message = "Invalid JSON payload";
	}
	return sendResponse(res, {
		success: false,
		statusCode,
		message,
	});
};

export default globalErrorHandler;
