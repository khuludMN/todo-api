import express from "express";
import todoRouter from "./routes/todos.js";
import { logger } from "./middleware/logger.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(logger);

// Home route
app.get("/", (req, res) => {
res.json({
message: "Todo API is running"
});
});

// Todo routes
app.use("/todos", todoRouter);

// Test error route
app.get("/boom", (req, res) => {
throw new Error("Something broke");
});

// 404 handler
app.use((req, res) => {
res.status(404).json({
error: "Not found"
});
});

// Error handler
app.use((err, req, res, next) => {
console.error(err);
res.status(err.status || 500).json({
    error: err.message
});
});

// Start server
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}`);
});