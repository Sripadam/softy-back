import express from "express"
import { createTodo, deleteTodo, getTodos, updateTodo } from "../controller/todo.js"
import { authMiddleware } from "../middleWare/authMiddleWare.js"

const router = express.Router()


router.post("/create-todo",authMiddleware,createTodo)
router.get("/get-todos", authMiddleware, getTodos)
router.put("/update-todo/:id", authMiddleware, updateTodo)
router.delete("/delete-todo/:id", authMiddleware,deleteTodo)

export default router