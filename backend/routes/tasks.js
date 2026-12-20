import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// A malformed id is treated like an unknown one: 404.
function sendNotFound(res, id) {
    return res.status(404).json({ error: `No task with id ${id}` });
}

// READ ALL: GET /api/tasks  (optional filter: ?completed=true)
router.get("/", requireAuth, async (req, res) => {
    const filter = {};
    if (req.query.completed !== undefined) {
        filter.isCompleted = req.query.completed === "true";
    }
    const tasks = await Task.find(filter).sort({ title: 1 });
    res.json(tasks);
});

// READ ONE: GET /api/tasks/:id
router.get("/:id", requireAuth, async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return sendNotFound(res, id);
    }
    const task = await Task.findById(id);
    if (!task) {
        return sendNotFound(res, id);
    }
    res.json(task);
});

// CREATE: POST /api/tasks
// If Task.create throws, Express sends the error to errorHandler.
router.post("/", requireAuth, async (req, res) => {
    const task = await Task.create(req.body ?? {});
    res.status(201).location(`/api/tasks/${task.id}`).json(task);
});

// UPDATE: PATCH /api/tasks/:id
router.patch("/:id", requireAuth, async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return sendNotFound(res, id);
    }
    const task = await Task.findByIdAndUpdate(id, req.body ?? {}, {
        returnDocument: "after",
        runValidators: true,
    });
    if (!task) {
        return sendNotFound(res, id);
    }
    res.json(task);
});

// DELETE: DELETE /api/tasks/:id
router.delete("/:id", requireAuth, async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
        return sendNotFound(res, id);
    }
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
        return sendNotFound(res, id);
    }
    res.status(204).send();
});

export default router;
