import {Router} from 'express';
import {signup,login} from '../controllers/user.controller.js';
import {authenticate} from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/signup',signup);
router.post('/login',login);

export default router;