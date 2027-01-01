import type { Response } from "express";

type ApiResponse<T> = {
	success: boolean;
	statusCode: number;
	message: string;
	data?: T | undefined;
	//biome-ignore lint: can be any type object or string
	error?: any;
};

export const sendResponse = <T>(res: Response, data: ApiResponse<T>) => {
	res.status(data.statusCode).json({
		success: data.success,
		statusCode: data.statusCode,
		message: data.message,
		data: data.data,
		error: data.error,
	});
};
