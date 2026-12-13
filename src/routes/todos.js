import express from "express";
import { requireKey } from "../middleware/requireKey.js";

const router = express.Router();

// Store todos
const todos = [
{
id: 1,
title: "Learn Express",
done: false
}
];

let nextId = 2;

// 1. GET all todos (with filtering)
router.get("/", (req, res) => {
const { done } = req.query;

if (done === "true") {
    return res.json(todos.filter(todo => todo.done === true));
}

if (done === "false") {
    return res.json(todos.filter(todo => todo.done === false));
}

res.json(todos);
});

// 2. GET one todo
router.get("/:id", (req, res) => {
const id = Number(req.params.id);

const todo = todos.find(todo => todo.id === id);

if (!todo) {
    return res.status(404).json({
        error: "Todo not found"
    });
}

res.json(todo);
});

// 3. POST - Create a todo
router.post("/", (req, res) => {
const { title } = req.body;

if (!title || typeof title !== "string") {
    return res.status(400).json({
        error: "title is required"
    });
}

if (title.trim().length < 3) {
    return res.status(400).json({
        error: "title must be at least 3 characters"
    });
}

const newTodo = {
    id: nextId++,
    title: title.trim(),
    done: false
};

todos.push(newTodo);

res.status(201).json(newTodo);
});

// 4. PATCH - Update a todo
router.patch("/:id", (req, res) => {
const id = Number(req.params.id);

const todo = todos.find(todo => todo.id === id);

if (!todo) {
    return res.status(404).json({
        error: "Todo not found"
    });
}

const { title, done } = req.body;

if ("title" in req.body) {
    if (typeof title !== "string" || title.trim().length < 3) {
        return res.status(400).json({
            error: "Invalid title"
        });
    }

    todo.title = title.trim();
}

if ("done" in req.body) {
    if (typeof done !== "boolean") {
        return res.status(400).json({
            error: "done must be true or false"
        });
    }

    todo.done = done;
}

res.json(todo);
});

// 5. DELETE - Delete a todo
router.delete("/:id", requireKey, (req, res) => {
const id = Number(req.params.id);

const index = todos.findIndex(todo => todo.id === id);

if (index === -1) {
    return res.status(404).json({
        error: "Todo not found"
    });
}

todos.splice(index, 1);

res.status(204).send();
});

// Export router
export default router;