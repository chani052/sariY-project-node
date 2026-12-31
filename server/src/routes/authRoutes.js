import express from 'express';
import validate from '../middlewares/authenticate.js';
import { validateRegister } from '../validators/authValidator.js';
import * as authController from '../controllers/authController.js';

const authRouter = express.Router();
authRouter.post('/register', validate(validateRegister), authController.register);
export default authRouter;