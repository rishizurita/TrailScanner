import express from "express";
import { addMember, createEvent, getEvent, getUserEvents } from "./eventController.js";

const router = express.Router();

router.post("/create", createEvent);
router.get("/user", getUserEvents);
router.get("/:id", getEvent);
router.post("/:id/add-member", addMember);

export default router;