
import exp from 'express';
import { getUsers, postUsers } from '../controllers/UserController';


export const userRouter = exp.Router();


userRouter.get('/users',getUsers)

userRouter.post('/users',postUsers)
