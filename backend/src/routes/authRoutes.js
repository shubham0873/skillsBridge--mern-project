<<<<<<< HEAD
import express from "express";
import {
  register,
  login,
  logout,
  getMe,
=======

import express from "express";

import {
    register,
    login,
    logout,
    getMe,
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1
} from "../controllers/authControllers.js";

import asyncHandler from "../utils/asyncHandler.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/logout", asyncHandler(logout));
<<<<<<< HEAD
router.get("/me", asyncHandler(authMiddleware), asyncHandler(getMe));
=======
router.post("/me", asyncHandler(authMiddleware),asyncHandler(getMe));
>>>>>>> 388278c41405842bda592dfa327c6c1388a679d1

export default router;
