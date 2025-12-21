import express from "express";
import { getProfile, getUserByIdNumber, login, signup } from "./authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", getProfile);
router.get("/user/:idNumber", getUserByIdNumber);

export default router;