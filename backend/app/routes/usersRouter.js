import express from 'express';
import * as usersController from '../controllers/usersController.js';
import requireAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/', usersController.getAllUsers);
router.get('/:id', usersController.getUserById);

router.post('/', usersController.addUser);
router.post('/signin', usersController.signIn);

router.put('/:id', requireAuth, usersController.updateUser);
router.delete('/:id', requireAuth, usersController.deleteUser);

export default router;