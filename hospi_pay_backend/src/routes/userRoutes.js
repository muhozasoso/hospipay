import { getUsers } from '../controllers/userController.js';
import express from 'express';
const router = express.Router();
// using the getUsers controller to handle GET requests to /users
router.get('/', getUsers);

export default router;
