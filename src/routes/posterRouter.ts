import { Router } from 'express'
import { PosterController } from '../controllers/posterController.js'
import { Role } from '../generated/prisma/enums.js'
import { authController } from '../controllers/authController.js'
const router = Router()

router.get('/', PosterController.getRecords)
router.get('/:id', PosterController.getRecord)
router.get("/slug/:slug", PosterController.getRecordBySlug);
router.delete('/:id', authController.authorize, authController.requireRole(Role.ADMIN), PosterController.deleteRecord)
router.put('/:id', authController.authorize, authController.requireRole(Role.ADMIN), PosterController.updateRecord)
router.post('/', authController.authorize, authController.requireRole(Role.ADMIN), PosterController.createRecord)

export default router