// TODO : create the routes for admin login

// DONE : create the routes for admin login

import { Router } from 'express';
import { adminLogin } from '../controller/adminAuthController';

const router = Router();

// @desc    Authenticate admin & get token
router.post('/login', adminLogin);

export default router;
