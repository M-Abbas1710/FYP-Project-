import express from 'express';

import { registerUser } from '../../Controllers/userControllers/userController.js';

const userRouter = express.Router();

userRouter.post('/users/register',registerUser);


export default userRouter;