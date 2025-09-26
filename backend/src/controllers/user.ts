import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
export const register = (req: Request, res: Response) => {
    const { name, email, password } = req.body;

};