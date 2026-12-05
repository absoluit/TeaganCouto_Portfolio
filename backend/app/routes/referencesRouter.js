import express from 'express';
import * as referencesController from '../controllers/referencesController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/', referencesController.getAllReferences);
router.get('/:id', referencesController.getReferenceById);

router.post('/', requireAuth, referencesController.addReference);
router.put('/:id', requireAuth, referencesController.updateReference);
router.delete('/:id', requireAuth, referencesController.deleteReference);

export default router;