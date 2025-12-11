import { mongoService } from "../services/mongodbService.js";

// CREATE TODO
export const createTodo = async (req, res) => {
  const { title, description } = req.body;

  try {
    const Todo = mongoService.model("Todo");

    const newTodo = await Todo.create({
      title,
      description,
      userId: req.user.id, // comes from JWT middleware
    });

    return res.status(201).json({
      message: "Todo created successfully",
      todo: newTodo,
    });
  } catch (err) {
    console.error("CreateTodo error:", err.message);
    return res.status(500).json({ message: "Failed to create todo", error: err.message });
  }
};


// GET ALL TODOS (user-specific)
export const getTodos = async (req, res) => {
  try {
    const Todo = mongoService.model("Todo");

    const todos = await Todo.find({ userId: req.user.id });

    return res.status(200).json(todos);
  } catch (err) {
    console.error("GetTodos error:", err.message);
    return res.status(500).json({ message: "Failed to fetch todos", error: err.message });
  }
};
// UPDATE TODO
export const updateTodo = async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  try {
    const Todo = mongoService.model("Todo");

    const updated = await Todo.findOneAndUpdate(
      { _id: id }, // ensure user owns the todo
      { title, description, completed },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Todo not found" });

    return res.status(200).json({ message: "Todo updated", todo: updated });
  } catch (err) {
    console.error("UpdateTodo error:", err.message);
    return res.status(500).json({ message: "Failed to update todo", error: err.message });
  }
};

// DELETE TODO
export const deleteTodo = async (req, res) => {
  const { id } = req.params;

  try {
    const Todo = mongoService.model("Todo");

    const deleted = await Todo.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!deleted) return res.status(404).json({ message: "Todo not found" });

    return res.status(200).json({ message: "Todo deleted successfully" });
  } catch (err) {
    console.error("DeleteTodo error:", err.message);
    return res.status(500).json({ message: "Failed to delete todo", error: err.message });
  }
};