import { Router } from 'express'
import { GenreController } from '../controllers/genreController.js'
import { Role } from '../generated/prisma/enums.js'
import { authController } from '../controllers/authController.js'

const router = Router()

router.get('/', GenreController.getRecords)
router.get('/:id', GenreController.getRecord)
router.delete('/:id', authController.authorize, authController.requireRole(Role.ADMIN), GenreController.deleteRecord)
router.put('/:id', authController.authorize, authController.requireRole(Role.ADMIN), GenreController.updateRecord)
router.post('/', authController.authorize, authController.requireRole(Role.ADMIN), GenreController.createRecord)

export default router