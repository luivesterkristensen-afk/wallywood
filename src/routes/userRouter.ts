import { Router } from 'express'
import { UserController } from '../controllers/userController.js'
import { Role } from "../generated/prisma/enums.js";
import { authController } from '../controllers/authController.js';

const router = Router()

router.get('/', UserController.getRecords)
router.get('/:id', UserController.getRecord)
router.delete('/:id', authController.authorize, authController.requireRole(Role.ADMIN), UserController.deleteRecord)
router.put('/:id', authController.authorize, authController.requireRole(Role.ADMIN), UserController.updateRecord)
router.post('/', authController.authorize, authController.requireRole(Role.ADMIN), UserController.createRecord)

export default router
