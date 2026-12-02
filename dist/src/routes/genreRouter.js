import { Router } from 'express';
import { GenreController } from '../controllers/genreController.js';
const router = Router();
router.get('/', GenreController.getRecords);
router.get('/:id', GenreController.getRecord);
router.delete('/:id', GenreController.deleteRecord);
router.put('/:id', GenreController.updateRecord);
router.post('/', GenreController.createRecord);
export default router;
