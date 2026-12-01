import { Router } from "express";
import UserController from "../controllers/UserController.js";
import auth from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router()

router.post("/registration", UserController.register)
router.post("/login", UserController.login)
router.get("/getmy", auth.authUser, UserController.profile)
router.patch("/patch/:id", auth.authUser,UserController.updateUser)

export default router