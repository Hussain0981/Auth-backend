import { authController } from '../controllers/auth.controller.js';
import { Router } from 'express';
const authRouter = Router();

authRouter.post('/signup', authController.signupUser)
authRouter.post('/login', authController.loginUser)


export default authRouter;