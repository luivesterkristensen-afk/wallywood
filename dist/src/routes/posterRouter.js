import { Router } from 'express';
import { PosterController } from '../controllers/posterController.js';
const router = Router();
router.get('/', PosterController.getRecords);
router.get('/:id', PosterController.getRecord);
router.delete('/:id', PosterController.deleteRecord);
router.put('/:id', PosterController.updateRecord);
router.post('/', PosterController.createRecord);
export default router;
