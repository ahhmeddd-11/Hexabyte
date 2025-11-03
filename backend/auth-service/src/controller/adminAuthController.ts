// TODO : login the admin

import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { AdminAuthStrategy } from '../strategies/adminAuthStrategy';

export const adminLogin = async (req: Request, res: Response) => {
    try {
        const strategy = new AdminAuthStrategy();
        const authService = new AuthService(strategy);
        
        const result = await authService.executeLogin(req.body);

        if (!result) {
            return res.status(401).json({ status: 'fail', message: 'Invalid email or password' });
        }
        
        res.status(200).json({ status: 'success', token: result.token });
    } catch (error: any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
