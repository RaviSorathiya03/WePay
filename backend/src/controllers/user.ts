import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import client from "../lib/prisma";
import bcrypt from "bcrypt";
export const register = async(req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const checkUser = await client.user.findUnique({
            where: {
                email,
            }
        });

        if (checkUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await client.user.create({
            data: {
                name,
                email,
                passwordHash,
                wallet: {
                    create:{
                        balance: 0,
                    }
                }
            }
        });
        
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string);
    res.status(201).json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }

};

export const login = async(req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await client.user.findUnique({
            where: {
                email,
            }
        });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string);
        res.status(200).json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getUser = async(req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await client.user.findUnique({
            where: {
                id,
                isDeleted: false,
            }
        });

        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteUser = async(req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await client.user.update({
            where: {
                id,
            },
            data: {
                isDeleted: true,
            }
        });

        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};