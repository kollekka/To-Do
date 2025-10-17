import express from 'express';
import { getAllTasks, createTask, deleteTask } from '../controllers/taskController.js';

const router = express.Router();

/**
 * @route GET /api/tasks
 * @description Get all tasks
 * @access Public
 */
router.get('/tasks', getAllTasks);

/**
 * @route POST /api/tasks
 * @description Create a new task
 * @access Public
 */
router.post('/tasks', createTask);

/**
 * @route DELETE /api/tasks/:id
 * @description Delete a task
 * @access Public
 */
router.delete('/tasks/:id', deleteTask);

export default router;