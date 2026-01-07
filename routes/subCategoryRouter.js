import express from 'express'
import { addSubCategory, deleteSubCategory, getSubCategories, getSubCategoryById, updateSubCategory } from '../controllers/subCategoryController.js';
import adminAuth from '../auth/adminAuth.js';

const subCataRouter = express.Router();

//Public routes- everyone can access.
subCataRouter.get('/', getSubCategories)
subCataRouter.get('/', getSubCategoryById);

//Admin only- only admin can access
subCataRouter.post('/', adminAuth, addSubCategory);
subCataRouter.delete('/:id', adminAuth, deleteSubCategory);
subCataRouter.put('/:id', adminAuth, updateSubCategory);

export default subCataRouter;