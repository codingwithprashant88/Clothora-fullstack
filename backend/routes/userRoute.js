import express from 'express'
import { loginUser,signupUser, adminLogin, getUser } from '../controllers/userContoller.js'
import authUser from '../middleware/userAuth.js';


const userRouter = express.Router();

userRouter.post('/signup', signupUser)
userRouter.post('/login', loginUser)
userRouter.post('/admin', adminLogin)
userRouter.get('/profile', authUser ,getUser)


export default userRouter;