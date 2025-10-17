import mongoose from 'mongoose';

/**
 * Mongoose schema for a task.
 * @typedef {Object} Task
 * @property {string} title - The title of the task.
 * @property {string} description - The description of the task.
 * @property {boolean} completed - Whether the task is completed or not.
 */
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  completed: { type: Boolean, default: false }
});

const Tasks = mongoose.model('Tasks', taskSchema);
export default Tasks;
