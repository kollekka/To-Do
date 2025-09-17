import express from 'express';
import { getAllTasks, createTask, deleteTask } from '../controllers/taskController.js';

const router = express.Router();

router.get('/tasks', getAllTasks);
router.post('/tasks', createTask);
router.delete('/tasks/:id', deleteTask);

export default router;