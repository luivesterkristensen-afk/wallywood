import { Router } from 'express';
import { UserController } from '../controllers/userController.js';
const router = Router();
router.get('/', UserController.getRecords);
router.get('/:id', UserController.getRecord);
router.delete('/:id', UserController.deleteRecord);
router.put('/:id', UserController.updateRecord);
router.post('/', UserController.createRecord);
export default router;
