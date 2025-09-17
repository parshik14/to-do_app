const Todo = require("../../model/taskModel");

const createTodo = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title) {
      return res
        .status(500)
        .json({ sucess: false, message: "title is required" });
    }

    const todo = new Todo({
      title,
      description,
      dueDate,
      userId: req.user._id,
    });

    await todo.save();

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      todo,
    });
  } catch (error) {
    return res.status(500).json({
      sucess: false,
      message: "Error In creating Todo",
      error: error.message,
    });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.id;
    const userId = req.user._id.toString();

    const todo = await Todo.findById(todoId);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "ToDo not Found",
      });
    }

    //check ownership

    if (todo.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this todo",
      });
    }

    await Todo.findByIdAndDelete(todoId);

    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server Error",
    });
  }
};

module.exports = { createTodo, deleteTodo };
