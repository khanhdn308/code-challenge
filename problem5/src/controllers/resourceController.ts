import { Request, Response, NextFunction } from 'express';
import { getById, create, search, update, deleteById } from '../repositories/resource';
import { Resource } from '../models/resource';

// Create a new resource
const createResource = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    const newItem: Resource = { id: Date.now(), name };
    await create(newItem);
    res.status(201).json(newItem);
  } catch (error) {
    next(error);
  }
};

// Query resources by name
const getResources = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.query;
    if (name) {
      const searchResults = await search(name as string);
      return res.json(searchResults);
    }
  } catch (error) {
    next(error);
  }
};

// Get single resource by ID
const getResourceById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const item = await getById(id);
    if (!item) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Update a resource
const updateResource = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name } = req.body;
    const item = await getById(id);
    if (!item) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }
    item.name = name;
    await update(id, item);
    res.json(item);
  } catch (error) {
    next(error);
  }
};

// Delete a resource
const deleteResource = async (req: Request, res: Response, next: NextFunction) => {
  try {
const id = parseInt(req.params.id, 10);
    const item = await getById(id);
    if (!item) {
      res.status(404).json({ message: 'Resource not found' });
      return;
    }
    const isDeleted = await deleteById(id);
    res.status(204).json(isDeleted);
  } catch (error) {
    next(error);
  }
};

export default {
  createResource,
  getResources,
  getResourceById,
  updateResource,
  deleteResource,
};