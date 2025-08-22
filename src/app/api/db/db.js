import Moongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const connect = await Moongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully', connect.connection.host);
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    }
}