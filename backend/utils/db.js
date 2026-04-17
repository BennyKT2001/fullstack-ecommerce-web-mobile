import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅Database connected successfully✅');
    } catch (error) {
        console.error('❌ Error connecting to MongoDB:', error);
        process.exit(1); // Exit the process with failure status});
    }
}

export default connectDB;

//! This utility function connects to MongoDB using Mongoose. It reads the connection URI from the environment variables and logs a success message if the connection is successful, or an error message if it fails.