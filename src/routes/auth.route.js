import express from "express"
import { signup, login, refreshToken, validateUsers } from "../controllers/auth.controller.js"

const router = express.Router()

router.post("/signup", signup)
router.post("/login", login)
router.post("/refresh", refreshToken)
router.post("/validate-users", validateUsers)

export default router
