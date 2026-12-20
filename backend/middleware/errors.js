// No route matched: JSON 404. Placed after every route.
export function notFound(req, res) {
    res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
}

// Every error, in one place. FOUR parameters: that is how Express
// knows this is the error handler.
export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    // The client's mistakes: 400, saying what was wrong.
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "The request body is not valid JSON" });
    }
    if (err.name === "ValidationError") {
        const details = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ error: "The task breaks a rule", details });
    }
    if (err.name === "CastError") {
        return res.status(400).json({ error: `${err.path} cannot be "${err.value}"` });
    }

    if (err.code === 11000) {
        return res.status(409).json({ error: "That email is already registered" });
    }

    // Anything else is ours: details to the terminal, and the client
    // gets a 500 with no stack trace, file paths or database text.
    console.error(err);
    res.status(500).json({ error: "Something went wrong on the server" });
}
