import express from 'express';
import * as projectsController from '../controllers/projectsController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/', projectsController.getAllProjects);
router.get('/:id', projectsController.getProjectById);

router.post('/', requireAuth, projectsController.addProject);
router.put('/:id', requireAuth, projectsController.updateProject);
router.delete('/:id', requireAuth, projectsController.deleteProject);

export default router;