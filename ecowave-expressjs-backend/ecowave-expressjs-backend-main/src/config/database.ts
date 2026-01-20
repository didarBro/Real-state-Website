import mongoose from 'mongoose';
import config from './index';

const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(config.mongodbUri, {
      // Connection options for better stability
      serverSelectionTimeoutMS: 10000, // Timeout after 10s for Atlas connections
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
      family: 4, // Use IPv4, skip trying IPv6
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });
  } catch (error: any) {
    console.error('Error connecting to MongoDB:', error);
    
    // Provide helpful error messages for common issues
    if (error?.message?.includes('IP') || error?.message?.includes('whitelist')) {
      console.error('\n⚠️  IP Whitelist Issue Detected!');
      console.error('📝 To fix this:');
      console.error('   1. Go to MongoDB Atlas → Network Access');
      console.error('   2. Click "Add IP Address"');
      console.error('   3. Add your current IP or use 0.0.0.0/0 for development');
      console.error('   4. Wait a few minutes for changes to propagate');
      console.error('   Link: https://www.mongodb.com/docs/atlas/security-whitelist/\n');
    } else if (error?.message?.includes('authentication')) {
      console.error('\n⚠️  Authentication Issue Detected!');
      console.error('📝 Check your MongoDB connection string includes correct username and password');
    } else if (error?.message?.includes('ENOTFOUND') || error?.message?.includes('DNS')) {
      console.error('\n⚠️  DNS/Network Issue Detected!');
      console.error('📝 Check your internet connection and MongoDB Atlas cluster status');
    }
    
    process.exit(1);
  }
};

export default connectDB;

