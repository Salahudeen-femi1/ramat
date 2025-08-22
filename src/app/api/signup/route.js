// import 'dotenv/config';

import {connectDB } from "@/app/api/db/db.js";
import { User } from '@/app/api/models/user.model';
import bcrypt from 'bcrypt';

async function createUSer() {
    try {
        if (!process.env.MONGODB_URI) {
            console.error('MONGODB_URI not found in environment variables');
            console.log('Make sure you have a .env.local file with MONGODB_URI');
            return;
        }
        await connectDB();

        if (!connectDB) {
            console.error('Database connection failed');   
            return;
        }

        const userData = {
            name: 'John Doe',
            email: 'ramat@gmail.com',
            password: 'password123',
            number: '08123456789',
            countryCode: '234',
            role: 'admin',
        }

        const hashPassword = await bcrypt.hash(userData.password, 10);

        const existingUser = await User.findOne({ email: userData.email })
        if (existingUser) {
            console.log('User already exists')
            return;
        }

        const user = new User({
            ...userData,
            password: hashPassword
        })

        await user.save();
        console.log('User created successfully:', user);

    } catch (error) {
        console.log('Error creating user:', error);
    } finally {
        process.exit(0)
    }
}

createUSer()