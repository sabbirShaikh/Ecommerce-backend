import express from 'express'
import adminAuth from '../auth/adminAuth.js';
import { adminSignin, deleteUser, getAllUsers, getDashboardStats, getSingleUser, updateUser } from '../controllers/adminController.js';

const adminRouter = express.Router();

//User Management
adminRouter.post('/signin', adminSignin)
adminRouter.get('/dashboard-stats', adminAuth, getDashboardStats)
adminRouter.get('/users', adminAuth, getAllUsers)
adminRouter.get('/users/:id', adminAuth, getSingleUser)
adminRouter.get('/users/:id', adminAuth, getSingleUser)
adminRouter.delete('/users/:id', adminAuth, deleteUser)

export default adminRouter;