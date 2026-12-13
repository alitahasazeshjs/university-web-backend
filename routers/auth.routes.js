import express from "express";
import { createUser } from "../controllers/auth.controllers";
const router = express.Router();

router.post("/register", createUser);

export default router;
