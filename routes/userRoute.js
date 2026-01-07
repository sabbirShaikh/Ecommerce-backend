import express from 'express'
import { userSignin, userSignup } from '../controllers/userController.js';

const userRouter = express.Router();

userRouter.post('/signup', userSignup)
userRouter.post('/signin', userSignin)

export default userRouter;