import { Router } from 'express'
import { userController } from '../controllers/userController.js'

const router = Router()

router.get('/', userController.getRecords)
router.get('/:id', userController.getRecord)
router.delete('/:id', userController.deleteRecord)
router.put('/:id', userController.updateRecord)
router.post('/', userController.createRecord)

export default router