import express from "express";
import { getUsers,createUser,updateUser,deleteUser } from "../controllers/user_controller.js";

const router = express.Router();

router.get("/users", getUsers);
router.post("/users", createUser);
router.patch("/users/:userId", updateUser);
router.delete("/users/:userId", deleteUser);

export default router;