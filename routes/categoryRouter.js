import express from 'express'
import { addCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from '../controllers/categoryController.js';
import adminAuth from '../auth/adminAuth.js';

const categoryRouter = express.Router();

//Public routes- everyone can access.
categoryRouter.get('/', getCategories)
categoryRouter.get('/', getCategoryById);

//Admin only- only admin can access
categoryRouter.post('/', adminAuth, addCategory);
categoryRouter.delete('/:id', adminAuth, deleteCategory);
categoryRouter.put('/:id', adminAuth, updateCategory);

export default categoryRouter;