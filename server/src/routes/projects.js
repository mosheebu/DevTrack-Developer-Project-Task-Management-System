import { Router } from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router = Router();
router.use(protect);
router.get('/', asyncHandler(async (req, res) => {
  res.json(await Project.find({ owner: req.user.id }).sort({ updatedAt: -1 }));
}));
router.post('/', asyncHandler(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return res.status(400).json({ message: 'Project name is required' });
  res.status(201).json(await Project.create({ name, description: req.body.description || '', owner: req.user.id }));
}));
router.put('/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid project ID' });
  const project = await Project.findOneAndUpdate({ _id: req.params.id, owner: req.user.id },
    { name: String(req.body.name || '').trim(), description: req.body.description || '' }, { new: true, runValidators: true });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
}));
router.delete('/:id', asyncHandler(async (req, res) => {
  const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  await Task.updateMany({ project: project.id, owner: req.user.id }, { $set: { project: null } });
  res.json({ message: 'Project deleted' });
}));
export default router;
