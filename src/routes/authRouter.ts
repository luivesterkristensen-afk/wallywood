import { Router } from 'express'
import { UserController } from '../controllers/userController.js';
import { authController } from "../controllers/authController.js";
import { Role } from "../generated/prisma/enums.js";

const router = Router()

router.post('/login', authController.authenticate)

// Kun ADMIN kan hente alle brugere
router.get(
    "/admin",
    authController.authorize,
    authController.requireRole(Role.ADMIN),
    UserController.getRecords
)

// Både USER og ADMIN har adgang
router.get("/users", authController.authorize, authController.requireRole(Role.USER, Role.ADMIN), (req, res) => {
  res.json({ message: "Access granted" });
});

router.post("/refresh", authController.refreshAccessToken);

// Logout kræver en gyldig access token
router.post("/logout", authController.authorize, authController.logout);

export default router