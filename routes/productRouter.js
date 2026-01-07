import express from 'express'
import adminAuth from '../auth/adminAuth.js';
import { addproduct, deleteProduct, getProductById, getProducts, updateProduct } from '../controllers/productController.js';

const productRouter = express.Router();

// Public routes- everyone can access.
productRouter.get('/', getProducts)
productRouter.get('/', getProductById);

// Admin only- only admin can access
productRouter.post('/', adminAuth, addproduct);
productRouter.delete('/:id', adminAuth, deleteProduct);
productRouter.put('/:id', adminAuth, updateProduct);

export default productRouter;