import { IAuthStrategy } from './IAuthStrategy';
import { Admin } from '../models/Admin';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export class AdminAuthStrategy implements IAuthStrategy {

    // Admin signup is not implemented as per requirements
    async signup(data: any): Promise<any> {
        throw new Error('Admin signup is not allowed');
    }

    async login(credentials: any) {
        const secret = process.env.JWT_SECRET || "HexaByte@SIH2025-JWT-Secret-Key";

        const { email, password } = credentials;
        
        const admin = await Admin.findOne({ email }).select('+password');
        if (!admin || !(await bcrypt.compare(password, admin.password))) {
            return null; // Invalid credentials
        }

        const token = jwt.sign({ id: admin._id, type: 'Admin' }, secret, {
            expiresIn: '90d',
        });

        return { token };
    }
}
