import { Router } from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router = Router();
router.use(protect);
const statuses = ['Pending', 'In Progress', 'Completed'];
router.get('/', asyncHandler(async (req, res) => {
  const query = { owner: req.user.id };
  if (req.query.status && statuses.includes(req.query.status)) query.status = req.query.status;
  if (req.query.project && mongoose.isValidObjectId(req.query.project)) query.project = req.query.project;
  if (req.query.search) query.title = { $regex: String(req.query.search).slice(0, 80), $options: 'i' };
  res.json(await Task.find(query).populate('project', 'name').sort({ updatedAt: -1 }));
}));
router.post('/', asyncHandler(async (req, res) => {
  const title = String(req.body.title || '').trim();
  if (!title) return res.status(400).json({ message: 'Task title is required' });
  let project = null;
  if (req.body.project) {
    project = await Project.findOne({ _id: req.body.project, owner: req.user.id });
    if (!project) return res.status(400).json({ message: 'Selected project does not exist' });
  }
  const status = statuses.includes(req.body.status) ? req.body.status : 'Pending';
  const task = await Task.create({ title, description: req.body.description || '', status,
    dueDate: req.body.dueDate || null, project: project?.id || null, owner: req.user.id });
  res.status(201).json(await task.populate('project', 'name'));
}));
router.put('/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID' });
  const updates = {};
  for (const key of ['title', 'description', 'dueDate']) if (key in req.body) updates[key] = req.body[key];
  if ('status' in req.body) {
    if (!statuses.includes(req.body.status)) return res.status(400).json({ message: 'Invalid task status' });
    updates.status = req.body.status;
  }
  if ('project' in req.body) {
    if (req.body.project) {
      const p = await Project.findOne({ _id: req.body.project, owner: req.user.id });
      if (!p) return res.status(400).json({ message: 'Selected project does not exist' });
      updates.project = p.id;
    } else updates.project = null;
  }
  const task = await Task.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, updates, { new: true, runValidators: true }).populate('project', 'name');
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
}));
router.delete('/:id', asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
}));
export default router;
