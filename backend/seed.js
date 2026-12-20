import { connectToDatabase } from "./db.js";
import Task from "./models/Task.js";
import mongoose from "mongoose";
import { tasks } from "./data/tasks.js";

await connectToDatabase(process.env.MONGODB_URI);

await Task.deleteMany({});

const created = await Task.insertMany(tasks);

console.log(`Created ${created.length} tasks in the database.`);

await mongoose.disconnect();
