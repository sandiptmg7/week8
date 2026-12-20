import express from "express";
import helmet from "helmet";
import tasksRouter from "./routes/tasks.js";
import authRouter from "./routes/auth.js";
import { connectToDatabase } from "./db.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

// Middleware: every request passes through these, top to bottom.
app.use(helmet()); // security headers
app.use(express.json()); // parses JSON request bodies

// Routes
app.get("/", (req, res) => {
    res.send("To-Do List API. try /api/tasks");
});
app.use("/api/auth", authRouter);
app.use("/api/tasks", tasksRouter);

// After the routes: nothing matched, or something failed.
app.use(notFound);
app.use(errorHandler);

await connectToDatabase(process.env.MONGODB_URI);

app.listen(PORT, (err) => {
    if (err)
        throw err;
    console.log(`To-Do API running on http://localhost:${PORT}`);
});