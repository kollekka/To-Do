import Tasks from '../models/taskModel.js';

/**
 * @route GET /api/tasks
 * @description Get all tasks
 * @access Public
 */
export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Tasks.find();
        res.status(200).json(tasks);
    } catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

/**
 * @route POST /api/tasks
 * @description Create a new task
 * @access Public
 */
export const createTask = async (req, res) => {
    const task = new Tasks({
        title: req.body.title,
        completed: req.body.completed || false,
        description: req.body.description,
    });
    try {
        const savedTask = await task.save();
        res.status(201).json(savedTask);
    } catch (error) {
        console.error('Error creating task:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

/**
 * @route DELETE /api/tasks/:id
 * @description Delete a task
 * @access Public
 */
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await Tasks.findByIdAndDelete(id);
        if (!deletedTask) {
            return res.status(404).json({ error: 'Task not found' });
        }
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }

};