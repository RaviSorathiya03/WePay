import { Router } from "express";
import { deleteUser, getUser, login, register } from "../controllers/user";

const userRouter = Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.get("/:id", getUser);
userRouter.delete("/:id", deleteUser);

export default userRouter;