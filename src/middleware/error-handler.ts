import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";

export const errorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof AppError){
        return res.status(err.statusCode).json({
            code: err.code,
            message: err.message
        })
    }
    if (err instanceof Error) {
        return res.status(500).json({
            code: "INTERNAL_ERROR",
            message: "Internal Server Error"
        })
    }
}