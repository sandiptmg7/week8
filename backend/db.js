import mongoose from "mongoose";

export async function connectToDatabase(uri) {
    if (!uri) {
        throw new Error("MONGODB_URI is not set: copy .env.example to .env");
    }

    await mongoose.connect(uri);

    console.log(`Connected to MongoDB, database name: ${mongoose.connection.name}`);
}
