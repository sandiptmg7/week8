import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "A title is required"],
            trim: true,
            maxlength: [100, "The title cannot be longer than 100 characters"],
        },
        description: {
            type: String,
            trim: true,
        },
        isCompleted: {
            type: Boolean,
            default: false,
        },
        dueDate: {
            type: Date,
        },
    },
    // createdAt and updatedAt, kept up to date by Mongoose.
    { timestamps: true },
);

export default mongoose.model("Task", taskSchema);
