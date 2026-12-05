import express from 'express';
import * as servicesController from '../controllers/servicesController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/', servicesController.getAllServices);
router.get('/:id', servicesController.getServiceById);

router.post('/', requireAuth, servicesController.addService);
router.put('/:id', requireAuth, servicesController.updateService);
router.delete('/:id', requireAuth, servicesController.deleteService);

export default router;